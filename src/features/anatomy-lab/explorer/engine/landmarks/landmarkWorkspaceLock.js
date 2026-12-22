/* =========================================================
   NOTAGOODPHYSIO — LANDMARK WORKSPACE LOCK

   Shared single-writer protection for anatomical development.
   Uses the native browser Web Locks API.
========================================================= */

export const LANDMARK_WORKSPACE_LOCK_VERSION = '1.0.0'

export const LANDMARK_WORKSPACE_LOCK_NAME =
  'notagoodphysio-anatomy-landmark-workspace'

export const LANDMARK_WORKSPACE_LOCK_STATUS =
  Object.freeze({
    IDLE: 'idle',
    ACQUIRING: 'acquiring',
    ACQUIRED: 'acquired',
    READ_ONLY: 'read-only',
    UNSUPPORTED: 'unsupported',
    RELEASED: 'released',
    ERROR: 'error',
  })

const STATUS = LANDMARK_WORKSPACE_LOCK_STATUS

let currentStatus = STATUS.IDLE

let currentReason = ''

let releaseCurrentLock = null

let acquisitionPromise = null

let activeLockRequest = null

const listeners = new Set()

/* =========================================================
   BROWSER COMPATIBILITY
========================================================= */

export function isLandmarkWorkspaceLockSupported() {
  return (
    typeof globalThis.navigator !== 'undefined' &&
    typeof globalThis.navigator.locks?.request ===
      'function'
  )
}

/* =========================================================
   WORKSPACE STATUS
========================================================= */

export function getLandmarkWorkspaceLockState() {
  return Object.freeze({
    status: currentStatus,

    reason: currentReason,

    supported:
      isLandmarkWorkspaceLockSupported(),

    writable:
      currentStatus === STATUS.ACQUIRED &&
      typeof releaseCurrentLock === 'function',

    lockName:
      LANDMARK_WORKSPACE_LOCK_NAME,
  })
}

function updateStatus(status, reason = '') {
  currentStatus = status
  currentReason = reason

  const state =
    getLandmarkWorkspaceLockState()

  for (const listener of listeners) {
    try {
      listener(state)
    } catch (error) {
      console.error(
        'Landmark workspace lock listener failed:',
        error
      )
    }
  }

  return state
}

/* =========================================================
   STATUS SUBSCRIPTIONS
========================================================= */

export function subscribeLandmarkWorkspaceLock(
  listener
) {
  if (typeof listener !== 'function') {
    throw new TypeError(
      'A workspace lock listener must be a function.'
    )
  }

  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}

/* =========================================================
   WRITE PERMISSION
========================================================= */

export function hasLandmarkWorkspaceWriteAccess() {
  return getLandmarkWorkspaceLockState().writable
}

export function assertLandmarkWorkspaceWriteAccess() {
  if (!hasLandmarkWorkspaceWriteAccess()) {
    throw new Error(
      currentReason ||
      'The anatomical landmark workspace is read-only.'
    )
  }

  return true
}

/* =========================================================
   ACQUIRE EXCLUSIVE WORKSPACE LOCK

   The request does not wait indefinitely for another tab.
   If another workspace owns the lock, this workspace
   remains read-only.
========================================================= */

export async function acquireLandmarkWorkspaceLock() {
  if (hasLandmarkWorkspaceWriteAccess()) {
    return getLandmarkWorkspaceLockState()
  }

  if (acquisitionPromise) {
    return acquisitionPromise
  }

  if (activeLockRequest) {
    await activeLockRequest

    return acquireLandmarkWorkspaceLock()
  }

  if (!isLandmarkWorkspaceLockSupported()) {
    return updateStatus(
      STATUS.UNSUPPORTED,
      'This browser does not support safe workspace locking. Editing is disabled.'
    )
  }

  let resolveAcquisition

  const pendingAcquisition = new Promise(resolve => {
    resolveAcquisition = resolve
  })

  acquisitionPromise = pendingAcquisition

  updateStatus(
    STATUS.ACQUIRING,
    'Checking anatomical workspace write access.'
  )

  let request

  try {
    request = globalThis.navigator.locks.request(
      LANDMARK_WORKSPACE_LOCK_NAME,
      {
        mode: 'exclusive',
        ifAvailable: true,
      },
      async lock => {
        if (!lock) {
          resolveAcquisition(
            updateStatus(
              STATUS.READ_ONLY,
              'Another browser tab is editing the anatomical workspace.'
            )
          )

          return
        }

        const holdLock = new Promise(resolve => {
          releaseCurrentLock = resolve
        })

        resolveAcquisition(
          updateStatus(
            STATUS.ACQUIRED,
            'Exclusive anatomical workspace write access granted.'
          )
        )

        try {
          await holdLock
        } finally {
          releaseCurrentLock = null

          updateStatus(
            STATUS.RELEASED,
            'Anatomical workspace write access released.'
          )
        }
      }
    )
  } catch (error) {
    acquisitionPromise = null

    resolveAcquisition(
      updateStatus(
        STATUS.ERROR,
        error?.message ||
          'Unable to acquire anatomical workspace lock.'
      )
    )

    return pendingAcquisition
  }

  const trackedRequest = Promise.resolve(request)
    .catch(error => {
      releaseCurrentLock = null

      const state = updateStatus(
        STATUS.ERROR,
        error?.message ||
          'Anatomical workspace lock request failed.'
      )

      resolveAcquisition(state)
    })
    .finally(() => {
      if (activeLockRequest === trackedRequest) {
        activeLockRequest = null
      }
    })

  activeLockRequest = trackedRequest

  try {
    return await pendingAcquisition
  } finally {
    if (acquisitionPromise === pendingAcquisition) {
      acquisitionPromise = null
    }
  }
}

/* =========================================================
   RELEASE WORKSPACE LOCK

   Call only after all pending database writes have
   completed successfully or been safely cancelled.
========================================================= */

export async function releaseLandmarkWorkspaceLock() {
  if (acquisitionPromise) {
    await acquisitionPromise
  }

  if (typeof releaseCurrentLock === 'function') {
    const release = releaseCurrentLock

    releaseCurrentLock = null

    release()
  }

  const request = activeLockRequest

  if (request) {
    await request
  }

  return updateStatus(
    STATUS.RELEASED,
    'Anatomical workspace write access released.'
  )
}

/* =========================================================
   RETRY WORKSPACE ACCESS

   The integration layer must restore the latest stored
   workspace after acquiring access and before editing.
========================================================= */

export async function retryLandmarkWorkspaceLock() {
  if (hasLandmarkWorkspaceWriteAccess()) {
    return getLandmarkWorkspaceLockState()
  }

  return acquireLandmarkWorkspaceLock()
}