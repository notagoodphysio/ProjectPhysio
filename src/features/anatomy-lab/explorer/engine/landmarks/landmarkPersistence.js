import {
  createDraftCollection,
  validateLandmarkDraft,

} from './landmarkDraftManager.js'

import {
  createLandmarkKey,
  validateLandmarkRegistration,
} from './landmarkRegistry.js'

import {
  LANDMARK_STORAGE_VERSION,
  LANDMARK_STORAGE_STORES,
  saveLandmarkStorageEntry,
  removeLandmarkStorageEntry,
  commitLandmarkStorageBatch,
  readLandmarkStorageSnapshot,
  getLandmarkStorageHealth,
} from './landmarkStorage.js'

/* =========================================================
   NOTAGOODPHYSIO — LANDMARK PERSISTENCE CONTROLLER

   Shared anatomical persistence infrastructure.
   Validation, storage, restoration and atomic commits.
========================================================= */

export const LANDMARK_PERSISTENCE_VERSION = '1.0.0'

const STORES = LANDMARK_STORAGE_STORES

/* =========================================================
   SHARED UTILITIES
========================================================= */

function failure(errors) {
  return {
    success: false,
    errors: Array.isArray(errors)
      ? errors
      : [String(errors)],
  }
}

function errorMessage(error) {
  return error?.message ||
    'An unexpected persistence error occurred.'
}

function isNonEmptyString(value) {
  return (
    typeof value === 'string' &&
    value.trim().length > 0
  )
}

function deepFreezeRestoredRecord(value) {
  if (
    value &&
    typeof value === 'object' &&
    !Object.isFrozen(value)
  ) {
    for (const child of Object.values(value)) {
      deepFreezeRestoredRecord(child)
    }

    Object.freeze(value)
  }

  return value
}

function isValidTimestamp(value) {
  return (
    typeof value === 'string' &&
    Number.isFinite(Date.parse(value))
  )
}

function registrationKey(record) {
  return createLandmarkKey({
    system: record.system,
    structureId: record.structureId,
    landmarkId: record.landmarkId,
    assetId: record.geometry.assetId,
    assetVersion: record.geometry.assetVersion,
    meshId: record.geometry.meshId,
  })
}

function registrationIdentity(record) {
  return JSON.stringify([
    record.system,
    record.structureId,
    record.landmarkId,
    record.geometry.assetId,
    record.geometry.assetVersion,
  ])
}

function draftIdentity(draft) {
  return JSON.stringify([
    draft.system,
    draft.structureId,
    draft.landmarkId,
    draft.assetId,
    draft.assetVersion,
  ])
}

/* =========================================================
   ASSET COMPATIBILITY

   Expected assets must be supplied by the workspace.
   Unknown systems are not assumed to be compatible.
========================================================= */

export function validatePersistenceAsset(
  system,
  geometry,
  expectedAssets
) {
  const errors = []

  const expected =
    expectedAssets?.[system]

  if (!expected) {
    return {
      valid: false,
      errors: [
        `No expected asset configuration for ${system}.`,
      ],
    }
  }

  if (
    !isNonEmptyString(expected.id) ||
    !isNonEmptyString(expected.version) ||
    !isNonEmptyString(expected.units)
  ) {
    errors.push(
      'Expected asset configuration is incomplete.'
    )
  }

  if (geometry?.assetId !== expected.id) {
    errors.push('Asset identifier mismatch.')
  }

  if (
    geometry?.assetVersion !== expected.version
  ) {
    errors.push('Asset version mismatch.')
  }

  if (geometry?.units !== expected.units) {
    errors.push('Asset units mismatch.')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

/* =========================================================
   STORED ENTRY VALIDATION
========================================================= */

function validateStorageEnvelope(entry) {
  const errors = []

  if (!entry || typeof entry !== 'object') {
    return {
      valid: false,
      errors: ['Invalid storage entry.'],
    }
  }

  if (!isNonEmptyString(entry.key)) {
    errors.push('Storage key is missing.')
  }

  if (
    entry.schemaVersion !==
    LANDMARK_STORAGE_VERSION
  ) {
    errors.push(
      'Unsupported storage schema version.'
    )
  }

  if (
    !entry.value ||
    typeof entry.value !== 'object'
  ) {
    errors.push('Stored record is missing.')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

/* =========================================================
   DRAFT VALIDATION
========================================================= */

export function validatePersistentDraft(
  draft,
  expectedAssets
) {
  try {
    const validation =
      validateLandmarkDraft(draft)

    if (!validation.valid) {
      return validation
    }

    const assetValidation =
      validatePersistenceAsset(
        draft.system,
        draft.geometry,
        expectedAssets
      )

    const errors = [
      ...assetValidation.errors,
    ]

    if (
      typeof draft.registeredBy !== 'string'
    ) {
      errors.push(
        'Invalid draft author metadata.'
      )
    }

    if (typeof draft.notes !== 'string') {
      errors.push(
        'Invalid draft notes metadata.'
      )
    }

    if (draft.status !== 'captured') {
      errors.push(
        'Invalid persistent draft status.'
      )
    }

    if (!isValidTimestamp(draft.createdAt)) {
      errors.push(
        'Invalid draft creation timestamp.'
      )
    }

    if (!isValidTimestamp(draft.updatedAt)) {
      errors.push(
        'Invalid draft modification timestamp.'
      )
    }

    if (
      isValidTimestamp(draft.createdAt) &&
      isValidTimestamp(draft.updatedAt) &&
      Date.parse(draft.updatedAt) <
        Date.parse(draft.createdAt)
    ) {
      errors.push(
        'Draft modification timestamp precedes creation.'
      )
    }

    return {
      valid: errors.length === 0,
      errors,
    }
  } catch (error) {
    return {
      valid: false,
      errors: [errorMessage(error)],
    }
  }
}

/* =========================================================
   REGISTRATION VALIDATION
========================================================= */

export function validatePersistentRegistration(
  record,
  expectedAssets
) {
  try {
    const validation =
      validateLandmarkRegistration(record)

    if (!validation.valid) {
      return validation
    }

    const assetValidation =
      validatePersistenceAsset(
        record.system,
        record.geometry,
        expectedAssets
      )

    const errors = [
      ...assetValidation.errors,
    ]

    const allowedStatuses = [
      'registered',
      'pending-review',
      'in-review',
      'verified',
      'revision-required',
    ]

    if (
      !allowedStatuses.includes(
        record.registration.status
      )
    ) {
      errors.push(
        'Unsupported persistent registration status.'
      )
    }

    if (
      !isNonEmptyString(
        record.registration.registeredBy
      )
    ) {
      errors.push(
        'Registration author is required.'
      )
    }

    if (
      !isNonEmptyString(
        record.registration.registeredAt
      ) ||
      !Number.isFinite(
        Date.parse(
          record.registration.registeredAt
        )
      )
    ) {
      errors.push(
        'Registration timestamp is invalid.'
      )
    }

    if (
      typeof record.registration.notes !==
      'string'
    ) {
      errors.push(
        'Invalid registration notes metadata.'
      )
    }

    if (!registrationKey(record)) {
      errors.push(
        'Registration identity is incomplete.'
      )
    }

    return {
      valid: errors.length === 0,
      errors,
    }
  } catch (error) {
    return {
      valid: false,
      errors: [errorMessage(error)],
    }
  }
}

/* =========================================================
   SAVE INDIVIDUAL DRAFT
========================================================= */

export async function persistLandmarkDraft(
  draft,
  expectedAssets
) {
  const validation =
    validatePersistentDraft(
      draft,
      expectedAssets
    )

  if (!validation.valid) {
    return failure(validation.errors)
  }

  try {
    return await saveLandmarkStorageEntry(
      STORES.DRAFTS,
      draft.key,
      draft
    )
  } catch (error) {
    return failure(errorMessage(error))
  }
}

/* =========================================================
   REMOVE INDIVIDUAL DRAFT
========================================================= */

export async function deletePersistentLandmarkDraft(
  draftKey
) {
  if (!isNonEmptyString(draftKey)) {
    return failure(
      'A valid draft key is required.'
    )
  }

  try {
    return await removeLandmarkStorageEntry(
      STORES.DRAFTS,
      draftKey
    )
  } catch (error) {
    return failure(errorMessage(error))
  }
}

/* =========================================================
   SAVE INDIVIDUAL REGISTRATION
========================================================= */

export async function persistLandmarkRegistration(
  record,
  expectedAssets
) {
  const validation =
    validatePersistentRegistration(
      record,
      expectedAssets
    )

  if (!validation.valid) {
    return failure(validation.errors)
  }

  try {
    const key = registrationKey(record)

    const result =
      await commitLandmarkStorageBatch([
        {
          storeName: STORES.REGISTRATIONS,
          type: 'add',
          key,
          value: record,
        },
      ])

    return {
      ...result,
      key,
      errors: [],
    }
  } catch (error) {
    return failure(errorMessage(error))
  }
}

/* =========================================================
   ATOMIC REGISTRATION PERSISTENCE

   Registration records and corresponding draft deletions
   are committed within one IndexedDB transaction.
========================================================= */

export async function persistLandmarkRegistrationBatch({
  registrations = [],
  drafts = [],
  expectedAssets,
} = {}) {
  if (
    !Array.isArray(registrations) ||
    registrations.length === 0
  ) {
    return failure(
      'A non-empty registration batch is required.'
    )
  }

  if (
    !Array.isArray(drafts) ||
    drafts.length !== registrations.length
  ) {
    return failure(
      'Each registration must have one corresponding draft.'
    )
  }

  const errors = []
  const operations = []

  const registrationIdentities = new Set()
  const draftKeys = new Set()

  const draftMap = new Map()

  for (const draft of drafts) {
    const validation =
      validatePersistentDraft(
        draft,
        expectedAssets
      )

    if (!validation.valid) {
      errors.push(
        ...validation.errors
      )

      continue
    }

    const identity =
      draftIdentity(draft)

    if (
      draftMap.has(identity) ||
      draftKeys.has(draft.key)
    ) {
      errors.push(
        'Duplicate draft within persistence batch.'
      )

      continue
    }

    draftMap.set(identity, draft)
    draftKeys.add(draft.key)
  }

  for (const record of registrations) {
    const validation =
      validatePersistentRegistration(
        record,
        expectedAssets
      )

    if (!validation.valid) {
      errors.push(
        ...validation.errors
      )

      continue
    }

    const identity =
      registrationIdentity(record)

    if (
      registrationIdentities.has(identity)
    ) {
      errors.push(
        'Duplicate registration within persistence batch.'
      )

      continue
    }

    registrationIdentities.add(identity)

    const draft =
      draftMap.get(identity)

    if (!draft) {
      errors.push(
        `${record.landmarkId}: Corresponding draft not found.`
      )

      continue
    }

    const samePosition =
      record.geometry.position.every(
        (value, index) =>
          value === draft.geometry.position[index]
      )

    if (
      record.geometry.meshId !==
        draft.geometry.meshId ||
      record.academicId !==
        draft.academicId ||
      !samePosition
    ) {
      errors.push(
        `${record.landmarkId}: Draft and registration geometry do not match.`
      )

      continue
    }

    operations.push({
      storeName: STORES.REGISTRATIONS,
      type: 'add',
      key: registrationKey(record),
      value: record,
    })

    operations.push({
      storeName: STORES.DRAFTS,
      type: 'delete',
      key: draft.key,
      expectedDraft: draft,
    })
  }

  if (errors.length > 0) {
    return failure(errors)
  }

  if (
    operations.length !==
    registrations.length * 2
  ) {
    return failure(
      'Incomplete persistence batch.'
    )
  }

  try {
    const result =
      await commitLandmarkStorageBatch(
        operations
      )

    return {
      ...result,

      registrationCount:
        registrations.length,

      removedDraftCount:
        drafts.length,

      errors: [],
    }
  } catch (error) {
    return failure(errorMessage(error))
  }
}

/* =========================================================
   INDIVIDUAL REGISTRATION TRANSACTION
========================================================= */

export async function persistRegisteredLandmark({
  registration,
  draft,
  expectedAssets,
} = {}) {
  return persistLandmarkRegistrationBatch({
    registrations: [registration],
    drafts: [draft],
    expectedAssets,
  })
}

/* =========================================================
   VALIDATED WORKSPACE RESTORATION

   Invalid or incompatible records are reported.
   They are not automatically deleted from storage.
========================================================= */

export async function restoreLandmarkWorkspace({
  expectedAssets,
} = {}) {
  let snapshot

  try {
    snapshot =
      await readLandmarkStorageSnapshot()
  } catch (error) {
    return failure(errorMessage(error))
  }

  let collection =
    createDraftCollection()

  const registrations = []
  const rejected = []

  const registeredIdentities = new Set()

  function rejectEntry(
    storeName,
    entry,
    errors
  ) {
    rejected.push({
      storeName,

      key:
        entry?.key || null,

      landmarkId:
        entry?.value?.landmarkId ||
        null,

      errors,
    })
  }

  /* Restore registration records first. */

  for (const entry of snapshot.registrations) {
    const envelope =
      validateStorageEnvelope(entry)

    if (!envelope.valid) {
      rejectEntry(
        STORES.REGISTRATIONS,
        entry,
        envelope.errors
      )

      continue
    }

    const record =
      entry.value

    const validation =
      validatePersistentRegistration(
        record,
        expectedAssets
      )

    if (!validation.valid) {
      rejectEntry(
        STORES.REGISTRATIONS,
        entry,
        validation.errors
      )

      continue
    }

    if (
      entry.key !== registrationKey(record)
    ) {
      rejectEntry(
        STORES.REGISTRATIONS,
        entry,
        ['Registration storage key mismatch.']
      )

      continue
    }

    const identity =
      registrationIdentity(record)

    if (
      registeredIdentities.has(identity)
    ) {
      rejectEntry(
        STORES.REGISTRATIONS,
        entry,
        ['Duplicate stored registration.']
      )

      continue
    }

    registeredIdentities.add(identity)

    registrations.push(
      deepFreezeRestoredRecord(
        structuredClone(record)
      )
    )
  }

  /* Restore independent captured drafts. */

  for (const entry of snapshot.drafts) {
    const envelope =
      validateStorageEnvelope(entry)

    if (!envelope.valid) {
      rejectEntry(
        STORES.DRAFTS,
        entry,
        envelope.errors
      )

      continue
    }

    const draft =
      entry.value

    const validation =
      validatePersistentDraft(
        draft,
        expectedAssets
      )

    if (!validation.valid) {
      rejectEntry(
        STORES.DRAFTS,
        entry,
        validation.errors
      )

      continue
    }

    if (entry.key !== draft.key) {
      rejectEntry(
        STORES.DRAFTS,
        entry,
        ['Draft storage key mismatch.']
      )

      continue
    }

    if (
      registeredIdentities.has(
        draftIdentity(draft)
      )
    ) {
      rejectEntry(
        STORES.DRAFTS,
        entry,
        [
          'A registration already exists for this draft.',
        ]
      )

      continue
    }

    if (Object.hasOwn(collection, draft.key)) {
      rejectEntry(
        STORES.DRAFTS,
        entry,
        ['Duplicate stored draft.']
      )

      continue
    }

    const restoredDraft =
      deepFreezeRestoredRecord(
        structuredClone(draft)
      )

    collection = Object.freeze({
      ...collection,
      [restoredDraft.key]: restoredDraft,
    })
  }

  return {
    success: true,

    collection,
    registrations,
    rejected,

    restoredDraftCount:
      Object.keys(collection).length,

    restoredRegistrationCount:
      registrations.length,

    rejectedCount:
      rejected.length,

    restoredAt:
      new Date().toISOString(),

    errors: [],
  }
}

/* =========================================================
   PERSISTENCE HEALTH
========================================================= */

export async function getLandmarkPersistenceHealth() {
  const health =
    await getLandmarkStorageHealth()

  return {
    ...health,

    persistenceVersion:
      LANDMARK_PERSISTENCE_VERSION,
  }
}