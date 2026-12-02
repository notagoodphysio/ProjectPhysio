
/* =========================================================
   NOTAGOODPHYSIO
   ANATOMICAL INTELLIGENCE DATABASE

   Module: Osteology
   Registry Version: 1.0.0

   Responsibilities:
   - Anatomical instance registration
   - Shared academic record management
   - On-demand content loading
   - Geometry integration
   - Record validation
   - Content availability tracking
   - Memory caching
========================================================= */

import {
  getAllBoneMappings,
  getBoneMapping,
  getBoneIdFromMesh,
  getMeshIdsForBone,
  getMeshMetadata,
  getMeshDisplayName,
} from '../skeletalMapping.js'

import {
  REVIEW_STATUS,
  validateBoneRecord,
  getBoneContentCoverage,
  getBoneSection,
  getBoneLandmark,
  getLandmarkAttachments,
  getGeometryInstance,
} from './boneSchema.js'

export const BONE_REGISTRY_VERSION = '1.0.0'

/* =========================================================
   REGISTRY STATUS
========================================================= */

export const RECORD_STATUS = Object.freeze({
  NOT_AVAILABLE: 'not-available',
  REGISTERED: 'registered',
  LOADING: 'loading',
  LOADED: 'loaded',
  ERROR: 'error',
})

/* =========================================================
   INTERNAL REGISTRIES
========================================================= */

const instanceRegistry = new Map()

const academicRegistry = new Map()

const recordLoaders = new Map()

const recordCache = new Map()

const pendingRequests = new Map()

const loadingErrors = new Map()

/* =========================================================
   GENERAL UTILITIES
========================================================= */

function normaliseId(value) {
  return typeof value === 'string'
    ? value.trim().toLowerCase()
    : ''
}

function formatName(value = '') {
  return value
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (character) =>
      character.toUpperCase()
    )
}

function getSideFromId(instanceId) {
  if (instanceId.endsWith('-right')) {
    return 'right'
  }

  if (instanceId.endsWith('-left')) {
    return 'left'
  }

  return null
}

function deriveAcademicId(instanceId) {
  return instanceId.replace(
    /-(right|left)$/,
    ''
  )
}

function deepFreeze(value) {
  if (
    value === null ||
    typeof value !== 'object' ||
    Object.isFrozen(value)
  ) {
    return value
  }

  Object.values(value).forEach(deepFreeze)

  return Object.freeze(value)
}

/* =========================================================
   AUTOMATIC ANATOMICAL REGISTRATION

   The skeletal mapping module remains the source
   of truth for anatomical instance identifiers.
========================================================= */

function initialiseRegistry() {
  const mappings = getAllBoneMappings()

  mappings.forEach((mapping) => {
    const instanceId = mapping.boneId

    const academicId =
      deriveAcademicId(instanceId)

    const side = getSideFromId(instanceId)

    const instance = Object.freeze({
      id: instanceId,

      academicId,

      side,

      region: mapping.region,

      meshIds: Object.freeze([
        ...mapping.meshIds,
      ]),

      source: mapping.source,

      geometryQualityStatus:
        mapping.qualityStatus,

      category: mapping.category,
    })

    instanceRegistry.set(
      instanceId,
      instance
    )

    if (!academicRegistry.has(academicId)) {
      academicRegistry.set(academicId, {
        id: academicId,
        region: mapping.region,
        instanceIds: [],
      })
    }

    academicRegistry
      .get(academicId)
      .instanceIds.push(instanceId)
  })

  academicRegistry.forEach(
    (record, academicId) => {
      academicRegistry.set(
        academicId,
        Object.freeze({
          ...record,

          instanceIds: Object.freeze([
            ...record.instanceIds,
          ]),

          paired:
            record.instanceIds.length === 2,
        })
      )
    }
  )
}

initialiseRegistry()

/* =========================================================
   ANATOMICAL IDENTIFIER LOOKUP
========================================================= */

export function getAcademicId(identifier) {
  const id = normaliseId(identifier)

  if (academicRegistry.has(id)) {
    return id
  }

  const instance = instanceRegistry.get(id)

  return instance?.academicId || null
}

export function getBoneInstance(instanceId) {
  return (
    instanceRegistry.get(
      normaliseId(instanceId)
    ) || null
  )
}

export function getAcademicEntry(identifier) {
  const academicId = getAcademicId(identifier)

  if (!academicId) return null

  return (
    academicRegistry.get(academicId) ||
    null
  )
}

export function getAllBoneInstances() {
  return [...instanceRegistry.values()]
}

export function getAllAcademicEntries() {
  return [...academicRegistry.values()]
}

export function getInstancesForAcademicRecord(
  identifier
) {
  const entry = getAcademicEntry(identifier)

  if (!entry) return []

  return entry.instanceIds
    .map(getBoneInstance)
    .filter(Boolean)
}

export function hasBoneInstance(instanceId) {
  return instanceRegistry.has(
    normaliseId(instanceId)
  )
}

export function hasAcademicEntry(identifier) {
  return Boolean(getAcademicId(identifier))
}

/* =========================================================
   GEOMETRY LOOKUP
========================================================= */

export function getInstanceFromMesh(meshId) {
  const instanceId = getBoneIdFromMesh(meshId)

  if (!instanceId) return null

  return getBoneInstance(instanceId)
}

export function getAcademicEntryFromMesh(
  meshId
) {
  const instance = getInstanceFromMesh(meshId)

  if (!instance) return null

  return getAcademicEntry(
    instance.academicId
  )
}

export function getGeometryDetails(
  instanceId
) {
  const instance = getBoneInstance(
    instanceId
  )

  if (!instance) return null

  const mapping = getBoneMapping(
    instance.id
  )

  return {
    instanceId: instance.id,

    academicId: instance.academicId,

    side: instance.side,

    region: instance.region,

    meshIds: [
      ...getMeshIdsForBone(instance.id),
    ],

    source: mapping?.source || null,

    qualityStatus:
      mapping?.qualityStatus || null,

    meshes: instance.meshIds.map(
      (meshId) => ({
        id: meshId,

        name: getMeshDisplayName(meshId),

        metadata: getMeshMetadata(meshId),
      })
    ),
  }
}

/* =========================================================
   RECORD LOADER REGISTRATION

   Detailed anatomical records are loaded only
   when requested by the workstation.
========================================================= */

export function registerBoneLoader(
  identifier,
  loader
) {
  const academicId = getAcademicId(
    identifier
  )

  if (!academicId) {
    throw new Error(
      `Unknown anatomical record: ${identifier}`
    )
  }

  if (typeof loader !== 'function') {
    throw new TypeError(
      'Bone record loader must be a function.'
    )
  }

  if (recordLoaders.has(academicId)) {
    throw new Error(
      `Loader already registered: ${academicId}`
    )
  }

  recordLoaders.set(
    academicId,
    loader
  )

  return academicId
}

/* =========================================================
   AUTOMATIC RECORD DISCOVERY

   Vite discovers files matching:

   data/bones/** / *.bone.js

   Each file must export a default bone record.

   Example:
   data/bones/lower-limb/femur.bone.js

   The filename must match its academic ID.
========================================================= */

const discoveredRecordFiles =
  typeof import.meta.env !== 'undefined'
    ? import.meta.glob(
        './bones/**/*.bone.js'
      )
    : {}

export function registerDiscoveredRecords(
  files = discoveredRecordFiles
) {
  const registered = []
  const errors = []

  Object.entries(files).forEach(
    ([filePath, loader]) => {
      const fileName = filePath
        .split('/')
        .pop()

      const academicId = fileName.replace(
        /\.bone\.js$/,
        ''
      )

      try {
        if (
          recordLoaders.get(academicId) ===
          loader
        ) {
          return
        }

        registerBoneLoader(
          academicId,
          loader
        )

        registered.push(academicId)
      } catch (error) {
        errors.push({
          filePath,
          academicId,
          message: error.message,
        })
      }
    }
  )

  return {
    registered,
    errors,
  }
}

const discoveryResult =
  registerDiscoveredRecords()

/* =========================================================
   RECORD AVAILABILITY
========================================================= */

export function hasBoneContent(identifier) {
  const academicId = getAcademicId(
    identifier
  )

  if (!academicId) return false

  return (
    recordLoaders.has(academicId) ||
    recordCache.has(academicId)
  )
}

export function getRecordStatus(identifier) {
  const academicId = getAcademicId(
    identifier
  )

  if (!academicId) {
    return RECORD_STATUS.NOT_AVAILABLE
  }

  if (recordCache.has(academicId)) {
    return RECORD_STATUS.LOADED
  }

  if (pendingRequests.has(academicId)) {
    return RECORD_STATUS.LOADING
  }

  if (loadingErrors.has(academicId)) {
    return RECORD_STATUS.ERROR
  }

  if (recordLoaders.has(academicId)) {
    return RECORD_STATUS.REGISTERED
  }

  return RECORD_STATUS.NOT_AVAILABLE
}

export function getRecordError(identifier) {
  const academicId = getAcademicId(
    identifier
  )

  return (
    loadingErrors.get(academicId) ||
    null
  )
}

/* =========================================================
   REGISTRY-SPECIFIC RECORD VALIDATION
========================================================= */

export function validateRegistryRecord(
  record,
  expectedIdentifier
) {
  const result = validateBoneRecord(record)

  const errors = [...result.errors]
  const warnings = [...result.warnings]

  const academicId = getAcademicId(
    expectedIdentifier ||
      record?.identity?.id
  )

  const entry = academicRegistry.get(
    academicId
  )

  if (!entry) {
    errors.push(
      'Record does not belong to a registered anatomical entry.'
    )
  } else {
    if (
      record?.identity?.id !== academicId
    ) {
      errors.push(
        `Academic record ID must be ${academicId}.`
      )
    }

    const expectedInstances = new Set(
      entry.instanceIds
    )

    const actualInstances = new Set(
      Array.isArray(
        record?.identity?.instanceIds
      )
        ? record.identity.instanceIds
        : []
    )

    expectedInstances.forEach(
      (instanceId) => {
        if (
          !actualInstances.has(instanceId)
        ) {
          errors.push(
            `Missing anatomical instance: ${instanceId}`
          )
        }
      }
    )

    actualInstances.forEach(
      (instanceId) => {
        if (
          !expectedInstances.has(instanceId)
        ) {
          errors.push(
            `Unexpected anatomical instance: ${instanceId}`
          )
        }
      }
    )

    if (
      record?.identity?.paired !==
      entry.paired
    ) {
      errors.push(
        'Paired bone classification does not match the registry.'
      )
    }

    entry.instanceIds.forEach(
      (instanceId) => {
        const geometry =
          getGeometryInstance(
            record,
            instanceId
          )

        if (!geometry) {
          warnings.push(
            `Geometry instance not supplied: ${instanceId}`
          )

          return
        }

        const expectedMeshIds =
          getMeshIdsForBone(instanceId)

        const actualMeshIds =
          Array.isArray(geometry.meshIds)
            ? geometry.meshIds
            : []

        const expectedSet = new Set(
          expectedMeshIds
        )

        const actualSet = new Set(
          actualMeshIds
        )

        expectedSet.forEach((meshId) => {
          if (!actualSet.has(meshId)) {
            errors.push(
              `${instanceId}: missing mesh ${meshId}`
            )
          }
        })

        actualSet.forEach((meshId) => {
          if (!expectedSet.has(meshId)) {
            errors.push(
              `${instanceId}: unexpected mesh ${meshId}`
            )
          }
        })

        if (
          actualSet.size !==
          actualMeshIds.length
        ) {
          errors.push(
            `${instanceId}: duplicate mesh identifiers.`
          )
        }

        const expectedSide =
          getSideFromId(instanceId)

        if (
          expectedSide &&
          geometry.side !== expectedSide
        ) {
          errors.push(
            `${instanceId}: geometry side mismatch.`
          )
        }
      }
    )
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  }
}

/* =========================================================
   ASYNCHRONOUS RECORD LOADING

   Multiple requests for the same academic record
   share a single pending loading operation.
========================================================= */

export async function loadBoneRecord(
  identifier
) {
  const academicId = getAcademicId(
    identifier
  )

  if (!academicId) return null

  if (recordCache.has(academicId)) {
    return recordCache.get(academicId)
  }

  if (pendingRequests.has(academicId)) {
    return pendingRequests.get(academicId)
  }

  const loader = recordLoaders.get(
    academicId
  )

  if (!loader) return null

  loadingErrors.delete(academicId)

  const request = Promise.resolve()
    .then(() => loader())
    .then((module) => {
      const record =
        module?.default ?? module

      const validation =
        validateRegistryRecord(
          record,
          academicId
        )

      if (!validation.valid) {
        throw new Error(
          `Invalid anatomical record ${academicId}: ${validation.errors.join('; ')}`
        )
      }

      const immutableRecord =
        deepFreeze(record)

      recordCache.set(
        academicId,
        immutableRecord
      )

      if (
        validation.warnings.length > 0
      ) {
        console.warn(
          `[NOTAGOODPHYSIO] ${academicId}:`,
          validation.warnings
        )
      }

      return immutableRecord
    })
    .catch((error) => {
      loadingErrors.set(
        academicId,
        error
      )

      console.error(
        `[NOTAGOODPHYSIO] Unable to load ${academicId}:`,
        error
      )

      throw error
    })
    .finally(() => {
      pendingRequests.delete(
        academicId
      )
    })

  pendingRequests.set(
    academicId,
    request
  )

  return request
}

/* =========================================================
   ANATOMICAL WORKSTATION CONTEXT

   Returns academic information together with
   the selected anatomical instance.
========================================================= */

export async function loadBoneContext(
  instanceId
) {
  const instance = getBoneInstance(
    instanceId
  )

  if (!instance) return null

  const academicEntry =
    getAcademicEntry(instanceId)

  const record = await loadBoneRecord(
    instanceId
  )

  return {
    instance,

    academicEntry,

    record,

    geometry: getGeometryDetails(
      instanceId
    ),

    geometryInstance: record
      ? getGeometryInstance(
          record,
          instanceId
        )
      : null,

    contentAvailable: Boolean(record),

    coverage: record
      ? getBoneContentCoverage(record)
      : null,

    reviewStatus:
      record?.metadata?.reviewStatus ||
      REVIEW_STATUS.DRAFT,
  }
}

export async function loadBoneContextFromMesh(
  meshId
) {
  const instance = getInstanceFromMesh(
    meshId
  )

  if (!instance) return null

  return loadBoneContext(instance.id)
}

/* =========================================================
   SECTION AND LANDMARK ACCESS
========================================================= */

export async function loadBoneSection(
  identifier,
  sectionId
) {
  const record = await loadBoneRecord(
    identifier
  )

  if (!record) return null

  return getBoneSection(
    record,
    sectionId
  )
}

export async function loadBoneLandmark(
  identifier,
  landmarkId
) {
  const record = await loadBoneRecord(
    identifier
  )

  if (!record) return null

  return getBoneLandmark(
    record,
    landmarkId
  )
}

export async function loadLandmarkAttachments(
  identifier,
  landmarkId
) {
  const record = await loadBoneRecord(
    identifier
  )

  if (!record) return []

  return getLandmarkAttachments(
    record,
    landmarkId
  )
}

/* =========================================================
   CACHE MANAGEMENT
========================================================= */

export function getCachedBoneRecord(
  identifier
) {
  const academicId = getAcademicId(
    identifier
  )

  return (
    recordCache.get(academicId) ||
    null
  )
}

export function clearBoneCache(
  identifier
) {
  const academicId = getAcademicId(
    identifier
  )

  if (!academicId) return false

  if (pendingRequests.has(academicId)) {
    return false
  }

  loadingErrors.delete(academicId)

  return recordCache.delete(
    academicId
  )
}

export function clearAllBoneCaches() {
  if (pendingRequests.size > 0) {
    return false
  }

  recordCache.clear()

  loadingErrors.clear()

  return true
}

export function getCacheStatistics() {
  return {
    cachedRecords: recordCache.size,

    pendingRequests: pendingRequests.size,

    loadingErrors: loadingErrors.size,

    cachedRecordIds: [
      ...recordCache.keys(),
    ],
  }
}

/* =========================================================
   REGIONAL LOOKUP
========================================================= */

export function getRegisteredRegions() {
  return [
    ...new Set(
      getAllBoneInstances().map(
        (instance) => instance.region
      )
    ),
  ].sort()
}

export function getInstancesByRegion(
  region
) {
  const target = normaliseId(region)

  return getAllBoneInstances().filter(
    (instance) =>
      normaliseId(instance.region) ===
      target
  )
}

export function getAcademicEntriesByRegion(
  region
) {
  const target = normaliseId(region)

  return getAllAcademicEntries().filter(
    (entry) =>
      normaliseId(entry.region) ===
      target
  )
}

/* =========================================================
   ANATOMICAL SEARCH
========================================================= */

export function searchBoneRegistry(
  query,
  options = {}
) {
  const {
    region = null,
    side = null,
    contentOnly = false,
    limit = 206,
  } = options

  const words = normaliseId(query)
    .split(/\s+/)
    .filter(Boolean)

  const safeLimit =
    Number.isInteger(limit) && limit >= 0
      ? limit
      : 206

  return getAllBoneInstances()
    .filter((instance) => {
      if (
        region &&
        normaliseId(instance.region) !==
          normaliseId(region)
      ) {
        return false
      }

      if (
        side &&
        instance.side !== normaliseId(side)
      ) {
        return false
      }

      if (
        contentOnly &&
        !hasBoneContent(instance.id)
      ) {
        return false
      }

      const searchableText = [
        instance.id,

        instance.academicId,

        formatName(instance.academicId),

        instance.region,

        instance.side,

        ...instance.meshIds,

        ...instance.meshIds.map(
          getMeshDisplayName
        ),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      return words.every((word) =>
        searchableText.includes(word)
      )
    })
    .slice(0, safeLimit)
    .map((instance) => ({
      ...instance,

      name: instance.side
        ? `${formatName(instance.side)} ${formatName(instance.academicId)}`
        : formatName(instance.academicId),

      contentAvailable:
        hasBoneContent(instance.id),

      recordStatus:
        getRecordStatus(instance.id),
    }))
}

/* =========================================================
   REGISTRY STATISTICS
========================================================= */

export function getBoneRegistryStatistics() {
  const entries = getAllAcademicEntries()

  const pairedEntries = entries.filter(
    (entry) => entry.paired
  )

  const unpairedEntries = entries.filter(
    (entry) => !entry.paired
  )

  const availableEntries = entries.filter(
    (entry) => hasBoneContent(entry.id)
  )

  const availableInstances =
    getAllBoneInstances().filter(
      (instance) =>
        hasBoneContent(instance.id)
    )

  const verifiedRecords = [
    ...recordCache.values(),
  ].filter(
    (record) =>
      record.metadata?.reviewStatus ===
      REVIEW_STATUS.VERIFIED
  )

  return {
    registryVersion: BONE_REGISTRY_VERSION,

    anatomicalInstances:
      instanceRegistry.size,

    academicEntries:
      academicRegistry.size,

    pairedAcademicEntries:
      pairedEntries.length,

    unpairedAcademicEntries:
      unpairedEntries.length,

    registeredLoaders:
      recordLoaders.size,

    availableAcademicRecords:
      availableEntries.length,

    availableAnatomicalInstances:
      availableInstances.length,

    cachedRecords:
      recordCache.size,

    verifiedCachedRecords:
      verifiedRecords.length,

    pendingRequests:
      pendingRequests.size,

    loadingErrors:
      loadingErrors.size,

    discoveryErrors:
      discoveryResult.errors.length,

    regions:
      getRegisteredRegions().length,

    academicContentCoverage:
      entries.length > 0
        ? Math.round(
            (availableEntries.length /
              entries.length) *
              100
          )
        : 0,

    anatomicalInstanceCoverage:
      instanceRegistry.size > 0
        ? Math.round(
            (availableInstances.length /
              instanceRegistry.size) *
              100
          )
        : 0,
  }
}

/* =========================================================
   REGISTRY VALIDATION
========================================================= */

export function validateBoneRegistry() {
  const errors = []
  const warnings = []

  const mappings = getAllBoneMappings()

  if (
    instanceRegistry.size !== mappings.length
  ) {
    errors.push(
      'Anatomical instance count does not match skeletal mapping.'
    )
  }

  if (instanceRegistry.size !== 206) {
    errors.push(
      `Expected 206 standard bone instances; received ${instanceRegistry.size}.`
    )
  }

  mappings.forEach((mapping) => {
    const instance = getBoneInstance(
      mapping.boneId
    )

    if (!instance) {
      errors.push(
        `Missing anatomical instance: ${mapping.boneId}`
      )

      return
    }

    if (
      !academicRegistry.has(
        instance.academicId
      )
    ) {
      errors.push(
        `Missing academic entry: ${instance.academicId}`
      )
    }

    mapping.meshIds.forEach(
      (meshId) => {
        const reverseInstance =
          getInstanceFromMesh(meshId)

        if (
          reverseInstance?.id !==
          mapping.boneId
        ) {
          errors.push(
            `Reverse geometry mapping failed: ${meshId}`
          )
        }
      }
    )
  })

  academicRegistry.forEach((entry) => {
    if (
      entry.instanceIds.length < 1 ||
      entry.instanceIds.length > 2
    ) {
      errors.push(
        `Invalid instance count: ${entry.id}`
      )
    }

    if (entry.paired) {
      const sides = entry.instanceIds.map(
        getSideFromId
      )

      if (
        !sides.includes('right') ||
        !sides.includes('left')
      ) {
        errors.push(
          `Invalid paired record: ${entry.id}`
        )
      }
    } else if (
      getSideFromId(entry.instanceIds[0])
    ) {
      errors.push(
        `Missing paired counterpart: ${entry.id}`
      )
    }

    entry.instanceIds.forEach(
      (instanceId) => {
        const instance =
          getBoneInstance(instanceId)

        if (
          instance?.academicId !== entry.id
        ) {
          errors.push(
            `Academic association mismatch: ${instanceId}`
          )
        }
      }
    )
  })

  discoveryResult.errors.forEach(
    (error) => {
      errors.push(
        `${error.filePath}: ${error.message}`
      )
    }
  )

  if (recordLoaders.size === 0) {
    warnings.push(
      'No detailed anatomical content files registered yet.'
    )
  }

  return {
    valid: errors.length === 0,

    statistics:
      getBoneRegistryStatistics(),

    errors,

    warnings,
  }
}

/* =========================================================
   DEVELOPMENT DIAGNOSTICS
========================================================= */

if (import.meta.env?.DEV) {
  const validation = validateBoneRegistry()

  if (!validation.valid) {
    console.error(
      '[NOTAGOODPHYSIO] Bone registry validation failed:',
      validation.errors
    )
  } else {
    console.info(
      '[NOTAGOODPHYSIO] Bone registry initialised:',
      validation.statistics
    )
  }
}

/* =========================================================
   END OF CENTRAL BONE REGISTRY
========================================================= */
