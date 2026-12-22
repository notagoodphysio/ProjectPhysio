/* =========================================================
   NOTAGOODPHYSIO — LANDMARK WORKSPACE CONTROLLER

   Shared React controller for persistent anatomical
   development across all six anatomical systems.
========================================================= */

import {
  useState,
  useEffect,
  useRef,
  useCallback,
} from 'react'

import {
  createDraftCollection,
} from './landmarkDraftManager.js'

import {
  restoreLandmarkRegistrations,
  getAllLandmarkRegistrations,
} from './landmarkRegistry.js'

import {
  persistLandmarkDraft,
  deletePersistentLandmarkDraft,
  persistLandmarkRegistrationBatch,
  restoreLandmarkWorkspace,
} from './landmarkPersistence.js'

import {
  acquireLandmarkWorkspaceLock,
  releaseLandmarkWorkspaceLock,
  assertLandmarkWorkspaceWriteAccess,
  hasLandmarkWorkspaceWriteAccess,
} from './landmarkWorkspaceLock.js'

export const LANDMARK_WORKSPACE_VERSION = '1.0.0'

export const LANDMARK_WORKSPACE_STATUS = Object.freeze({
  IDLE: 'idle',
  INITIALIZING: 'initializing',
  READY: 'ready',
  READ_ONLY: 'read-only',
  SAVING: 'saving',
  ERROR: 'error',
  DISABLED: 'disabled',
})

const STATUS = LANDMARK_WORKSPACE_STATUS

/*
 * Serialize workspace lifecycle operations, including
 * React Strict Mode initialization and cleanup.
 */

let lifecycleQueue = Promise.resolve()

function enqueueLifecycle(operation) {
  const task = lifecycleQueue.then(operation)

  lifecycleQueue = task.catch(() => {})

  return task
}

function createFailure(error) {
  return {
    success: false,
    errors: Array.isArray(error)
      ? error
      : [
          error?.message ||
          String(error || 'Workspace operation failed.'),
        ],
  }
}

function createInitialState(enabled) {
  return {
    status: enabled
      ? STATUS.IDLE
      : STATUS.DISABLED,

    initialized: false,
    writable: false,
    saving: false,

    collection: createDraftCollection(),
    registrations: [],

    rejected: [],
    errors: [],

    lastSavedAt: null,
    restoredAt: null,

    message: enabled
      ? 'Preparing anatomical workspace.'
      : 'Development workspace disabled.',
  }
}

/* =========================================================
   SHARED WORKSPACE HOOK
========================================================= */

export default function useLandmarkWorkspace({
  enabled = false,
  expectedAssets = null,
} = {}) {
  const [state, setState] = useState(
    () => createInitialState(enabled)
  )

  const [retryVersion, setRetryVersion] =
    useState(0)

  const sessionRef = useRef(null)

  /*
   * expectedAssets must be a stable, memoized object.
   */

  useEffect(() => {
    const session = {
      active: true,
      ready: false,
      writable: false,
      ownsLock: false,
      pendingWrites: 0,
      writeQueue: Promise.resolve(),
    }

    sessionRef.current = session

    function publish(update) {
      if (
        session.active &&
        sessionRef.current === session
      ) {
        setState(update)
      }
    }

    if (!enabled) {
      publish(createInitialState(false))

      return () => {
        session.active = false
      }
    }

    publish({
      ...createInitialState(true),
      status: STATUS.INITIALIZING,
      message: 'Opening anatomical workspace.',
    })

    enqueueLifecycle(async () => {
      if (!session.active) return

      try {
        if (
          !expectedAssets ||
          typeof expectedAssets !== 'object' ||
          Object.keys(expectedAssets).length === 0
        ) {
          throw new Error(
            'Expected anatomical asset configuration is missing.'
          )
        }

        const lock =
          await acquireLandmarkWorkspaceLock()

        session.ownsLock = lock.writable

        if (!session.active) return

        const workspace =
          await restoreLandmarkWorkspace({
            expectedAssets,
          })

        if (!workspace.success) {
          throw new Error(
            workspace.errors?.join('; ') ||
            'Unable to restore anatomical workspace.'
          )
        }

        if (!session.active) return

        const registryResult =
          restoreLandmarkRegistrations(
            workspace.registrations
          )

        if (!registryResult.success) {
          throw new Error(
            registryResult.errors?.join('; ') ||
            'Unable to restore live landmark registry.'
          )
        }

        /*
         * Rejected records remain in IndexedDB.
         * Disable editing until conflicts are reviewed.
         */

        const hasRejectedRecords =
          workspace.rejectedCount > 0

        session.ready = true

        session.writable =
          lock.writable &&
          !hasRejectedRecords

        if (
          !session.writable &&
          session.ownsLock
        ) {
          await releaseLandmarkWorkspaceLock()

          session.ownsLock = false
        }

        publish({
          status: session.writable
            ? STATUS.READY
            : STATUS.READ_ONLY,

          initialized: true,
          writable: session.writable,
          saving: false,

          collection: workspace.collection,

          registrations:
            getAllLandmarkRegistrations(),

          rejected: workspace.rejected || [],
          errors: [],

          lastSavedAt: null,
          restoredAt: workspace.restoredAt,

          message: hasRejectedRecords
            ? 'Stored record conflicts detected. Editing disabled.'
            : session.writable
              ? 'Anatomical workspace ready.'
              : lock.reason ||
                'Anatomical workspace is read-only.',
        })
      } catch (error) {
        session.ready = false
        session.writable = false

        if (session.ownsLock) {
          try {
            await releaseLandmarkWorkspaceLock()
          } finally {
            session.ownsLock = false
          }
        }

        publish(previous => ({
          ...previous,

          status: STATUS.ERROR,
          initialized: false,
          writable: false,
          saving: false,

          errors: [
            error?.message ||
            'Workspace initialization failed.',
          ],

          message:
            'Unable to initialize anatomical workspace.',
        }))
      }
    }).catch(error => {
      publish(previous => ({
        ...previous,
        status: STATUS.ERROR,
        writable: false,
        saving: false,
        errors: [error.message],
      }))
    })

    return () => {
      session.active = false
      session.ready = false
      session.writable = false

      /*
       * Finish accepted database operations before
       * releasing exclusive workspace access.
       */

      enqueueLifecycle(async () => {
        await session.writeQueue

        if (session.ownsLock) {
          await releaseLandmarkWorkspaceLock()

          session.ownsLock = false
        }
      }).catch(error => {
        console.error(
          'Landmark workspace cleanup failed:',
          error
        )
      })
    }
  }, [
    enabled,
    expectedAssets,
    retryVersion,
  ])

  /* =======================================================
     SERIALIZED DATABASE OPERATIONS
  ======================================================= */

  const enqueueWrite = useCallback(operation => {
    const session = sessionRef.current

    if (
      !session ||
      !session.active ||
      !session.ready ||
      !session.writable ||
      !hasLandmarkWorkspaceWriteAccess()
    ) {
      return Promise.resolve(
        createFailure(
          'The anatomical workspace is not writable.'
        )
      )
    }

    session.pendingWrites++

    setState(previous => ({
      ...previous,
      status: STATUS.SAVING,
      saving: true,
      errors: [],
      message: 'Saving anatomical workspace.',
    }))

    const task = session.writeQueue.then(
      async () => {
        try {
          assertLandmarkWorkspaceWriteAccess()

          if (session.writeBlocked) {
            return createFailure(
              'Workspace writes are blocked. Recovery is required.'
            )
          }

          const result = await operation(session)

          if (!result?.success) {
            return {
              ...result,
              ...createFailure(
                result?.errors ||
                'Database operation failed.'
              ),
            }
          }

          return result
        } catch (error) {
          return createFailure(error)
        }
      }
    )

    const completed = task.then(result => {
      session.pendingWrites--

      if (
        session.active &&
        sessionRef.current === session
      ) {
        const saving =
          session.pendingWrites > 0

        setState(previous => ({
          ...previous,

          status: saving
            ? STATUS.SAVING
            : result.success
              ? STATUS.READY
              : STATUS.ERROR,

          saving,

          writable:
            session.writable &&
            hasLandmarkWorkspaceWriteAccess(),

          errors: result.success
            ? []
            : result.errors,

          lastSavedAt: result.success
            ? new Date().toISOString()
            : previous.lastSavedAt,

          message: saving
            ? 'Saving anatomical workspace.'
            : result.success
              ? 'Anatomical changes saved.'
              : 'Unable to save anatomical changes.',
        }))
      }

      return result
    })

    session.writeQueue =
      completed.catch(() => {})

    return completed
  }, [])

  /* =======================================================
     SAVE INDIVIDUAL DRAFT
  ======================================================= */

  const saveDraft = useCallback(
    draft => {
      return enqueueWrite(async session => {
        const result =
          await persistLandmarkDraft(
            draft,
            expectedAssets
          )

        if (result.success) {
          if (
            session.active &&
            sessionRef.current === session
          ) {
            setState(previous => ({
              ...previous,

              collection: Object.freeze({
                ...previous.collection,
                [draft.key]: draft,
              }),
            }))
          }
        }

        return result
      })
    },
    [enqueueWrite, expectedAssets]
  )

  /* =======================================================
     DELETE INDIVIDUAL DRAFT
  ======================================================= */

  const deleteDraft = useCallback(
    draftKey => {
      return enqueueWrite(async session => {
        const result =
          await deletePersistentLandmarkDraft(
            draftKey
          )

        if (result.success) {
          if (
            session.active &&
            sessionRef.current === session
          ) {
            setState(previous => {
              const collection = {
                ...previous.collection,
              }

              delete collection[draftKey]

              return {
                ...previous,
                collection:
                  Object.freeze(collection),
              }
            })
          }
        }

        return result
      })
    },
    [enqueueWrite]
  )

  /* =======================================================
     ATOMIC REGISTRATION
  ======================================================= */

  const registerBatch = useCallback(
    ({
      registrations = [],
      drafts = [],
    } = {}) => {
      return enqueueWrite(async session => {
        const result =
          await persistLandmarkRegistrationBatch({
            registrations,
            drafts,
            expectedAssets,
          })

        if (!result.success) {
          return result
        }

        /*
         * Database commit succeeds before live
         * registry restoration is attempted.
         */

        const restored =
          restoreLandmarkRegistrations(
            registrations
          )

        if (!restored.success) {
          session.ready = false
          session.writable = false
          session.writeBlocked = true

          return {
            success: false,
            databaseCommitted: true,

            errors: [
              'Registrations were saved, but live registry synchronization failed. Reload the workspace before editing.',
              ...(restored.errors || []),
            ],
          }
        }

        if (
          session.active &&
          sessionRef.current === session
        ) {
          setState(previous => {
            const collection = {
              ...previous.collection,
            }

            for (const draft of drafts) {
              delete collection[draft.key]
            }

            return {
              ...previous,

              collection:
                Object.freeze(collection),

              registrations:
                getAllLandmarkRegistrations(),
            }
          })
        }

        return {
          ...result,

          registrations:
            restored.registrations,

          errors: [],
        }
      })
    },
    [enqueueWrite, expectedAssets]
  )

  const registerDraft = useCallback(
    ({ registration, draft } = {}) => {
      return registerBatch({
        registrations: [registration],
        drafts: [draft],
      })
    },
    [registerBatch]
  )

  /* =======================================================
     RETRY WORKSPACE INITIALIZATION
  ======================================================= */

  const retryWorkspace = useCallback(() => {
    const session = sessionRef.current

    if (session?.pendingWrites > 0) {
      return false
    }

    setRetryVersion(previous => previous + 1)

    return true
  }, [])

  /* =======================================================
     PUBLIC WORKSPACE API
  ======================================================= */

  return {
    ...state,

    version: LANDMARK_WORKSPACE_VERSION,

    canEdit:
      enabled &&
      state.initialized &&
      state.writable &&
      !state.saving,

    saveDraft,
    deleteDraft,

    registerDraft,
    registerBatch,

    retryWorkspace,
  }
}