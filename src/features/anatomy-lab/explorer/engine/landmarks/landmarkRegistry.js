
import * as THREE from 'three'

/* =========================================================
   NOTAGOODPHYSIO
   SHARED ANATOMICAL LANDMARK REGISTRY
   Version 1.0.0
========================================================= */

export const LANDMARK_REGISTRY_VERSION = '1.0.0'

export const LANDMARK_REGISTRATION_STATUS = Object.freeze({
  UNREGISTERED: 'unregistered',
  REGISTERED: 'registered',
  PENDING_REVIEW: 'pending-review',
  IN_REVIEW: 'in-review',
  VERIFIED: 'verified',
  REVISION_REQUIRED: 'revision-required',
})

export const LANDMARK_COORDINATE_SPACE = Object.freeze({
  MESH_LOCAL: 'mesh-local',
  WORLD: 'world',
})

export const LANDMARK_SYSTEMS = Object.freeze([
  'osteology',
  'myology',
  'neurology',
  'arthrology',
  'angiology',
  'splanchnology',
])

export const LANDMARK_DISPLAY_TYPES = Object.freeze({
  POINT: 'point',
  LINE: 'line',
  REGION: 'region',
  SURFACE: 'surface',
})

const landmarkRegistry = new Map()

/* =========================================================
   01. GENERAL UTILITIES
========================================================= */

function isNonEmptyString(value) {
  return typeof value === 'string' &&
    value.trim().length > 0
}

function normaliseString(value) {
  return typeof value === 'string'
    ? value.trim()
    : ''
}

function normaliseIdentifier(value) {
  return normaliseString(value).toLowerCase()
}

function isFiniteVector(value) {
  return Array.isArray(value) &&
    value.length === 3 &&
    value.every(Number.isFinite)
}

function isValidIndexArray(value) {
  return Array.isArray(value) &&
    value.every(
      item => Number.isInteger(item) && item >= 0
    )
}

function isStringArray(value) {
  return Array.isArray(value) &&
    value.every(isNonEmptyString)
}

function deepFreeze(value) {
  if (
    value &&
    typeof value === 'object' &&
    !Object.isFrozen(value)
  ) {
    Object.freeze(value)
    Object.values(value).forEach(deepFreeze)
  }

  return value
}

function cloneVector(value) {
  return value == null
    ? null
    : structuredClone(value)
}

function toVector3(value) {
  if (
    value?.isVector3 &&
    value.toArray().every(Number.isFinite)
  ) {
    return value.clone()
  }

  return isFiniteVector(value)
    ? new THREE.Vector3(...value)
    : null
}

function validationResult(errors = [], warnings = []) {
  return {
    valid: errors.length === 0,
    errors,
    warnings,
  }
}

/* =========================================================
   02. UNIQUE LANDMARK IDENTIFICATION
========================================================= */

export function createLandmarkKey({
  system,
  structureId,
  landmarkId,
  assetId,
  assetVersion,
  meshId,
} = {}) {
  const parts = [
    normaliseIdentifier(system),
    normaliseIdentifier(structureId),
    normaliseIdentifier(landmarkId),
    normaliseString(assetId),
    normaliseString(assetVersion),
    normaliseString(meshId),
  ]

  return parts.every(Boolean)
    ? JSON.stringify(parts)
    : null
}

function getRecordKey(record) {
  return createLandmarkKey({
    system: record.system,
    structureId: record.structureId,
    landmarkId: record.landmarkId,
    assetId: record.geometry.assetId,
    assetVersion: record.geometry.assetVersion,
    meshId: record.geometry.meshId,
  })
}

/* =========================================================
   03. REGISTRATION FACTORY
========================================================= */

export function createLandmarkRegistration(data = {}) {
  const geometry = data.geometry ?? {}
  const registration = data.registration ?? {}

  return {
    schemaVersion: LANDMARK_REGISTRY_VERSION,

    landmarkId: normaliseIdentifier(data.landmarkId),
    structureId: normaliseIdentifier(data.structureId),
    academicId: normaliseIdentifier(data.academicId),
    system: normaliseIdentifier(data.system),

    name: normaliseString(data.name),
    region: normaliseString(data.region),
    side: data.side ?? null,

    displayType:
      data.displayType ??
      LANDMARK_DISPLAY_TYPES.POINT,

    geometry: {
      assetId: normaliseString(geometry.assetId),
      assetVersion: normaliseString(geometry.assetVersion),
      meshId: normaliseString(geometry.meshId),

      coordinateSpace:
        geometry.coordinateSpace ??
        LANDMARK_COORDINATE_SPACE.MESH_LOCAL,

      units: geometry.units ?? null,

      position: cloneVector(geometry.position),
      normal: cloneVector(geometry.normal),

      vertexIndices: structuredClone(
        geometry.vertexIndices ?? []
      ),

      faceIndices: structuredClone(
        geometry.faceIndices ?? []
      ),

      cameraPosition: cloneVector(
        geometry.cameraPosition
      ),

      cameraTarget: cloneVector(
        geometry.cameraTarget
      ),

      regionMeshUrl: geometry.regionMeshUrl ?? null,
    },

    registration: {
      status:
        registration.status ??
        LANDMARK_REGISTRATION_STATUS.UNREGISTERED,

      method: normaliseString(registration.method),

      registeredBy: normaliseString(
        registration.registeredBy
      ),

      registeredAt:
        registration.registeredAt ?? null,

      reviewedBy: normaliseString(
        registration.reviewedBy
      ),

      reviewedAt:
        registration.reviewedAt ?? null,

      notes: normaliseString(registration.notes),
    },

    referenceIds: structuredClone(
      data.referenceIds ?? []
    ),

    relatedStructureIds: structuredClone(
      data.relatedStructureIds ?? []
    ),

    attachmentIds: structuredClone(
      data.attachmentIds ?? []
    ),

    clinicalConditionIds: structuredClone(
      data.clinicalConditionIds ?? []
    ),
  }
}

/* =========================================================
   04. REGISTRATION VALIDATION
========================================================= */

export function validateLandmarkRegistration(record) {
  const errors = []
  const warnings = []

  if (!record || typeof record !== 'object') {
    return validationResult([
      'Landmark registration must be an object.',
    ])
  }

  if (record.schemaVersion !== LANDMARK_REGISTRY_VERSION) {
    errors.push('Unsupported registry version.')
  }

  const requiredFields = [
    'landmarkId',
    'structureId',
    'academicId',
    'system',
    'name',
  ]

  requiredFields.forEach(field => {
    if (!isNonEmptyString(record[field])) {
      errors.push(`${field} is required.`)
    }
  })

  if (!LANDMARK_SYSTEMS.includes(record.system)) {
    errors.push('Unsupported anatomical system.')
  }

  if (
    !Object.values(LANDMARK_DISPLAY_TYPES)
      .includes(record.displayType)
  ) {
    errors.push('Invalid landmark display type.')
  }

  if (
    record.side !== null &&
    !['right', 'left', 'midline'].includes(record.side)
  ) {
    errors.push('Invalid anatomical laterality.')
  }

  const geometry = record.geometry

  if (!geometry || typeof geometry !== 'object') {
    errors.push('Geometry information is required.')
    return validationResult(errors, warnings)
  }

  if (
    geometry.coordinateSpace !==
    LANDMARK_COORDINATE_SPACE.MESH_LOCAL
  ) {
    errors.push(
      'Persistent annotations require mesh-local coordinates.'
    )
  }

  const vectorFields = [
    'position',
    'normal',
    'cameraPosition',
    'cameraTarget',
  ]

  vectorFields.forEach(field => {
    if (
      geometry[field] !== null &&
      !isFiniteVector(geometry[field])
    ) {
      errors.push(
        `${field} must contain three finite numbers.`
      )
    }
  })

  if (
    isFiniteVector(geometry.normal) &&
    new THREE.Vector3(...geometry.normal).lengthSq() === 0
  ) {
    errors.push('Surface normal cannot be zero.')
  }

  if (!isValidIndexArray(geometry.vertexIndices)) {
    errors.push('Invalid vertex indices.')
  }

  if (!isValidIndexArray(geometry.faceIndices)) {
    errors.push('Invalid face indices.')
  }

  const relationshipFields = [
    'referenceIds',
    'relatedStructureIds',
    'attachmentIds',
    'clinicalConditionIds',
  ]

  relationshipFields.forEach(field => {
    if (!isStringArray(record[field])) {
      errors.push(
        `${field} must contain valid identifiers.`
      )
    }
  })

  const status = record.registration?.status

  if (
    !Object.values(LANDMARK_REGISTRATION_STATUS)
      .includes(status)
  ) {
    errors.push('Invalid registration status.')
  }

  if (
    status !==
    LANDMARK_REGISTRATION_STATUS.UNREGISTERED
  ) {
    const requiredGeometryFields = [
      'assetId',
      'assetVersion',
      'meshId',
      'units',
    ]

    requiredGeometryFields.forEach(field => {
      if (!isNonEmptyString(geometry[field])) {
        errors.push(`Geometry ${field} is required.`)
      }
    })

    if (!isFiniteVector(geometry.position)) {
      errors.push(
        'Registered landmarks require a valid position.'
      )
    }

    if (!isNonEmptyString(record.registration?.method)) {
      warnings.push(
        'Registration method has not been documented.'
      )
    }
  }

  if (
    status === LANDMARK_REGISTRATION_STATUS.VERIFIED
  ) {
    if (
      !isNonEmptyString(record.registration?.reviewedBy)
    ) {
      errors.push('Verified landmarks require a reviewer.')
    }

    if (
      !record.registration?.reviewedAt ||
      !Number.isFinite(
        Date.parse(record.registration.reviewedAt)
      )
    ) {
      errors.push('A valid review date is required.')
    }

    if (!record.referenceIds?.length) {
      errors.push('Anatomical references are required.')
    }
  }

  return validationResult(errors, warnings)
}

/* =========================================================
   05. REGISTRY OPERATIONS
========================================================= */

export function registerLandmark(
  record,
  { replace = false } = {}
) {
  const validation =
    validateLandmarkRegistration(record)

  if (!validation.valid) {
    return {
      success: false,
      key: null,
      ...validation,
    }
  }

  const key = getRecordKey(record)

  if (!key) {
    return {
      success: false,
      key: null,
      valid: false,
      errors: ['Incomplete asset or mesh identity.'],
      warnings: validation.warnings,
    }
  }

  if (landmarkRegistry.has(key) && !replace) {
    return {
      success: false,
      key,
      valid: false,
      errors: ['Landmark registration already exists.'],
      warnings: validation.warnings,
    }
  }

  const storedRecord = deepFreeze(
    structuredClone(record)
  )

  landmarkRegistry.set(key, storedRecord)

  return {
    success: true,
    key,
    record: storedRecord,
    ...validation,
  }
}

/* =========================================================
   ATOMIC BATCH LANDMARK REGISTRATION
   Validate and stage every record before registry mutation.
========================================================= */

export function registerLandmarkBatch(records) {
  const failure = (errors, rejected = []) => ({
    success: false,
    total: Array.isArray(records)
      ? records.length
      : 0,
    registeredCount: 0,
    registrations: [],
    rejected,
    errors,
  })

  if (
    !Array.isArray(records) ||
    records.length === 0
  ) {
    return failure([
      'A non-empty landmark registration batch is required.',
    ])
  }

  const staged = []
  const rejected = []
  const batchKeys = new Set()
  const batchIdentities = new Set()

  const existingIdentities = new Set(
    Array.from(landmarkRegistry.values()).map(
      record => JSON.stringify([
        record.system,
        record.structureId,
        record.landmarkId,
        record.geometry.assetId,
        record.geometry.assetVersion,
      ])
    )
  )

  const registeredAt =
    new Date().toISOString()

  records.forEach((record, index) => {
    const errors = []

    try {
      const validation =
        validateLandmarkRegistration(record)

      if (!validation.valid) {
        rejected.push({
          index,
          landmarkId:
            record?.landmarkId || null,
          errors: validation.errors,
        })

        return
      }

      const key = getRecordKey(record)

      const identity = JSON.stringify([
        record.system,
        record.structureId,
        record.landmarkId,
        record.geometry.assetId,
        record.geometry.assetVersion,
      ])

      if (!key) {
        errors.push(
          'Incomplete asset or mesh identity.'
        )
      }

      if (
        record.registration.status !==
        LANDMARK_REGISTRATION_STATUS.PENDING_REVIEW
      ) {
        errors.push(
          'Batch registrations must be pending anatomical review.'
        )
      }

      if (
        typeof record.registration.registeredBy !==
          'string' ||
        !record.registration.registeredBy.trim()
      ) {
        errors.push(
          'Registration author is required.'
        )
      }

      if (
        landmarkRegistry.has(key) ||
        existingIdentities.has(identity)
      ) {
        errors.push(
          'Landmark registration already exists.'
        )
      }

      if (
        batchKeys.has(key) ||
        batchIdentities.has(identity)
      ) {
        errors.push(
          'Duplicate landmark within the batch.'
        )
      }

      if (errors.length > 0) {
        rejected.push({
          index,
          landmarkId: record.landmarkId,
          errors,
        })

        return
      }

      const storedRecord =
        structuredClone(record)

      storedRecord.registration.registeredAt =
        registeredAt

      storedRecord.registration.reviewedBy = ''
      storedRecord.registration.reviewedAt = null

      const finalValidation =
        validateLandmarkRegistration(
          storedRecord
        )

      if (!finalValidation.valid) {
        rejected.push({
          index,
          landmarkId: record.landmarkId,
          errors: finalValidation.errors,
        })

        return
      }

      const frozenRecord =
        deepFreeze(storedRecord)

      batchKeys.add(key)
      batchIdentities.add(identity)

      staged.push({
        key,
        record: frozenRecord,
        warnings:
          finalValidation.warnings || [],
      })
    } catch (error) {
      rejected.push({
        index,
        landmarkId:
          record?.landmarkId || null,
        errors: [
          error?.message ||
            'Unable to prepare landmark registration.',
        ],
      })
    }
  })

  if (
    rejected.length > 0 ||
    staged.length !== records.length
  ) {
    return failure(
      rejected.flatMap(item =>
        item.errors.map(
          error =>
            `${item.landmarkId || `Record ${item.index + 1}`}: ${error}`
        )
      ),
      rejected
    )
  }

  // All records are validated and staged.
  // No existing registrations will be overwritten.

  const committedKeys = []

  try {
    for (const item of staged) {
      landmarkRegistry.set(
        item.key,
        item.record
      )

      committedKeys.push(item.key)
    }
  } catch (error) {
    // Roll back only records inserted by this batch.

    committedKeys.forEach(key => {
      landmarkRegistry.delete(key)
    })

    return failure([
      error?.message ||
        'Batch registration failed and was rolled back.',
    ])
  }

  return {
    success: true,
    total: records.length,
    registeredCount: staged.length,
    registrations: staged,
    rejected: [],
    errors: [],
  }
}

/* =========================================================
   RESTORE PERSISTED LANDMARK REGISTRATIONS

   Restores validated records without changing their
   original registration or anatomical review history.
========================================================= */

export function restoreLandmarkRegistrations(records) {
  const failure = errors => ({
    success: false,
    restoredCount: 0,
    skippedCount: 0,
    registrations: [],
    errors,
  })

  if (!Array.isArray(records)) {
    return failure([
      'Restoration requires an array of registrations.',
    ])
  }

  const identityOf = record =>
    JSON.stringify([
      record.system,
      record.structureId,
      record.landmarkId,
      record.geometry.assetId,
      record.geometry.assetVersion,
    ])

  const existingIdentities = new Map()

  for (const [key, record] of landmarkRegistry) {
    existingIdentities.set(
      identityOf(record),
      key
    )
  }

  const staged = new Map()
  const stagedIdentities = new Set()
  const errors = []

  let skippedCount = 0

  const allowedStatuses = new Set([
    'registered',
    'pending-review',
    'in-review',
    'verified',
    'revision-required',
  ])

  for (const record of records) {
    try {
      const validation =
        validateLandmarkRegistration(record)

      if (!validation.valid) {
        errors.push(
          ...(validation.errors || [
            'Invalid restored registration.',
          ])
        )

        continue
      }

      const key = getRecordKey(record)

      if (!key) {
        errors.push(
          'Restored registration has no valid key.'
        )

        continue
      }

      if (
        !allowedStatuses.has(
          record.registration.status
        )
      ) {
        errors.push(
          `${record.landmarkId}: invalid restoration status.`
        )

        continue
      }

      if (
        typeof record.registration.registeredBy !== 'string' ||
        !record.registration.registeredBy.trim() ||
        typeof record.registration.registeredAt !== 'string' ||
        !Number.isFinite(
          Date.parse(record.registration.registeredAt)
        )
      ) {
        errors.push(
          `${record.landmarkId}: invalid registration history.`
        )

        continue
      }

      const identity = identityOf(record)

      if (stagedIdentities.has(identity)) {
        errors.push(
          `${record.landmarkId}: duplicate restoration identity.`
        )

        continue
      }

      stagedIdentities.add(identity)

      if (existingIdentities.has(identity)) {
        const existingKey =
          existingIdentities.get(identity)

        const existingRecord =
          landmarkRegistry.get(existingKey)

        if (
          existingKey === key &&
          JSON.stringify(existingRecord) ===
            JSON.stringify(record)
        ) {
          skippedCount++
          continue
        }

        errors.push(
          `${record.landmarkId}: conflicts with an existing registration.`
        )

        continue
      }

      if (
        landmarkRegistry.has(key) ||
        staged.has(key)
      ) {
        errors.push(
          `${record.landmarkId}: duplicate registration key.`
        )

        continue
      }

      const restoredRecord =
        deepFreeze(
          structuredClone(record)
        )

      staged.set(
        key,
        restoredRecord
      )
    } catch (error) {
      errors.push(
        error?.message ||
          'Unable to restore registration.'
      )
    }
  }

  if (errors.length > 0) {
    return failure(errors)
  }

  const insertedKeys = []

  try {
    for (const [key, record] of staged) {
      landmarkRegistry.set(key, record)
      insertedKeys.push(key)
    }
  } catch (error) {
    for (const key of insertedKeys) {
      landmarkRegistry.delete(key)
    }

    return failure([
      error?.message ||
        'Registry restoration failed.',
    ])
  }

  return {
    success: true,
    restoredCount: staged.size,
    skippedCount,
    registrations: Array.from(
      staged.values()
    ),
    errors: [],
  }
}

export function getLandmarkRegistration(identifier) {
  const key = typeof identifier === 'string'
    ? identifier
    : createLandmarkKey(identifier)

  return landmarkRegistry.get(key) ?? null
}

export function hasLandmarkRegistration(identifier) {
  return Boolean(
    getLandmarkRegistration(identifier)
  )
}

export function getAllLandmarkRegistrations() {
  return Array.from(landmarkRegistry.values())
}

export function getLandmarksForStructure(
  structureId,
  {
    system = null,
    assetId = null,
    assetVersion = null,
    meshId = null,
    verifiedOnly = false,
  } = {}
) {
  const id = normaliseIdentifier(structureId)

  return getAllLandmarkRegistrations().filter(record =>
    record.structureId === id &&
    (!system || record.system === system) &&
    (!assetId || record.geometry.assetId === assetId) &&
    (!assetVersion ||
      record.geometry.assetVersion === assetVersion) &&
    (!meshId || record.geometry.meshId === meshId) &&
    (!verifiedOnly ||
      record.registration.status ===
        LANDMARK_REGISTRATION_STATUS.VERIFIED)
  )
}

export function getLandmarksForMesh(
  meshId,
  {
    assetId = null,
    assetVersion = null,
  } = {}
) {
  return getAllLandmarkRegistrations().filter(record =>
    record.geometry.meshId === meshId &&
    (!assetId || record.geometry.assetId === assetId) &&
    (!assetVersion ||
      record.geometry.assetVersion === assetVersion)
  )
}

/* =========================================================
   06. MESH RESOLUTION
========================================================= */

export function findLandmarkMesh(model, meshId) {
  if (!model?.traverse || !isNonEmptyString(meshId)) {
    return null
  }

  const matches = []

  model.traverse(object => {
    if (object.isMesh && object.name === meshId) {
      matches.push(object)
    }
  })

  return matches.length === 1
    ? matches[0]
    : null
}

function hasValidTransform(mesh) {
  mesh.updateWorldMatrix(true, false)

  const determinant = mesh.matrixWorld.determinant()

  return Number.isFinite(determinant) &&
    determinant !== 0
}

/* =========================================================
   07. COORDINATE TRANSFORMATION
========================================================= */

export function localToWorldPosition(mesh, position) {
  const vector = toVector3(position)

  if (
    !mesh?.isMesh ||
    !vector ||
    !hasValidTransform(mesh)
  ) {
    return null
  }

  const result = mesh.localToWorld(vector)

  return result.toArray().every(Number.isFinite)
    ? result
    : null
}

export function worldToLocalPosition(mesh, position) {
  const vector = toVector3(position)

  if (
    !mesh?.isMesh ||
    !vector ||
    !hasValidTransform(mesh)
  ) {
    return null
  }

  const result = mesh.worldToLocal(vector)

  return result.toArray().every(Number.isFinite)
    ? result
    : null
}

export function localToWorldNormal(mesh, normal) {
  const vector = toVector3(normal)

  if (
    !mesh?.isMesh ||
    !vector ||
    vector.lengthSq() === 0 ||
    !hasValidTransform(mesh)
  ) {
    return null
  }

  const normalMatrix =
    new THREE.Matrix3().getNormalMatrix(
      mesh.matrixWorld
    )

  const result = vector
    .applyMatrix3(normalMatrix)
    .normalize()

  return result.toArray().every(Number.isFinite)
    ? result
    : null
}

/* =========================================================
   08. SURFACE PROXIMITY
========================================================= */

export function getNearestSurfacePoint(
  mesh,
  localPosition
) {
  const point = toVector3(localPosition)

  const geometry = mesh?.geometry
  const positions = geometry?.attributes?.position

  if (
    !mesh?.isMesh ||
    !point ||
    !positions ||
    positions.count < 3
  ) {
    return null
  }

  const index = geometry.index

  const triangleCount = Math.floor(
    (index?.count ?? positions.count) / 3
  )

  const a = new THREE.Vector3()
  const b = new THREE.Vector3()
  const c = new THREE.Vector3()

  const triangle = new THREE.Triangle()
  const candidate = new THREE.Vector3()

  let nearestPoint = null
  let nearestNormal = null
  let nearestFaceIndex = null
  let minimumDistanceSquared = Infinity

  for (let faceIndex = 0;
    faceIndex < triangleCount;
    faceIndex += 1
  ) {
    const offset = faceIndex * 3

    const ia = index ? index.getX(offset) : offset

    const ib = index
      ? index.getX(offset + 1)
      : offset + 1

    const ic = index
      ? index.getX(offset + 2)
      : offset + 2

    if (
      [ia, ib, ic].some(
        i => !Number.isInteger(i) ||
          i < 0 ||
          i >= positions.count
      )
    ) {
      continue
    }

    a.fromBufferAttribute(positions, ia)
    b.fromBufferAttribute(positions, ib)
    c.fromBufferAttribute(positions, ic)

    triangle.set(a, b, c)

    const area = triangle.getArea()

    if (!Number.isFinite(area) || area === 0) {
      continue
    }

    triangle.closestPointToPoint(point, candidate)

    const distanceSquared =
      candidate.distanceToSquared(point)

    if (distanceSquared < minimumDistanceSquared) {
      minimumDistanceSquared = distanceSquared
      nearestPoint = candidate.clone()

      nearestNormal = triangle.getNormal(
        new THREE.Vector3()
      )

      nearestFaceIndex = faceIndex
    }
  }

  if (!nearestPoint) return null

  return {
    position: nearestPoint.toArray(),
    normal: nearestNormal?.toArray() ?? null,
    faceIndex: nearestFaceIndex,
    distance: Math.sqrt(minimumDistanceSquared),
    coordinateSpace:
      LANDMARK_COORDINATE_SPACE.MESH_LOCAL,
  }
}

/* =========================================================
   09. GEOMETRY COMPATIBILITY
========================================================= */

export function validateLandmarkAgainstMesh(
  record,
  mesh,
  {
    assetId = null,
    assetVersion = null,
    surfaceTolerance = null,
  } = {}
) {
  const validation =
    validateLandmarkRegistration(record)

  const errors = [...validation.errors]
  const warnings = [...validation.warnings]

  if (!validation.valid) {
    return validationResult(errors, warnings)
  }

  if (!mesh?.isMesh) {
    errors.push('A valid anatomical mesh is required.')
    return validationResult(errors, warnings)
  }

  if (mesh.name !== record.geometry.meshId) {
    errors.push('Mesh identity mismatch.')
  }

  if (assetId && record.geometry.assetId !== assetId) {
    errors.push('Asset identity mismatch.')
  }

  if (
    assetVersion &&
    record.geometry.assetVersion !== assetVersion
  ) {
    errors.push('Asset version mismatch.')
  }

  const positionCount =
    mesh.geometry?.attributes?.position?.count ?? 0

  const faceCount = Math.floor(
    (mesh.geometry?.index?.count ?? positionCount) / 3
  )

  if (!positionCount) {
    errors.push('Mesh has no usable position geometry.')
  }

  record.geometry.vertexIndices.forEach(index => {
    if (index >= positionCount) {
      errors.push(`Vertex index ${index} is out of bounds.`)
    }
  })

  record.geometry.faceIndices.forEach(index => {
    if (index >= faceCount) {
      errors.push(`Face index ${index} is out of bounds.`)
    }
  })

  let surface = null

  if (
    surfaceTolerance !== null &&
    (
      !Number.isFinite(surfaceTolerance) ||
      surfaceTolerance < 0
    )
  ) {
    errors.push('Invalid surface tolerance.')
  }

  if (
    errors.length === 0 &&
    surfaceTolerance !== null
  ) {
    surface = getNearestSurfacePoint(
      mesh,
      record.geometry.position
    )

    if (!surface) {
      errors.push('Unable to evaluate surface proximity.')
    } else if (surface.distance > surfaceTolerance) {
      errors.push(
        'Landmark lies outside the permitted surface tolerance.'
      )
    }
  }

  if (!assetId || !assetVersion) {
    warnings.push(
      'Full asset compatibility has not been checked.'
    )
  }

  if (surfaceTolerance === null) {
    warnings.push('Surface proximity has not been checked.')
  }

  return {
    ...validationResult(errors, warnings),
    surface,
  }
}

/* =========================================================
   10. RENDERING ELIGIBILITY
========================================================= */

export function canRenderLandmark(
  record,
  { verifiedOnly = false } = {}
) {
  if (!validateLandmarkRegistration(record).valid) {
    return false
  }

  const status = record.registration.status

  if (
    status === LANDMARK_REGISTRATION_STATUS.UNREGISTERED ||
    status === LANDMARK_REGISTRATION_STATUS.REVISION_REQUIRED
  ) {
    return false
  }

  if (
    verifiedOnly &&
    status !== LANDMARK_REGISTRATION_STATUS.VERIFIED
  ) {
    return false
  }

  return isFiniteVector(record.geometry.position) &&
    isNonEmptyString(record.geometry.meshId)
}

/* =========================================================
   11. WORLD SPACE LANDMARK RESOLUTION
========================================================= */

export function resolveLandmarkWorldData(
  record,
  model,
  {
    assetId,
    assetVersion,
    verifiedOnly = false,
    surfaceTolerance = null,
  } = {}
) {
  if (
    !isNonEmptyString(assetId) ||
    !isNonEmptyString(assetVersion) ||
    !canRenderLandmark(record, { verifiedOnly })
  ) {
    return null
  }

  const mesh = findLandmarkMesh(
    model,
    record.geometry.meshId
  )

  if (!mesh) return null

  let current = mesh

  while (current) {
    if (!current.visible) return null
    current = current.parent
  }

  const validation = validateLandmarkAgainstMesh(
    record,
    mesh,
    {
      assetId,
      assetVersion,
      surfaceTolerance,
    }
  )

  if (!validation.valid) return null

  const position = localToWorldPosition(
    mesh,
    record.geometry.position
  )

  const normal = record.geometry.normal
    ? localToWorldNormal(mesh, record.geometry.normal)
    : null

  if (!position) return null

  return {
    key: getRecordKey(record),
    landmarkId: record.landmarkId,
    structureId: record.structureId,
    name: record.name,
    meshId: mesh.name,
    position: position.toArray(),
    normal: normal?.toArray() ?? null,

    registrationStatus: record.registration.status,

    verified:
      record.registration.status ===
      LANDMARK_REGISTRATION_STATUS.VERIFIED,

    warnings: validation.warnings,
    record,
  }
}

/* =========================================================
   12. RAYCAST GEOMETRY CAPTURE
========================================================= */

export function captureLandmarkGeometry(
  intersection,
  {
    assetId,
    assetVersion,
    units = null,
  } = {}
) {
  const mesh = intersection?.object
  const point = intersection?.point

  if (
    !mesh?.isMesh ||
    !point?.isVector3 ||
    !isNonEmptyString(mesh.name) ||
    !isNonEmptyString(assetId) ||
    !isNonEmptyString(assetVersion) ||
    !isNonEmptyString(units)
  ) {
    return null
  }

  const localPosition = worldToLocalPosition(mesh, point)

  if (!localPosition) return null

  const face = intersection.face
  const faceIndex = intersection.faceIndex

  const normal = toVector3(face?.normal)

  return {
    assetId,
    assetVersion,
    meshId: mesh.name,

    coordinateSpace:
      LANDMARK_COORDINATE_SPACE.MESH_LOCAL,

    units,
    position: localPosition.toArray(),

    normal: normal && normal.lengthSq() > 0
      ? normal.normalize().toArray()
      : null,

    vertexIndices: face
      ? [face.a, face.b, face.c].filter(
          index => Number.isInteger(index) && index >= 0
        )
      : [],

    faceIndices:
      Number.isInteger(faceIndex) && faceIndex >= 0
        ? [faceIndex]
        : [],

    cameraPosition: null,
    cameraTarget: null,
    regionMeshUrl: null,
  }
}

/* =========================================================
   13. LANDMARK SEARCH
========================================================= */

export function searchLandmarks(
  query,
  {
    system = null,
    structureId = null,
    verifiedOnly = false,
    limit = 100,
  } = {}
) {
  const words = normaliseIdentifier(query)
    .split(/\s+/)
    .filter(Boolean)

  const safeLimit =
    Number.isInteger(limit) && limit >= 0
      ? limit
      : 100

  return getAllLandmarkRegistrations()
    .filter(record => {
      if (system && record.system !== system) {
        return false
      }

      if (
        structureId &&
        record.structureId !==
          normaliseIdentifier(structureId)
      ) {
        return false
      }

      if (
        verifiedOnly &&
        record.registration.status !==
          LANDMARK_REGISTRATION_STATUS.VERIFIED
      ) {
        return false
      }

      const searchableText = [
        record.landmarkId,
        record.structureId,
        record.academicId,
        record.name,
        record.region,
        record.side,
        record.system,
        record.geometry.meshId,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      return words.every(word =>
        searchableText.includes(word)
      )
    })
    .slice(0, safeLimit)
}

/* =========================================================
   14. REGISTRY STATISTICS
========================================================= */

export function getLandmarkRegistryStatistics() {
  const records = getAllLandmarkRegistrations()

  const byStatus = Object.fromEntries(
    Object.values(LANDMARK_REGISTRATION_STATUS)
      .map(status => [status, 0])
  )

  const bySystem = Object.fromEntries(
    LANDMARK_SYSTEMS.map(system => [system, 0])
  )

  const structures = new Set()
  const meshes = new Set()

  records.forEach(record => {
    byStatus[record.registration.status] += 1
    bySystem[record.system] += 1

    structures.add(JSON.stringify([
      record.system,
      record.structureId,
    ]))

    meshes.add(JSON.stringify([
      record.geometry.assetId,
      record.geometry.assetVersion,
      record.geometry.meshId,
    ]))
  })

  const verified =
    byStatus[LANDMARK_REGISTRATION_STATUS.VERIFIED]

  return {
    registryVersion: LANDMARK_REGISTRY_VERSION,
    totalRegistrations: records.length,
    anatomicalStructures: structures.size,
    registeredMeshes: meshes.size,

    renderableRegistrations: records.filter(
      record => canRenderLandmark(record)
    ).length,

    verifiedRegistrations: verified,

    verificationPercentage: records.length
      ? Math.round(verified / records.length * 100)
      : 0,

    byStatus,
    bySystem,
  }
}

/* =========================================================
   15. COMPLETE REGISTRY VALIDATION
========================================================= */

export function validateLandmarkRegistry() {
  const errors = []
  const warnings = []

  landmarkRegistry.forEach((record, key) => {
    const validation =
      validateLandmarkRegistration(record)

    validation.errors.forEach(error => {
      errors.push(`${key}: ${error}`)
    })

    validation.warnings.forEach(warning => {
      warnings.push(`${key}: ${warning}`)
    })

    if (getRecordKey(record) !== key) {
      errors.push(`${key}: Registry key mismatch.`)
    }
  })

  return {
    ...validationResult(errors, warnings),
    statistics: getLandmarkRegistryStatistics(),
  }
}

/* =========================================================
   END OF SHARED ANATOMICAL LANDMARK REGISTRY
========================================================= */
