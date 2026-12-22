
import {
  readLandmarkStorageSnapshot,
} from './landmarkStorage.js'

/* =========================================================
   NOTAGOODPHYSIO — LANDMARK EXPORT ENGINE

   Shared anatomical data export infrastructure.

   Supports:
   - Complete workspace backups
   - Registration review exports
   - Verified publication candidates
   - Browser-based JSON downloads
   - Anatomical system filtering
========================================================= */

export const LANDMARK_EXPORT_VERSION = '1.0.0'

export const LANDMARK_EXPORT_SCHEMA_VERSION = 1

export const LANDMARK_EXPORT_TYPES = Object.freeze({
  WORKSPACE: 'workspace',
  REGISTRATIONS: 'registrations',
  PUBLICATION: 'publication',
})

export const LANDMARK_EXPORT_SYSTEMS = Object.freeze([
  'osteology',
  'myology',
  'neurology',
  'arthrology',
  'angiology',
  'splanchnology',
])

const PLATFORM_NAME = 'NOTAGOODPHYSIO'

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
  return (
    error?.message ||
    'An unexpected landmark export error occurred.'
  )
}

function isNonEmptyString(value) {
  return (
    typeof value === 'string' &&
    value.trim().length > 0
  )
}

function isValidTimestamp(value) {
  return (
    isNonEmptyString(value) &&
    Number.isFinite(Date.parse(value))
  )
}

function validateSystem(system) {
  return (
    system === null ||
    LANDMARK_EXPORT_SYSTEMS.includes(system)
  )
}

function filterEntries(entries, system) {
  if (!system) {
    return entries
  }

  return entries.filter(
    entry => entry?.value?.system === system
  )
}

function createTimestamp() {
  return new Date().toISOString()
}

function createFilename(type, system, timestamp) {
  const safeTimestamp = timestamp.replace(
    /[:.]/g,
    '-'
  )

  return [
    'notagoodphysio',
    'landmarks',
    system || 'all-systems',
    type,
    safeTimestamp,
  ].join('-') + '.json'
}

/* =========================================================
   EXPORT STATISTICS
========================================================= */

function createExportStatistics(
  drafts,
  registrations
) {
  const systems = {}

  const registrationStatuses = {}

  for (const entry of drafts) {
    const system =
      entry?.value?.system || 'unknown'

    if (!Object.hasOwn(systems, system)) {
      Object.defineProperty(systems, system, {
        value: {
          drafts: 0,
          registrations: 0,
          verified: 0,
        },
        enumerable: true,
        writable: true,
      })
    }

    systems[system].drafts += 1
  }

  for (const entry of registrations) {
    const record = entry?.value

    const system =
      record?.system || 'unknown'

    const status =
      record?.registration?.status ||
      'unknown'

    if (!Object.hasOwn(systems, system)) {
      Object.defineProperty(systems, system, {
        value: {
          drafts: 0,
          registrations: 0,
          verified: 0,
        },
        enumerable: true,
        writable: true,
      })
    }

    systems[system].registrations += 1

    if (!Object.hasOwn(
      registrationStatuses,
      status
    )) {
      Object.defineProperty(
        registrationStatuses,
        status,
        {
          value: 0,
          enumerable: true,
          writable: true,
        }
      )
    }

    registrationStatuses[status] += 1

    if (status === 'verified') {
      systems[system].verified += 1
    }
  }

  return {
    draftCount: drafts.length,

    registrationCount:
      registrations.length,

    verifiedCount:
      registrationStatuses.verified || 0,

    registrationStatuses,

    systems,
  }
}

/* =========================================================
   PUBLICATION ELIGIBILITY

   This is a preliminary metadata eligibility check.
   It does not independently establish anatomical accuracy.
========================================================= */

export function isPublicationEligible(record) {
  if (!record || typeof record !== 'object') {
    return false
  }

  const registration = record.registration
  const geometry = record.geometry

  if (
    registration?.status !== 'verified'
  ) {
    return false
  }

  if (
    !isNonEmptyString(
      registration.reviewedBy
    ) ||
    !isValidTimestamp(
      registration.reviewedAt
    )
  ) {
    return false
  }

  if (
    !LANDMARK_EXPORT_SYSTEMS.includes(
      record.system
    ) ||
    !isNonEmptyString(record.structureId) ||
    !isNonEmptyString(record.landmarkId) ||
    !isNonEmptyString(record.academicId)
  ) {
    return false
  }

  if (
    !isNonEmptyString(geometry?.assetId) ||
    !isNonEmptyString(
      geometry?.assetVersion
    ) ||
    !isNonEmptyString(geometry?.meshId) ||
    !isNonEmptyString(geometry?.units)
  ) {
    return false
  }

  if (
    geometry.coordinateSpace !==
      'mesh-local'
  ) {
    return false
  }

  if (
    !Array.isArray(geometry.position) ||
    geometry.position.length !== 3 ||
    !geometry.position.every(
      Number.isFinite
    )
  ) {
    return false
  }

  if (
    !Array.isArray(record.references) ||
    record.references.length === 0
  ) {
    return false
  }

  return true
}

/* =========================================================
   CREATE EXPORT

   Reads a consistent IndexedDB snapshot.
   Does not modify or delete stored records.
========================================================= */

export async function createLandmarkExport({
  type = LANDMARK_EXPORT_TYPES.WORKSPACE,
  system = null,
} = {}) {
  try {
    if (
      !Object.values(
        LANDMARK_EXPORT_TYPES
      ).includes(type)
    ) {
      return failure(
        'Unsupported landmark export type.'
      )
    }

    if (!validateSystem(system)) {
      return failure(
        'Unsupported anatomical system.'
      )
    }

    if (
      type === LANDMARK_EXPORT_TYPES.WORKSPACE &&
      system !== null
    ) {
      return failure(
        'Complete workspace backups must include all anatomical systems.'
      )
    }

    const snapshot =
      await readLandmarkStorageSnapshot()

    const exportedAt = createTimestamp()

    const sourceDrafts = filterEntries(
      snapshot.drafts,
      system
    )

    const sourceRegistrations = filterEntries(
      snapshot.registrations,
      system
    )

    let drafts = []
    let registrations = []
    let metadata = []
    let excludedRegistrationCount = 0

    switch (type) {
      case LANDMARK_EXPORT_TYPES.WORKSPACE:
        drafts = sourceDrafts
        registrations = sourceRegistrations
        metadata = snapshot.metadata
        break

      case LANDMARK_EXPORT_TYPES.REGISTRATIONS:
        registrations = sourceRegistrations
        break

      case LANDMARK_EXPORT_TYPES.PUBLICATION:
        registrations =
          sourceRegistrations.filter(
            entry =>
              isPublicationEligible(
                entry.value
              )
          )

        excludedRegistrationCount =
          sourceRegistrations.length -
          registrations.length

        break
    }

    const statistics =
      createExportStatistics(
        drafts,
        registrations
      )

    const payload = {
      platform: PLATFORM_NAME,

      schemaVersion:
        LANDMARK_EXPORT_SCHEMA_VERSION,

      exportVersion:
        LANDMARK_EXPORT_VERSION,

      storageSchemaVersion:
        snapshot.schemaVersion,

      exportType: type,

      exportedAt,

      anatomicalSystem:
        system || 'all',

      publicationCandidate:
        type === LANDMARK_EXPORT_TYPES.PUBLICATION,

      publicationApproved: false,

      statistics: {
        ...statistics,
        excludedRegistrationCount,
      },

      data: {
        drafts: structuredClone(drafts),

        registrations:
          structuredClone(registrations),

        metadata: structuredClone(metadata),
      },
    }

    const filename = createFilename(
      type,
      system,
      exportedAt
    )

    return {
      success: true,
      filename,
      payload,
      statistics: payload.statistics,
      errors: [],
    }
  } catch (error) {
    return failure(errorMessage(error))
  }
}

/* =========================================================
   SERIALIZE EXPORT
========================================================= */

export function serializeLandmarkExport(
  payload
) {
  if (
    !payload ||
    typeof payload !== 'object' ||
    payload.platform !== PLATFORM_NAME ||
    payload.schemaVersion !==
      LANDMARK_EXPORT_SCHEMA_VERSION
  ) {
    throw new Error(
      'Invalid landmark export payload.'
    )
  }

  return JSON.stringify(payload, null, 2)
}

/* =========================================================
   DOWNLOAD EXPORT

   Browser-only JSON download.
   No network requests or external services.
========================================================= */

export async function downloadLandmarkExport(
  options = {}
) {
  let objectUrl = null
  let anchor = null

  try {
    if (
      typeof document === 'undefined' ||
      typeof URL === 'undefined' ||
      typeof URL.createObjectURL !== 'function'
    ) {
      return failure(
        'Landmark downloads require a supported browser.'
      )
    }

    const result =
      await createLandmarkExport(options)

    if (!result.success) {
      return result
    }

    const json =
      serializeLandmarkExport(
        result.payload
      )

    const blob = new Blob(
      [json],
      {
        type: 'application/json;charset=utf-8',
      }
    )

    objectUrl =
      URL.createObjectURL(blob)

    anchor =
      document.createElement('a')

    anchor.href = objectUrl
    anchor.download = result.filename
    anchor.style.display = 'none'

    document.body.appendChild(anchor)

    anchor.click()

    return {
      ...result,

      byteSize: blob.size,

      downloadRequested: true,
    }
  } catch (error) {
    return failure(errorMessage(error))
  } finally {
    if (anchor) {
      anchor.remove()
    }

    if (objectUrl) {
      const urlToRevoke = objectUrl

      setTimeout(() => {
        URL.revokeObjectURL(urlToRevoke)
      }, 1000)
    }
  }
}

/* =========================================================
   CONVENIENCE EXPORT METHODS
========================================================= */

export function downloadLandmarkWorkspaceBackup() {
  return downloadLandmarkExport({
    type: LANDMARK_EXPORT_TYPES.WORKSPACE,
  })
}

export function downloadLandmarkRegistrations(
  system = null
) {
  return downloadLandmarkExport({
    type: LANDMARK_EXPORT_TYPES.REGISTRATIONS,
    system,
  })
}

export function downloadLandmarkPublication(
  system = null
) {
  return downloadLandmarkExport({
    type: LANDMARK_EXPORT_TYPES.PUBLICATION,
    system,
  })
}
