
/* =========================================================
   NOTAGOODPHYSIO
   ANATOMICAL INTELLIGENCE DATABASE

   Module: Osteology
   Schema Version: 1.0.0

   Purpose:
   Standardised anatomical records for skeletal structures,
   academic content, interactive geometry, clinical anatomy
   and cross-system relationships.
========================================================= */

export const BONE_SCHEMA_VERSION = '1.0.0'

/* =========================================================
   CLASSIFICATION CONSTANTS
========================================================= */

export const BONE_TYPES = Object.freeze({
  LONG: 'long',
  SHORT: 'short',
  FLAT: 'flat',
  IRREGULAR: 'irregular',
  SESAMOID: 'sesamoid',
  SUTURAL: 'sutural',
})

export const SKELETAL_DIVISIONS = Object.freeze({
  AXIAL: 'axial',
  APPENDICULAR: 'appendicular',
})

export const LATERALITY = Object.freeze({
  RIGHT: 'right',
  LEFT: 'left',
  BILATERAL: 'bilateral',
  MIDLINE: 'midline',
})

export const REVIEW_STATUS = Object.freeze({
  DRAFT: 'draft',
  PENDING: 'pending-review',
  IN_REVIEW: 'in-review',
  VERIFIED: 'verified',
  REVISION_REQUIRED: 'revision-required',
})

export const LANDMARK_TYPES = Object.freeze({
  PROCESS: 'process',
  TUBERCLE: 'tubercle',
  TUBEROSITY: 'tuberosity',
  TROCHANTER: 'trochanter',
  CREST: 'crest',
  LINE: 'line',
  SPINE: 'spine',
  CONDYLE: 'condyle',
  EPICONDYLE: 'epicondyle',
  FACET: 'facet',
  FOSSA: 'fossa',
  GROOVE: 'groove',
  NOTCH: 'notch',
  FORAMEN: 'foramen',
  CANAL: 'canal',
  HEAD: 'head',
  NECK: 'neck',
  BORDER: 'border',
  SURFACE: 'surface',
  OTHER: 'other',
})

export const ATTACHMENT_TYPES = Object.freeze({
  MUSCLE_ORIGIN: 'muscle-origin',
  MUSCLE_INSERTION: 'muscle-insertion',
  LIGAMENT: 'ligament',
  TENDON: 'tendon',
  CAPSULE: 'capsule',
  FASCIA: 'fascia',
})

export const IMAGING_MODALITIES = Object.freeze({
  XRAY: 'x-ray',
  CT: 'ct',
  MRI: 'mri',
  ULTRASOUND: 'ultrasound',
  OTHER: 'other',
})

export const RELATIONSHIP_TYPES = Object.freeze({
  ARTICULATES_WITH: 'articulates-with',
  ATTACHES_TO: 'attaches-to',
  ADJACENT_TO: 'adjacent-to',
  SUPPLIED_BY: 'supplied-by',
  INNERVATED_BY: 'innervated-by',
  PASSES_THROUGH: 'passes-through',
  PROTECTS: 'protects',
  SUPPORTS: 'supports',
})

/* =========================================================
   INFORMATION PANEL CATEGORIES
========================================================= */

export const BONE_INFORMATION_SECTIONS = Object.freeze([
  { id: 'generalAnatomy', label: 'General anatomy' },
  { id: 'sideDetermination', label: 'Side determination' },
  { id: 'orientation', label: 'Anatomical orientation' },
  { id: 'landmarks', label: 'Landmarks' },
  { id: 'surfacesAndBorders', label: 'Surfaces and borders' },
  { id: 'muscularAttachments', label: 'Muscular attachments' },
  { id: 'ligamentousAttachments', label: 'Ligamentous attachments' },
  { id: 'capsularAttachments', label: 'Capsular attachments' },
  { id: 'articulations', label: 'Articulations' },
  { id: 'bloodSupply', label: 'Blood supply' },
  { id: 'neurovascularRelationships', label: 'Neurovascular relationships' },
  { id: 'internalArchitecture', label: 'Internal architecture' },
  { id: 'ossification', label: 'Ossification and development' },
  { id: 'morphometry', label: 'Morphometry' },
  { id: 'variations', label: 'Anatomical variations' },
  { id: 'biomechanics', label: 'Biomechanics' },
  { id: 'clinicalAnatomy', label: 'Clinical anatomy' },
  { id: 'radiologicalAnatomy', label: 'Radiological anatomy' },
  { id: 'physiotherapy', label: 'Physiotherapy relevance' },
  { id: 'learning', label: 'Learning and assessment' },
  { id: 'references', label: 'References' },
])

/* =========================================================
   GENERAL UTILITIES
========================================================= */

function isNonEmptyString(value) {
  return (
    typeof value === 'string' &&
    value.trim().length > 0
  )
}

function isObject(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value)
  )
}

function isVector3(value) {
  return (
    Array.isArray(value) &&
    value.length === 3 &&
    value.every(Number.isFinite)
  )
}

function isValidEnum(value, enumObject) {
  return Object.values(enumObject).includes(value)
}

function mergeDefaults(defaults, supplied = {}) {
  if (!isObject(supplied)) {
    return defaults
  }

  const result = { ...defaults }

  Object.entries(supplied).forEach(([key, value]) => {
    if (
      isObject(value) &&
      isObject(defaults[key])
    ) {
      result[key] = mergeDefaults(
        defaults[key],
        value
      )
    } else {
      result[key] = value
    }
  })

  return result
}

function findDuplicateIds(records) {
  const seen = new Set()
  const duplicates = new Set()

  records.forEach((record) => {
    if (!record?.id) return

    if (seen.has(record.id)) {
      duplicates.add(record.id)
    }

    seen.add(record.id)
  })

  return [...duplicates]
}

/* =========================================================
   ACADEMIC REFERENCE FACTORY
========================================================= */

export function createReference(data = {}) {
  return mergeDefaults(
    {
      id: '',
      type: 'textbook',
      title: '',
      authors: [],
      edition: '',
      year: null,
      publisher: '',
      chapter: '',
      pages: '',
      doi: '',
      isbn: '',
      url: '',
      accessedAt: null,
      notes: '',
    },
    data
  )
}

/* =========================================================
   GEOMETRY ANNOTATION FACTORY

   Coordinates must be registered against a specific
   geometry asset and coordinate system.

   Unverified coordinates must remain null.
========================================================= */

export function createGeometryAnnotation(data = {}) {
  return mergeDefaults(
    {
      assetId: '',
      assetVersion: '',
      meshId: '',
      coordinateSpace: 'mesh-local',
      units: null,

      position: null,
      normal: null,

      vertexIndices: [],
      faceIndices: [],

      regionMeshUrl: null,

      cameraPosition: null,
      cameraTarget: null,

      registrationStatus: REVIEW_STATUS.PENDING,

      referenceIds: [],
      notes: '',
    },
    data
  )
}

/* =========================================================
   ANATOMICAL LANDMARK FACTORY
========================================================= */

export function createLandmark(data = {}) {
  const landmark = mergeDefaults(
    {
      id: '',
      name: '',
      latinName: '',
      synonyms: [],

      type: LANDMARK_TYPES.OTHER,

      region: '',
      description: '',
      anatomicalLocation: '',
      identification: '',
      function: '',

      clinicalSignificance: '',
      palpation: '',

      relatedStructureIds: [],
      attachmentIds: [],

      geometry: createGeometryAnnotation(),

      referenceIds: [],
      reviewStatus: REVIEW_STATUS.DRAFT,
    },
    data
  )

  return landmark
}

/* =========================================================
   ANATOMICAL SURFACE FACTORY
========================================================= */

export function createSurface(data = {}) {
  return mergeDefaults(
    {
      id: '',
      name: '',
      type: 'surface',

      description: '',
      anatomicalLocation: '',

      isArticular: false,

      landmarkIds: [],
      attachmentIds: [],
      relatedStructureIds: [],

      geometry: createGeometryAnnotation(),

      referenceIds: [],
      reviewStatus: REVIEW_STATUS.DRAFT,
    },
    data
  )
}

/* =========================================================
   ATTACHMENT FACTORY
========================================================= */

export function createAttachment(data = {}) {
  return mergeDefaults(
    {
      id: '',
      name: '',

      type: null,

      relatedStructureId: '',
      relatedStructureName: '',

      boneRegion: '',
      landmarkIds: [],
      surfaceIds: [],

      attachmentDescription: '',
      functionalSignificance: '',
      clinicalSignificance: '',

      geometry: createGeometryAnnotation(),

      referenceIds: [],
      reviewStatus: REVIEW_STATUS.DRAFT,
    },
    data
  )
}

/* =========================================================
   ARTICULATION FACTORY
========================================================= */

export function createArticulation(data = {}) {
  return mergeDefaults(
    {
      id: '',
      jointId: '',
      jointName: '',

      articulatingBoneIds: [],
      articularSurfaceIds: [],

      jointClassification: '',
      jointType: '',

      description: '',
      movements: [],

      supportingStructureIds: [],

      biomechanics: '',
      clinicalSignificance: '',

      referenceIds: [],
      reviewStatus: REVIEW_STATUS.DRAFT,
    },
    data
  )
}

/* =========================================================
   CROSS-SYSTEM RELATIONSHIP FACTORY
========================================================= */

export function createRelationship(data = {}) {
  return mergeDefaults(
    {
      id: '',
      type: null,

      sourceStructureId: '',
      targetStructureId: '',
      targetStructureName: '',
      targetSystem: '',

      description: '',
      landmarkIds: [],

      referenceIds: [],
      reviewStatus: REVIEW_STATUS.DRAFT,
    },
    data
  )
}

/* =========================================================
   CLINICAL CONDITION FACTORY
========================================================= */

export function createClinicalCondition(data = {}) {
  return mergeDefaults(
    {
      id: '',
      name: '',
      category: '',

      description: '',
      affectedRegions: [],
      affectedLandmarkIds: [],

      mechanism: '',
      riskFactors: [],
      commonPresentation: [],

      complications: [],
      imagingFindings: [],

      physiotherapyRelevance: '',
      assessmentConsiderations: [],
      precautions: [],
      referralConsiderations: [],

      geometryAssetIds: [],

      referenceIds: [],
      reviewStatus: REVIEW_STATUS.DRAFT,
    },
    data
  )
}

/* =========================================================
   RADIOLOGICAL ANATOMY FACTORY
========================================================= */

export function createImagingRecord(data = {}) {
  return mergeDefaults(
    {
      id: '',
      title: '',
      modality: null,
      projection: '',
      anatomicalRegion: '',

      description: '',
      identificationPoints: [],
      landmarkIds: [],

      assetUrl: null,
      source: '',
      licence: '',
      attribution: '',

      deidentified: null,

      referenceIds: [],
      reviewStatus: REVIEW_STATUS.DRAFT,
    },
    data
  )
}

/* =========================================================
   ASSESSMENT QUESTION FACTORY
========================================================= */

export function createAssessmentQuestion(data = {}) {
  return mergeDefaults(
    {
      id: '',
      type: 'mcq',
      difficulty: 'basic',

      question: '',
      options: [],
      correctAnswer: null,
      explanation: '',

      targetLandmarkIds: [],
      targetStructureIds: [],

      referenceIds: [],
      reviewStatus: REVIEW_STATUS.DRAFT,
    },
    data
  )
}

/* =========================================================
   MASTER BONE RECORD

   Shared anatomical knowledge may be reused for paired
   bones. Side-specific geometry is registered separately.
========================================================= */

export function createBoneRecord(data = {}) {
  return mergeDefaults(
    {
      schemaVersion: BONE_SCHEMA_VERSION,

      identity: {
        id: '',
        name: '',
        latinName: '',
        synonyms: [],
        boneType: null,
        division: null,
        region: '',
        laterality: null,
        paired: false,
        instanceIds: [],
        terminologyIds: {},
      },

      summary: '',

      generalAnatomy: {
        overview: '',
        location: '',
        classification: '',
        parts: [],
        functions: [],
        anatomicalImportance: '',
      },

      sideDetermination: {
        overview: '',
        identificationSteps: [],
        distinguishingFeatures: [],
      },

      orientation: {
        anatomicalPosition: '',
        superior: '',
        inferior: '',
        anterior: '',
        posterior: '',
        medial: '',
        lateral: '',
        orientationNotes: '',
      },

      landmarks: [],

      surfacesAndBorders: {
        surfaces: [],
        borders: [],
        articularSurfaces: [],
        additionalFeatures: [],
      },

      muscularAttachments: [],
      ligamentousAttachments: [],
      capsularAttachments: [],
      otherAttachments: [],

      articulations: [],

      bloodSupply: {
        overview: '',
        arteries: [],
        veins: [],
        nutrientForamina: [],
        clinicalSignificance: '',
      },

      neurovascularRelationships: {
        overview: '',
        nerves: [],
        vessels: [],
        adjacentStructures: [],
        clinicalSignificance: '',
      },

      internalArchitecture: {
        overview: '',
        corticalBone: '',
        trabecularBone: '',
        medullaryCavity: '',
        periosteum: '',
        endosteum: '',
        regionalArchitecture: [],
        sectionAssets: [],
      },

      ossification: {
        overview: '',
        ossificationType: '',
        primaryCentres: [],
        secondaryCentres: [],
        fusionEvents: [],
        developmentalNotes: '',
        clinicalSignificance: '',
      },

      morphometry: {
        overview: '',
        measurements: [],
        populationNotes: '',
        measurementMethod: '',
        limitations: '',
      },

      variations: {
        overview: '',
        anatomicalVariants: [],
        developmentalVariants: [],
        populationConsiderations: '',
      },

      biomechanics: {
        overview: '',
        mechanicalFunctions: [],
        axes: [],
        angles: [],
        loadTransmission: '',
        movementRelationships: [],
        functionalSignificance: '',
        limitations: '',
      },

      clinicalAnatomy: {
        overview: '',
        conditions: [],
        fracturePatterns: [],
        surgicalRelationships: [],
        clinicalPrecautions: [],
      },

      radiologicalAnatomy: {
        overview: '',
        imagingRecords: [],
        identificationPoints: [],
        commonImagingViews: [],
      },

      physiotherapy: {
        overview: '',
        palpation: [],
        assessmentRelevance: [],
        movementRelevance: [],
        rehabilitationConsiderations: [],
        precautions: [],
      },

      learning: {
        objectives: [],
        keyPoints: [],
        identificationTasks: [],
        vivaQuestions: [],
        flashcards: [],
        assessmentQuestions: [],
      },

      relationships: [],

      geometry: {
        instances: {},
        supplementaryAssets: [],
        sourceLibraries: [],
        scaleVerified: false,
        orientationVerified: false,
        morphologyReviewed: false,
        registrationStatus: REVIEW_STATUS.PENDING,
      },

      references: [],

      metadata: {
        contentVersion: '0.1.0',
        language: 'en',

        author: '',
        reviewer: '',

        reviewStatus: REVIEW_STATUS.DRAFT,

        createdAt: null,
        updatedAt: null,
        reviewedAt: null,

        sectionReviews: {},

        intendedUse: 'anatomical-education',
        limitations: [],
        changeLog: [],
      },
    },
    data
  )
}

/* =========================================================
   GEOMETRY INSTANCE FACTORY

   Example:
   A shared femur record can have separate right and
   left geometry instances without duplicating its
   academic information.
========================================================= */

export function createGeometryInstance(data = {}) {
  return mergeDefaults(
    {
      structureId: '',
      side: null,

      modelUrl: null,
      meshIds: [],

      source: '',
      sourceVersion: '',
      licence: '',
      attribution: '',

      coordinateSpace: 'mesh-local',
      units: null,

      landmarks: {},
      surfaces: {},
      attachments: {},

      geometryReviewStatus: REVIEW_STATUS.PENDING,

      referenceIds: [],
      notes: '',
    },
    data
  )
}

/* =========================================================
   GEOMETRY ANNOTATION VALIDATION
========================================================= */

export function validateGeometryAnnotation(annotation) {
  const errors = []
  const warnings = []

  if (!isObject(annotation)) {
    return {
      valid: false,
      errors: ['Geometry annotation must be an object.'],
      warnings,
    }
  }

  const vectorFields = [
    'position',
    'normal',
    'cameraPosition',
    'cameraTarget',
  ]

  vectorFields.forEach((field) => {
    const value = annotation[field]

    if (
      value !== null &&
      value !== undefined &&
      !isVector3(value)
    ) {
      errors.push(
        `${field} must contain three finite numbers.`
      )
    }
  })

  const indexFields = [
    'vertexIndices',
    'faceIndices',
  ]

  indexFields.forEach((field) => {
    const values = annotation[field]

    if (
      !Array.isArray(values) ||
      !values.every(
        (value) =>
          Number.isInteger(value) && value >= 0
      )
    ) {
      errors.push(
        `${field} must contain non-negative integers.`
      )
    }
  })

  if (
    !isValidEnum(
      annotation.registrationStatus,
      REVIEW_STATUS
    )
  ) {
    errors.push('Invalid geometry registration status.')
  }

  if (
    annotation.registrationStatus ===
    REVIEW_STATUS.VERIFIED
  ) {
    if (!annotation.assetId || !annotation.meshId) {
      errors.push(
        'Verified annotations require asset and mesh identifiers.'
      )
    }

    if (!annotation.assetVersion) {
      errors.push(
        'Verified annotations require an asset version.'
      )
    }

    const hasGeometry =
      isVector3(annotation.position) ||
      annotation.vertexIndices?.length > 0 ||
      annotation.faceIndices?.length > 0 ||
      Boolean(annotation.regionMeshUrl)

    if (!hasGeometry) {
      errors.push(
        'Verified annotations require registered geometry.'
      )
    }
  }

  if (
    annotation.position &&
    !annotation.units
  ) {
    warnings.push(
      'Coordinate units have not been specified.'
    )
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  }
}

/* =========================================================
   MASTER RECORD VALIDATION

   Structural validation is not equivalent to
   anatomical or clinical verification.
========================================================= */

export function validateBoneRecord(record) {
  const errors = []
  const warnings = []

  if (!isObject(record)) {
    return {
      valid: false,
      errors: ['Bone record must be an object.'],
      warnings,
    }
  }

  if (
    record.schemaVersion !== BONE_SCHEMA_VERSION
  ) {
    errors.push('Unsupported bone schema version.')
  }

  const identity = record.identity

  if (!isObject(identity)) {
    errors.push('Missing anatomical identity.')

    return {
      valid: false,
      errors,
      warnings,
    }
  }

  const requiredIdentityFields = [
    'id',
    'name',
    'region',
  ]

  requiredIdentityFields.forEach((field) => {
    if (!isNonEmptyString(identity[field])) {
      errors.push(
        `Missing identity field: ${field}`
      )
    }
  })

  if (
    !isValidEnum(
      identity.boneType,
      BONE_TYPES
    )
  ) {
    errors.push('Invalid bone classification.')
  }

  if (
    !isValidEnum(
      identity.division,
      SKELETAL_DIVISIONS
    )
  ) {
    errors.push('Invalid skeletal division.')
  }

  if (
    !isValidEnum(
      identity.laterality,
      LATERALITY
    )
  ) {
    errors.push('Invalid laterality.')
  }

  if (
    !Array.isArray(identity.instanceIds) ||
    identity.instanceIds.length === 0
  ) {
    errors.push(
      'At least one anatomical instance ID is required.'
    )
  } else {
    if (
      !identity.instanceIds.every(isNonEmptyString)
    ) {
      errors.push(
        'Instance identifiers must be non-empty strings.'
      )
    }

    if (
      new Set(identity.instanceIds).size !==
      identity.instanceIds.length
    ) {
      errors.push(
        'Duplicate anatomical instance identifiers.'
      )
    }
  }

  if (
    identity.paired &&
    identity.instanceIds?.length !== 2
  ) {
    errors.push(
      'Paired bone records require two anatomical instances.'
    )
  }

  BONE_INFORMATION_SECTIONS.forEach((section) => {
    if (!(section.id in record)) {
      errors.push(
        `Missing information section: ${section.id}`
      )
    }
  })

  const collections = [
    ['landmarks', record.landmarks],
    ['muscularAttachments', record.muscularAttachments],
    ['ligamentousAttachments', record.ligamentousAttachments],
    ['capsularAttachments', record.capsularAttachments],
    ['otherAttachments', record.otherAttachments],
    ['articulations', record.articulations],
    ['relationships', record.relationships],
    ['references', record.references],
    ['surfaces', record.surfacesAndBorders?.surfaces],
    ['borders', record.surfacesAndBorders?.borders],
    ['articularSurfaces', record.surfacesAndBorders?.articularSurfaces],
    ['clinicalConditions', record.clinicalAnatomy?.conditions],
    ['imagingRecords', record.radiologicalAnatomy?.imagingRecords],
    ['assessmentQuestions', record.learning?.assessmentQuestions],
  ]

  collections.forEach(([name, items]) => {
    if (!Array.isArray(items)) {
      errors.push(`${name} must be an array.`)
      return
    }

    items.forEach((item, index) => {
      if (
        !isObject(item) ||
        !isNonEmptyString(item.id)
      ) {
        errors.push(
          `${name}[${index}] requires a valid ID.`
        )
      }
    })

    findDuplicateIds(items).forEach((id) => {
      errors.push(
        `Duplicate ID in ${name}: ${id}`
      )
    })
  })

  const referenceIds = new Set(
    Array.isArray(record.references)
      ? record.references.map(
          (reference) => reference?.id
        )
      : []
  )

  collections.forEach(([name, items]) => {
    if (!Array.isArray(items)) return

    items.forEach((item) => {
      if (!isObject(item)) return

      if (Array.isArray(item.referenceIds)) {
        item.referenceIds.forEach((referenceId) => {
          if (!referenceIds.has(referenceId)) {
            errors.push(
              `${name}/${item.id}: unknown reference ${referenceId}`
            )
          }
        })
      }

      if (item.geometry) {
        const result = validateGeometryAnnotation(
          item.geometry
        )

        result.errors.forEach((error) => {
          errors.push(
            `${name}/${item.id}: ${error}`
          )
        })

        result.warnings.forEach((warning) => {
          warnings.push(
            `${name}/${item.id}: ${warning}`
          )
        })
      }
    })
  })

  const instances = record.geometry?.instances

  if (!isObject(instances)) {
    errors.push(
      'Geometry instances must be an object.'
    )
  } else {
    Object.entries(instances).forEach(
      ([instanceId, instance]) => {
        if (
          !identity.instanceIds?.includes(instanceId)
        ) {
          errors.push(
            `Unregistered geometry instance: ${instanceId}`
          )
        }

        if (!isObject(instance)) {
          errors.push(
            `Invalid geometry instance: ${instanceId}`
          )
          return
        }

        if (instance.structureId !== instanceId) {
          errors.push(
            `Geometry instance ID mismatch: ${instanceId}`
          )
        }

        if (
          !Array.isArray(instance.meshIds) ||
          !instance.meshIds.every(isNonEmptyString)
        ) {
          errors.push(
            `Invalid mesh identifiers: ${instanceId}`
          )
        }

        if (
          !instance.source ||
          !instance.licence
        ) {
          warnings.push(
            `Geometry provenance incomplete: ${instanceId}`
          )
        }
      }
    )
  }

  if (
    !isValidEnum(
      record.metadata?.reviewStatus,
      REVIEW_STATUS
    )
  ) {
    errors.push('Invalid academic review status.')
  }

  if (!record.summary) {
    warnings.push('Anatomical summary is incomplete.')
  }

  if (!record.references?.length) {
    warnings.push('Academic references are missing.')
  }

  if (
    record.metadata?.reviewStatus ===
    REVIEW_STATUS.VERIFIED
  ) {
    if (!record.metadata.reviewer) {
      errors.push(
        'Verified records require a named reviewer.'
      )
    }

    if (!record.metadata.reviewedAt) {
      errors.push(
        'Verified records require a review date.'
      )
    }

    if (!record.references?.length) {
      errors.push(
        'Verified records require academic references.'
      )
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  }
}

/* =========================================================
   CONTENT AVAILABILITY UTILITIES
========================================================= */

export function hasAnatomicalContent(value) {
  if (value === null || value === undefined) {
    return false
  }

  if (typeof value === 'string') {
    return value.trim().length > 0
  }

  if (typeof value === 'number') {
    return Number.isFinite(value)
  }

  if (Array.isArray(value)) {
    return value.some(hasAnatomicalContent)
  }

  if (isObject(value)) {
    return Object.values(value).some(
      hasAnatomicalContent
    )
  }

  return false
}

export function getBoneSection(record, sectionId) {
  if (!record) return null

  const exists = BONE_INFORMATION_SECTIONS.some(
    (section) => section.id === sectionId
  )

  if (!exists) return null

  return record[sectionId] ?? null
}

export function getBoneContentCoverage(record) {
  const sections = BONE_INFORMATION_SECTIONS.map(
    (section) => ({
      ...section,
      available: hasAnatomicalContent(
        record?.[section.id]
      ),
      reviewStatus:
        record?.metadata?.sectionReviews?.[
          section.id
        ] || REVIEW_STATUS.DRAFT,
    })
  )

  const populated = sections.filter(
    (section) => section.available
  ).length

  const verified = sections.filter(
    (section) =>
      section.available &&
      section.reviewStatus === REVIEW_STATUS.VERIFIED
  ).length

  return {
    totalSections: sections.length,
    populatedSections: populated,
    verifiedSections: verified,

    populationPercentage: Math.round(
      (populated / sections.length) * 100
    ),

    verificationPercentage: Math.round(
      (verified / sections.length) * 100
    ),

    sections,
  }
}

export function getBoneLandmark(record, landmarkId) {
  return (
    record?.landmarks?.find(
      (landmark) => landmark.id === landmarkId
    ) || null
  )
}

export function getBoneAttachments(record) {
  return [
    ...(record?.muscularAttachments || []),
    ...(record?.ligamentousAttachments || []),
    ...(record?.capsularAttachments || []),
    ...(record?.otherAttachments || []),
  ]
}

export function getLandmarkAttachments(
  record,
  landmarkId
) {
  return getBoneAttachments(record).filter(
    (attachment) =>
      attachment.landmarkIds?.includes(landmarkId)
  )
}

export function getGeometryInstance(
  record,
  structureId
) {
  return (
    record?.geometry?.instances?.[structureId] ||
    null
  )
}

/* =========================================================
   END OF ANATOMICAL DATABASE SCHEMA
========================================================= */
