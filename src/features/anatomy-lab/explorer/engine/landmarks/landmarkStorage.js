/* =========================================================
   NOTAGOODPHYSIO — LANDMARK STORAGE ENGINE
   Shared IndexedDB persistence infrastructure
========================================================= */

export const LANDMARK_STORAGE_VERSION = 1

export const LANDMARK_DATABASE_VERSION = 2

export const LANDMARK_REGISTRATION_IDENTITY_INDEX =
  'uniqueAnatomicalIdentity'

export const LANDMARK_DATABASE_NAME =
  'notagoodphysio-anatomy'

export const LANDMARK_STORAGE_STORES = Object.freeze({
  DRAFTS: 'landmarkDrafts',
  REGISTRATIONS: 'landmarkRegistrations',
  METADATA: 'workspaceMetadata',
})

const STORE_NAMES = Object.freeze(
  Object.values(LANDMARK_STORAGE_STORES)
)

let databasePromise = null

/* =========================================================
   STORAGE AVAILABILITY
========================================================= */

export function isLandmarkStorageAvailable() {
  return typeof globalThis.indexedDB !== 'undefined'
}

/* =========================================================
   DATABASE CONNECTION
========================================================= */

export function openLandmarkDatabase() {
  if (!isLandmarkStorageAvailable()) {
    return Promise.reject(
      new Error('IndexedDB is unavailable.')
    )
  }

  if (databasePromise) {
    return databasePromise
  }

  databasePromise = new Promise((resolve, reject) => {
    const request = globalThis.indexedDB.open(
      LANDMARK_DATABASE_NAME,
      LANDMARK_DATABASE_VERSION
    )

    request.onupgradeneeded = () => {
      const database = request.result

      for (const storeName of STORE_NAMES) {
        if (
          !database.objectStoreNames.contains(
            storeName
          )
        ) {
          database.createObjectStore(
            storeName,
            {
              keyPath: 'key',
            }
          )
        }
      }

      const registrationStore =
        request.transaction.objectStore(
          LANDMARK_STORAGE_STORES.REGISTRATIONS
        )

      if (
        !registrationStore.indexNames.contains(
          LANDMARK_REGISTRATION_IDENTITY_INDEX
        )
      ) {
        registrationStore.createIndex(
          LANDMARK_REGISTRATION_IDENTITY_INDEX,
          [
            'value.system',
            'value.structureId',
            'value.landmarkId',
            'value.geometry.assetId',
            'value.geometry.assetVersion',
          ],
          {
            unique: true,
          }
        )
      }
    }

    request.onsuccess = () => {
      const database = request.result

      database.onversionchange = () => {
        database.close()
        databasePromise = null
      }

      database.onclose = () => {
        databasePromise = null
      }

      resolve(database)
    }

    request.onerror = () => {
      reject(
        request.error ||
          new Error('Unable to open landmark database.')
      )
    }

    request.onblocked = () => {
      console.warn(
        'Landmark database upgrade is blocked by another open connection.'
      )
    }
  }).catch(error => {
    databasePromise = null
    throw error
  })

  return databasePromise
}

/* =========================================================
   INTERNAL VALIDATION
========================================================= */

function validateStoreName(storeName) {
  if (!STORE_NAMES.includes(storeName)) {
    throw new Error(
      `Unknown landmark storage store: ${storeName}`
    )
  }
}

function validateKey(key) {
  if (
    typeof key !== 'string' ||
    !key.trim()
  ) {
    throw new Error(
      'A valid storage key is required.'
    )
  }
}

function createStorageEntry(key, value) {
  validateKey(key)

  if (typeof value === 'undefined') {
    throw new Error(
      'Undefined values cannot be stored.'
    )
  }

  return {
    key,

    value: structuredClone(value),

    schemaVersion:
      LANDMARK_STORAGE_VERSION,

    updatedAt:
      new Date().toISOString(),
  }
}

/* =========================================================
   TRANSACTION ENGINE
========================================================= */

async function runTransaction(
  storeNames,
  mode,
  operation
) {
  const names = Array.isArray(storeNames)
    ? storeNames
    : [storeNames]

  names.forEach(validateStoreName)

  const database =
    await openLandmarkDatabase()

  return new Promise((resolve, reject) => {
    let transaction
    let result
    let operationError = null

    try {
      transaction = database.transaction(
        names,
        mode
      )
    } catch (error) {
      reject(error)
      return
    }

    transaction.oncomplete = () => {
      resolve(result)
    }

    transaction.onerror = () => {
      reject(
        operationError ||
        transaction.error ||
        new Error('Storage transaction failed.')
      )
    }

    transaction.onabort = () => {
      reject(
        operationError ||
        transaction.error ||
        new Error('Storage transaction aborted.')
      )
    }

    try {
      const stores = Object.fromEntries(
        names.map(name => [
          name,
          transaction.objectStore(name),
        ])
      )

      operation(
        stores,
        value => {
          result = value
        },
        error => {
          operationError = error

          try {
            transaction.abort()
          } catch {
            reject(error)
          }
        }
      )
    } catch (error) {
      operationError = error

      try {
        transaction.abort()
      } catch {
        reject(error)
      }
    }
  })
}

/* =========================================================
   SAVE SINGLE ENTRY
========================================================= */

function getDraftStorageIdentity(entry) {
  const draft = entry.value

  const identity = [
    draft?.system,
    draft?.structureId,
    draft?.landmarkId,
    draft?.geometry?.assetId,
    draft?.geometry?.assetVersion,
  ]

  if (
    !identity.every(
      item =>
        typeof item === 'string' &&
        item.trim().length > 0
    )
  ) {
    throw new Error(
      'Incomplete anatomical draft identity.'
    )
  }

  if (entry.key !== JSON.stringify(identity)) {
    throw new Error(
      'Draft storage key does not match anatomical identity.'
    )
  }

  return identity
}

function checkDraftRegistrationConflict(
  stores,
  entry,
  onAllowed,
  abort
) {
  try {
    const identity =
      getDraftStorageIdentity(entry)

    const request =
      stores[
        LANDMARK_STORAGE_STORES.REGISTRATIONS
      ]
        .index(LANDMARK_REGISTRATION_IDENTITY_INDEX)
        .getKey(identity)

    request.onsuccess = () => {
      try {
        if (request.result !== undefined) {
          abort(
            new Error(
              'This anatomical landmark is already registered. A conflicting draft cannot be saved.'
            )
          )

          return
        }

        onAllowed()
      } catch (error) {
        abort(error)
      }
    }
  } catch (error) {
    abort(error)
  }
}

export async function saveLandmarkStorageEntry(
  storeName,
  key,
  value
) {
  validateStoreName(storeName)

  if (
    storeName === LANDMARK_STORAGE_STORES.REGISTRATIONS
  ) {
    throw new Error(
      'Registrations require an insert-only transaction.'
    )
  }

  const entry =
    createStorageEntry(key, value)

  const isDraft =
    storeName === LANDMARK_STORAGE_STORES.DRAFTS

  const storeNames = isDraft
    ? [
        LANDMARK_STORAGE_STORES.DRAFTS,
        LANDMARK_STORAGE_STORES.REGISTRATIONS,
      ]
    : [storeName]

  return runTransaction(
    storeNames,
    'readwrite',
    (stores, setResult, abort) => {
      function saveEntry() {
        stores[storeName].put(entry)

        setResult({
          success: true,
          key,
          updatedAt: entry.updatedAt,
        })
      }

      if (isDraft) {
        checkDraftRegistrationConflict(
          stores,
          entry,
          saveEntry,
          abort
        )
      } else {
        saveEntry()
      }
    }
  )
}

/* =========================================================
   READ SINGLE ENTRY
========================================================= */

export async function getLandmarkStorageEntry(
  storeName,
  key
) {
  validateStoreName(storeName)
  validateKey(key)

  return runTransaction(
    storeName,
    'readonly',
    (stores, setResult) => {
      const request =
        stores[storeName].get(key)

      request.onsuccess = () => {
        setResult(
          request.result || null
        )
      }
    }
  )
}

/* =========================================================
   READ ALL ENTRIES
========================================================= */

export async function getAllLandmarkStorageEntries(
  storeName
) {
  validateStoreName(storeName)

  return runTransaction(
    storeName,
    'readonly',
    (stores, setResult) => {
      const request =
        stores[storeName].getAll()

      request.onsuccess = () => {
        setResult(
          request.result || []
        )
      }
    }
  )
}

/* =========================================================
   DELETE SINGLE ENTRY
========================================================= */

export async function removeLandmarkStorageEntry(
  storeName,
  key
) {
  validateStoreName(storeName)
  validateKey(key)

  return runTransaction(
    storeName,
    'readwrite',
    (stores, setResult) => {
      stores[storeName].delete(key)

      setResult({
        success: true,
        key,
      })
    }
  )
}

/* =========================================================
   ATOMIC MULTI-STORE OPERATIONS

   Supports saving and deleting entries across multiple
   stores within one IndexedDB transaction.
========================================================= */

function compareStoredValues(left, right) {
  if (Object.is(left, right)) return true

  if (
    !left ||
    !right ||
    typeof left !== 'object' ||
    typeof right !== 'object'
  ) {
    return false
  }

  if (Array.isArray(left) !== Array.isArray(right)) {
    return false
  }

  if (
    Array.isArray(left) &&
    left.length !== right.length
  ) {
    return false
  }

  const leftKeys = Object.keys(left)
  const rightKeys = Object.keys(right)

  if (leftKeys.length !== rightKeys.length) {
    return false
  }

  return leftKeys.every(
    key =>
      Object.hasOwn(right, key) &&
      compareStoredValues(left[key], right[key])
  )
}

function checkRegistrationDraftState(
  stores,
  operation,
  prepared,
  onAllowed,
  abort
) {
  try {
    const record = operation.entry.value

    const draftKey = JSON.stringify([
      record.system,
      record.structureId,
      record.landmarkId,
      record.geometry.assetId,
      record.geometry.assetVersion,
    ])

    const matchingDeletes = prepared.filter(
      item =>
        item.storeName ===
          LANDMARK_STORAGE_STORES.DRAFTS &&
        item.type === 'delete' &&
        item.key === draftKey
    )

    if (matchingDeletes.length > 1) {
      throw new Error(
        'Duplicate draft deletion within registration transaction.'
      )
    }

    const deletion = matchingDeletes[0]

    const request =
      stores[LANDMARK_STORAGE_STORES.DRAFTS]
        .get(draftKey)

    request.onsuccess = () => {
      try {
        const stored = request.result

        if (!deletion) {
          if (stored !== undefined) {
            throw new Error(
              'A saved draft exists for this landmark. Use the atomic draft registration operation.'
            )
          }

          onAllowed()
          return
        }

        if (!deletion.expectedDraft) {
          throw new Error(
            'Registration requires an expected draft snapshot.'
          )
        }

        if (!stored) {
          throw new Error(
            'The corresponding saved draft no longer exists.'
          )
        }

        if (
          stored.schemaVersion !==
            LANDMARK_STORAGE_VERSION ||
          stored.key !== draftKey ||
          !compareStoredValues(
            stored.value,
            deletion.expectedDraft
          )
        ) {
          throw new Error(
            'The saved draft has changed. Reload the workspace before registration.'
          )
        }

        const draft = stored.value

        if (
          draft.academicId !== record.academicId ||
          draft.geometry.meshId !== record.geometry.meshId ||
          draft.geometry.coordinateSpace !==
            record.geometry.coordinateSpace ||
          draft.geometry.units !== record.geometry.units ||
          !compareStoredValues(
            draft.geometry.position,
            record.geometry.position
          ) ||
          draft.registeredBy.trim() !==
            record.registration.registeredBy.trim() ||
          draft.notes.trim() !==
            record.registration.notes.trim()
        ) {
          throw new Error(
            'Registration does not match the saved draft geometry or metadata.'
          )
        }

        onAllowed()
      } catch (error) {
        abort(error)
      }
    }
  } catch (error) {
    abort(error)
  }
}

export async function commitLandmarkStorageBatch(
  operations
) {
  if (
    !Array.isArray(operations) ||
    operations.length === 0
  ) {
    throw new Error(
      'A non-empty storage batch is required.'
    )
  }

  const prepared = operations.map(operation => {
    if (
      !operation ||
      typeof operation !== 'object'
    ) {
      throw new Error(
        'Invalid storage operation.'
      )
    }

    const {
      storeName,
      type,
      key,
      value,
    } = operation

    validateStoreName(storeName)
    validateKey(key)

    if (
      storeName === LANDMARK_STORAGE_STORES.REGISTRATIONS &&
      type === 'put'
    ) {
      throw new Error(
        'Registration overwrite is not permitted.'
      )
    }

    if (
      storeName === LANDMARK_STORAGE_STORES.REGISTRATIONS &&
      type === 'add'
    ) {
      const identity = [
        value?.system,
        value?.structureId,
        value?.landmarkId,
        value?.geometry?.assetId,
        value?.geometry?.assetVersion,
      ]

      if (
        !identity.every(
          item =>
            typeof item === 'string' &&
            item.trim().length > 0
        )
      ) {
        throw new Error(
          'Incomplete anatomical registration identity.'
        )
      }
    }

    if (
      type !== 'put' &&
      type !== 'add' &&
      type !== 'delete'
    ) {
      throw new Error(
        `Unsupported storage operation: ${type}`
      )
    }

    return {
      storeName,
      type,
      key,

      entry:
        type === 'put' || type === 'add'
          ? createStorageEntry(key, value)
          : null,

      expectedDraft:
        operation.expectedDraft === undefined
          ? null
          : structuredClone(operation.expectedDraft),
    }
  })

  const storeNames = [
    ...new Set(
      prepared.map(
        operation => operation.storeName
      )
    ),
  ]

  const hasDraftWrites = prepared.some(
    operation =>
      operation.storeName ===
        LANDMARK_STORAGE_STORES.DRAFTS &&
      operation.type !== 'delete'
  )

  if (
    hasDraftWrites &&
    !storeNames.includes(
      LANDMARK_STORAGE_STORES.REGISTRATIONS
    )
  ) {
    storeNames.push(
      LANDMARK_STORAGE_STORES.REGISTRATIONS
    )
  }

  const hasRegistrationAdds = prepared.some(
    operation =>
      operation.storeName ===
        LANDMARK_STORAGE_STORES.REGISTRATIONS &&
      operation.type === 'add'
  )

  if (
    hasRegistrationAdds &&
    !storeNames.includes(
      LANDMARK_STORAGE_STORES.DRAFTS
    )
  ) {
    storeNames.push(
      LANDMARK_STORAGE_STORES.DRAFTS
    )
  }

  const addedRegistrationIdentities = new Set(
    prepared
      .filter(
        operation =>
          operation.storeName ===
            LANDMARK_STORAGE_STORES.REGISTRATIONS &&
          operation.type === 'add'
      )
      .map(operation => {
        const record = operation.entry.value

        return JSON.stringify([
          record.system,
          record.structureId,
          record.landmarkId,
          record.geometry.assetId,
          record.geometry.assetVersion,
        ])
      })
  )

  for (const operation of prepared) {
    if (
      operation.storeName ===
        LANDMARK_STORAGE_STORES.DRAFTS &&
      operation.type !== 'delete'
    ) {
      const identity = JSON.stringify(
        getDraftStorageIdentity(operation.entry)
      )

      if (addedRegistrationIdentities.has(identity)) {
        throw new Error(
          'A batch cannot save both a draft and a registration for the same anatomical identity.'
        )
      }
    }
  }

  return runTransaction(
    storeNames,
    'readwrite',
    (stores, setResult, abort) => {
      const draftWrites = prepared.filter(
        operation =>
          operation.storeName ===
            LANDMARK_STORAGE_STORES.DRAFTS &&
          operation.type !== 'delete'
      )

      const registrationAdds = prepared.filter(
        operation =>
          operation.storeName ===
            LANDMARK_STORAGE_STORES.REGISTRATIONS &&
          operation.type === 'add'
      )

      function commitOperations() {
        for (const operation of prepared) {
          const store =
            stores[operation.storeName]

          if (operation.type === 'add') {
            store.add(operation.entry)
          } else if (operation.type === 'put') {
            store.put(operation.entry)
          } else {
            store.delete(operation.key)
          }
        }

        setResult({
          success: true,

          operationCount:
            prepared.length,

          committedAt:
            new Date().toISOString(),
        })
      }

      function validateNextRegistration(index) {
        if (index >= registrationAdds.length) {
          commitOperations()
          return
        }

        checkRegistrationDraftState(
          stores,
          registrationAdds[index],
          prepared,
          () => validateNextRegistration(index + 1),
          abort
        )
      }

      function validateNextDraft(index) {
        if (index >= draftWrites.length) {
          validateNextRegistration(0)
          return
        }

        checkDraftRegistrationConflict(
          stores,
          draftWrites[index].entry,
          () => validateNextDraft(index + 1),
          abort
        )
      }

      validateNextDraft(0)
    }
  )
}

/* =========================================================
   WORKSPACE SNAPSHOT

   Reads all three stores within one consistent
   read-only transaction.
========================================================= */

export async function readLandmarkStorageSnapshot() {
  return runTransaction(
    STORE_NAMES,
    'readonly',
    (stores, setResult) => {
      const snapshot = {
        schemaVersion:
          LANDMARK_STORAGE_VERSION,

        drafts: [],
        registrations: [],
        metadata: [],
      }

      let completed = 0

      function complete() {
        completed++

        if (completed === 3) {
          setResult(snapshot)
        }
      }

      const draftRequest =
        stores[
          LANDMARK_STORAGE_STORES.DRAFTS
        ].getAll()

      draftRequest.onsuccess = () => {
        snapshot.drafts =
          draftRequest.result || []

        complete()
      }

      const registrationRequest =
        stores[
          LANDMARK_STORAGE_STORES.REGISTRATIONS
        ].getAll()

      registrationRequest.onsuccess = () => {
        snapshot.registrations =
          registrationRequest.result || []

        complete()
      }

      const metadataRequest =
        stores[
          LANDMARK_STORAGE_STORES.METADATA
        ].getAll()

      metadataRequest.onsuccess = () => {
        snapshot.metadata =
          metadataRequest.result || []

        complete()
      }
    }
  )
}

/* =========================================================
   STORAGE HEALTH CHECK
========================================================= */

export async function getLandmarkStorageHealth() {
  try {
    const snapshot =
      await readLandmarkStorageSnapshot()

    return {
      available: true,
      healthy: true,

      databaseName:
        LANDMARK_DATABASE_NAME,

      schemaVersion:
        LANDMARK_STORAGE_VERSION,

      draftCount:
        snapshot.drafts.length,

      registrationCount:
        snapshot.registrations.length,

      metadataCount:
        snapshot.metadata.length,

      checkedAt:
        new Date().toISOString(),

      errors: [],
    }
  } catch (error) {
    return {
      available:
        isLandmarkStorageAvailable(),

      healthy: false,

      errors: [
        error?.message ||
          'Landmark storage health check failed.',
      ],
    }
  }
}

/* =========================================================
   CLOSE DATABASE CONNECTION

   Closing the connection does not delete stored data.
========================================================= */

export async function closeLandmarkDatabase() {
  const connection = databasePromise

  if (!connection) return

  try {
    const database = await connection

    database.close()
  } finally {
    if (databasePromise === connection) {
      databasePromise = null
    }
  }
}