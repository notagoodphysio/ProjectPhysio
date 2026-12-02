
/* =========================================================
   NOTAGOODPHYSIO — LANDMARK DRAFT MANAGER

   Shared anatomical landmark draft management
   Foundation v1.0.0

   Independent of React and the rendering engine.
========================================================= */

export const LANDMARK_DRAFT_MANAGER_VERSION = '1.0.0'

export const DRAFT_STATUS = Object.freeze({
  EMPTY: 'empty',
  CAPTURED: 'captured',
  REGISTERED: 'registered',
  VERIFIED: 'verified',
})

const SUPPORTED_SYSTEMS = Object.freeze([
  'osteology',
  'myology',
  'neurology',
  'arthrology',
  'angiology',
  'splanchnology',
])

/* =========================================================
   INTERNAL UTILITIES
========================================================= */

function isNonEmptyString(value) {
  return (
    typeof value === 'string' &&
    value.trim().length > 0
  )
}

function isFiniteVector(value) {
  return (
    Array.isArray(value) &&
    value.length === 3 &&
    value.every(Number.isFinite)
  )
}

function cloneData(value) {
  return JSON.parse(JSON.stringify(value))
}

function deepFreeze(value) {
  if (
    value &&
    typeof value === 'object' &&
    !Object.isFrozen(value)
  ) {
    Object.values(value).forEach(deepFreeze)
    Object.freeze(value)
  }

  return value
}

function createFailure(errors) {
  return {
    success: false,
    errors: Array.isArray(errors)
      ? errors
      : [errors],
  }
}

/* =========================================================
   DRAFT COLLECTION
========================================================= */

export function createDraftCollection() {
  return Object.freeze({})
}

/* =========================================================
   DRAFT IDENTITY

   Drafts are separated by anatomical system,
   structure, landmark and source asset version.
========================================================= */

export function createDraftKey(context = {}) {
  const {
    system,
    structureId,
    landmarkId,
    assetId,
    assetVersion,
  } = context

  const values = [
    system,
    structureId,
    landmarkId,
    assetId,
    assetVersion,
  ]

  if (!values.every(isNonEmptyString)) {
    return null
  }

  if (!SUPPORTED_SYSTEMS.includes(system)) {
    return null
  }

  return JSON.stringify(values)
}

/* =========================================================
   DRAFT VALIDATION
========================================================= */

export function validateLandmarkDraft(draft) {
  const errors = []

  if (!draft || typeof draft !== 'object') {
    return {
      valid: false,
      errors: ['A valid draft object is required.'],
    }
  }

  if (!SUPPORTED_SYSTEMS.includes(draft.system)) {
    errors.push('Unsupported anatomical system.')
  }

  const requiredFields = [
    'structureId',
    'academicId',
    'landmarkId',
    'name',
    'assetId',
    'assetVersion',
    'units',
  ]

  requiredFields.forEach(field => {
    if (!isNonEmptyString(draft[field])) {
      errors.push(`${field} is required.`)
    }
  })

  const expectedKey = createDraftKey(draft)

  if (!expectedKey || draft.key !== expectedKey) {
    errors.push('Invalid draft identity.')
  }

  const geometry = draft.geometry

  if (!geometry || typeof geometry !== 'object') {
    errors.push('Captured geometry is required.')
  } else {
    if (!isNonEmptyString(geometry.meshId)) {
      errors.push('Mesh identifier is required.')
    }

    if (geometry.coordinateSpace !== 'mesh-local') {
      errors.push(
        'Draft coordinates must use mesh-local space.'
      )
    }

    if (!isFiniteVector(geometry.position)) {
      errors.push(
        'Position must contain three finite coordinates.'
      )
    }

    if (
      geometry.normal != null &&
      (
        !isFiniteVector(geometry.normal) ||
        Math.hypot(...geometry.normal) === 0
      )
    ) {
      errors.push('Invalid surface normal.')
    }

    if (geometry.assetId !== draft.assetId) {
      errors.push('Geometry asset identifier mismatch.')
    }

    if (
      geometry.assetVersion !== draft.assetVersion
    ) {
      errors.push('Geometry asset version mismatch.')
    }

    if (geometry.units !== draft.units) {
      errors.push('Geometry units mismatch.')
    }

    for (const field of [
      'vertexIndices',
      'faceIndices',
    ]) {
      if (
        geometry[field] != null &&
        (
          !Array.isArray(geometry[field]) ||
          !geometry[field].every(
            index =>
              Number.isInteger(index) && index >= 0
          )
        )
      ) {
        errors.push(`Invalid ${field}.`)
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

/* =========================================================
   CREATE LANDMARK DRAFT
========================================================= */

export function createLandmarkDraft({
  system,
  structureId,
  academicId,
  landmarkId,
  name,
  region = null,
  side = null,
  assetId,
  assetVersion,
  units,
  geometry,
  registeredBy = '',
  notes = '',
} = {}) {
  const timestamp = new Date().toISOString()

  const draft = {
    schemaVersion: LANDMARK_DRAFT_MANAGER_VERSION,

    key: createDraftKey({
      system,
      structureId,
      landmarkId,
      assetId,
      assetVersion,
    }),

    system,
    structureId,
    academicId,
    landmarkId,
    name,
    region,
    side,

    assetId,
    assetVersion,
    units,

    geometry: geometry
      ? cloneData(geometry)
      : null,

    registeredBy,
    notes,

    status: DRAFT_STATUS.CAPTURED,

    createdAt: timestamp,
    updatedAt: timestamp,
  }

  const validation = validateLandmarkDraft(draft)

  if (!validation.valid) {
    return createFailure(validation.errors)
  }

  return {
    success: true,
    draft: deepFreeze(draft),
    errors: [],
  }
}

/* =========================================================
   ADD OR REPOSITION DRAFT

   Returns a new collection without mutating
   the previous collection.
========================================================= */

export function upsertLandmarkDraft(
  collection,
  draft,
  { allowedMeshIds = null } = {}
) {
  const validation = validateLandmarkDraft(draft)

  if (!validation.valid) {
    return {
      ...createFailure(validation.errors),
      collection,
    }
  }

  if (
    allowedMeshIds !== null &&
    (
      !Array.isArray(allowedMeshIds) ||
      !allowedMeshIds.includes(draft.geometry.meshId)
    )
  ) {
    return {
      ...createFailure(
        'Captured mesh does not belong to the active structure.'
      ),
      collection,
    }
  }

  const previous = collection?.[draft.key]

  const nextDraft = deepFreeze({
    ...cloneData(draft),

    status: DRAFT_STATUS.CAPTURED,

    createdAt:
      previous?.createdAt || draft.createdAt,

    updatedAt: new Date().toISOString(),
  })

  const nextCollection = Object.freeze({
    ...(collection || {}),
    [draft.key]: nextDraft,
  })

  return {
    success: true,
    collection: nextCollection,
    draft: nextDraft,
    replaced: Boolean(previous),
    errors: [],
  }
}

/* =========================================================
   RETRIEVE INDIVIDUAL DRAFT
========================================================= */

export function getLandmarkDraft(
  collection,
  context
) {
  const key =
    typeof context === 'string'
      ? context
      : createDraftKey(context)

  if (!key || !collection) {
    return null
  }

  return Object.hasOwn(collection, key)
    ? collection[key]
    : null
}

/* =========================================================
   RETRIEVE ALL DRAFTS
========================================================= */

export function getAllLandmarkDrafts(
  collection
) {
  return Object.values(collection || {})
}

/* =========================================================
   FILTER DRAFTS BY ANATOMICAL CONTEXT
========================================================= */

export function getContextLandmarkDrafts(
  collection,
  {
    system,
    structureId,
    academicId,
    assetId,
    assetVersion,
  } = {}
) {
  return getAllLandmarkDrafts(collection).filter(
    draft =>
      (!system || draft.system === system) &&
      (
        !structureId ||
        draft.structureId === structureId
      ) &&
      (
        !academicId ||
        draft.academicId === academicId
      ) &&
      (!assetId || draft.assetId === assetId) &&
      (
        !assetVersion ||
        draft.assetVersion === assetVersion
      )
  )
}

/* =========================================================
   UPDATE INDIVIDUAL DRAFT METADATA
========================================================= */

export function updateLandmarkDraftMetadata(
  collection,
  context,
  metadata = {}
) {
  const draft = getLandmarkDraft(
    collection,
    context
  )

  if (!draft) {
    return {
      ...createFailure('Landmark draft not found.'),
      collection,
    }
  }

  const updatedDraft = {
    ...draft,

    registeredBy:
      typeof metadata.registeredBy === 'string'
        ? metadata.registeredBy
        : draft.registeredBy,

    notes:
      typeof metadata.notes === 'string'
        ? metadata.notes
        : draft.notes,
  }

  return upsertLandmarkDraft(
    collection,
    updatedDraft
  )
}

/* =========================================================
   REMOVE ONE DRAFT
========================================================= */

export function removeLandmarkDraft(
  collection,
  context
) {
  const draft = getLandmarkDraft(
    collection,
    context
  )

  if (!draft) {
    return {
      success: false,
      collection,
      errors: ['Landmark draft not found.'],
    }
  }

  const nextCollection = {
    ...collection,
  }

  delete nextCollection[draft.key]

  return {
    success: true,
    collection: Object.freeze(nextCollection),
    removedDraft: draft,
    errors: [],
  }
}

/* =========================================================
   CLEAR DRAFTS FOR ONE ANATOMICAL CONTEXT

   Explicit confirmation is required.
========================================================= */

export function clearContextLandmarkDrafts(
  collection,
  context = {},
  { confirmed = false } = {}
) {
  const requiredFields = [
    'system',
    'structureId',
    'assetId',
    'assetVersion',
  ]

  if (
    !requiredFields.every(
      field => isNonEmptyString(context[field])
    )
  ) {
    return {
      ...createFailure(
        'A complete anatomical context is required.'
      ),
      collection,
    }
  }

  if (!confirmed) {
    return {
      ...createFailure(
        'Draft deletion requires confirmation.'
      ),
      collection,
    }
  }

  const drafts = getContextLandmarkDrafts(
    collection,
    context
  )

  const nextCollection = {
    ...(collection || {}),
  }

  drafts.forEach(draft => {
    delete nextCollection[draft.key]
  })

  return {
    success: true,
    collection: Object.freeze(nextCollection),
    removedCount: drafts.length,
    errors: [],
  }
}

/* =========================================================
   UNSAVED DRAFT DETECTION
========================================================= */

export function hasUnsavedLandmarkDrafts(
  collection,
  context = {}
) {
  return (
    getContextLandmarkDrafts(
      collection,
      context
    ).length > 0
  )
}

/* =========================================================
   REGISTRATION PROGRESS
========================================================= */

export function getLandmarkDraftProgress({
  landmarks = [],
  collection = {},
  registrations = [],
  context = {},
} = {}) {
  const contextFields = [
    'system',
    'structureId',
    'assetId',
    'assetVersion',
  ]

  if (
    !contextFields.every(
      field => isNonEmptyString(context[field])
    )
  ) {
    return {
      ...createFailure(
        'Complete context required for progress calculation.'
      ),
    }
  }

  const drafts = getContextLandmarkDrafts(
    collection,
    context
  )

  const draftIds = new Set(
    drafts.map(draft => draft.landmarkId)
  )

  const matchingRegistrations =
    registrations.filter(record =>
      record.system === context.system &&
      record.structureId === context.structureId &&
      record.geometry?.assetId === context.assetId &&
      record.geometry?.assetVersion ===
        context.assetVersion &&
      [
        'registered',
        'pending-review',
        'in-review',
        'verified',
      ].includes(record.registration?.status)
    )

  const registeredIds = new Set(
    matchingRegistrations.map(
      record => record.landmarkId
    )
  )

  const verifiedIds = new Set(
    matchingRegistrations
      .filter(
        record =>
          record.registration?.status === 'verified'
      )
      .map(record => record.landmarkId)
  )

  const uniqueLandmarks = [
    ...new Map(
      landmarks
        .filter(
          item =>
            item &&
            isNonEmptyString(item.id)
        )
        .map(item => [item.id, item])
    ).values(),
  ]

  const items = uniqueLandmarks.map(landmark => {
    let status = DRAFT_STATUS.EMPTY

    if (verifiedIds.has(landmark.id)) {
      status = DRAFT_STATUS.VERIFIED
    } else if (registeredIds.has(landmark.id)) {
      status = DRAFT_STATUS.REGISTERED
    } else if (draftIds.has(landmark.id)) {
      status = DRAFT_STATUS.CAPTURED
    }

    return {
      landmarkId: landmark.id,
      name: landmark.name,
      status,
      hasDraft: draftIds.has(landmark.id),
    }
  })

  const total = items.length

  const captured = items.filter(
    item => item.status === DRAFT_STATUS.CAPTURED
  ).length

  const registered = items.filter(
    item =>
      item.status === DRAFT_STATUS.REGISTERED
  ).length

  const verified = items.filter(
    item => item.status === DRAFT_STATUS.VERIFIED
  ).length

  const completed =
    captured + registered + verified

  const remaining = total - completed

  return {
    success: true,
    total,
    captured,
    registered,
    verified,
    completed,
    remaining,

    unsaved: items.filter(
      item => item.hasDraft
    ).length,

    percentage:
      total > 0
        ? Math.round((completed / total) * 100)
        : 0,

    registrationPercentage:
      total > 0
        ? Math.round(
            ((registered + verified) / total) * 100
          )
        : 0,

    verificationPercentage:
      total > 0
        ? Math.round((verified / total) * 100)
        : 0,

    items,
  }
}

/* =========================================================
   PREPARE DRAFTS FOR BATCH REGISTRATION

   Does not register or delete any draft.
========================================================= */

export function prepareLandmarkDraftBatch(
  collection,
  context = {}
) {
  const requiredFields = [
    'system',
    'structureId',
    'assetId',
    'assetVersion',
  ]

  if (
    !requiredFields.every(
      field => isNonEmptyString(context[field])
    )
  ) {
    return createFailure(
      'Complete context required for batch preparation.'
    )
  }

  const drafts = getContextLandmarkDrafts(
    collection,
    context
  )

  const validDrafts = []
  const rejectedDrafts = []

  drafts.forEach(draft => {
    const validation =
      validateLandmarkDraft(draft)

    if (validation.valid) {
      validDrafts.push(cloneData(draft))
    } else {
      rejectedDrafts.push({
        key: draft.key,
        landmarkId: draft.landmarkId,
        errors: validation.errors,
      })
    }
  })

  return {
    success:
      validDrafts.length > 0 &&
      rejectedDrafts.length === 0,

    total: drafts.length,
    validCount: validDrafts.length,
    rejectedCount: rejectedDrafts.length,

    drafts: validDrafts,
    rejectedDrafts,

    errors:
      drafts.length === 0
        ? ['No landmark drafts available.']
        : rejectedDrafts.flatMap(
            draft => draft.errors
          ),
  }
}
