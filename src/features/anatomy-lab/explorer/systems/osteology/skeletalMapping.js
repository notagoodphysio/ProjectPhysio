
/* =========================================================
   NOTAGOODPHYSIO — SKELETAL IDENTIFIER MAPPING

   Anatomical Intelligence Infrastructure
   Version 1.0

   Geometry source:
   MSK Map / Z-Anatomy / BodyParts3D

   Standard adult bones: 206
   Standard skeletal meshes: 208
   Supplementary meshes: 50
   Total source meshes: 258

   Identifier matching does not constitute
   anatomical accuracy validation.
========================================================= */

const SOURCE = 'MSK Map'

const QUALITY_STATUS = 'Pending anatomical review'

/* =========================================================
   ORDINAL TERMINOLOGY
========================================================= */

const ORDINALS = [
  'first',
  'second',
  'third',
  'fourth',
  'fifth',
  'sixth',
  'seventh',
  'eighth',
  'ninth',
  'tenth',
  'eleventh',
  'twelfth',
]

const SIDES = [
  {
    name: 'Right',
    suffix: 'right',
    meshSuffix: 'r',
  },
  {
    name: 'Left',
    suffix: 'left',
    meshSuffix: 'l',
  },
]

/* =========================================================
   INTERNAL REGISTRIES
========================================================= */

const boneRegistry = new Map()
const meshRegistry = new Map()
const supplementaryRegistry = new Map()

/* =========================================================
   REGISTER STANDARD ANATOMICAL BONE
========================================================= */

function registerBone(
  boneId,
  meshIds,
  region,
  side = null
) {
  const identifiers = Array.isArray(meshIds)
    ? [...meshIds]
    : [meshIds]

  if (boneRegistry.has(boneId)) {
    throw new Error(
      `Duplicate anatomical identifier: ${boneId}`
    )
  }

  for (const meshId of identifiers) {
    if (meshRegistry.has(meshId)) {
      throw new Error(
        `Duplicate geometry identifier: ${meshId}`
      )
    }
  }

  const entry = Object.freeze({
    boneId,
    meshIds: Object.freeze(identifiers),
    region,
    side,
    category: 'standard-bone',
    source: SOURCE,
    qualityStatus: QUALITY_STATUS,
  })

  boneRegistry.set(boneId, entry)

  identifiers.forEach((meshId) => {
    meshRegistry.set(
      meshId,
      Object.freeze({
        meshId,
        boneId,
        region,
        side,
        category: 'standard-bone',
        source: SOURCE,
        qualityStatus: QUALITY_STATUS,
      })
    )
  })
}

/* =========================================================
   REGISTER BILATERAL BONES
========================================================= */

function registerPairedBone(
  anatomicalName,
  geometryName,
  region
) {
  SIDES.forEach((side) => {
    registerBone(
      `${anatomicalName}-${side.suffix}`,
      `${geometryName}_${side.meshSuffix}`,
      region,
      side.name
    )
  })
}

/* =========================================================
   AXIAL SKELETON — 80 BONES
========================================================= */

/* ---------------------------------------------------------
   CRANIAL BONES — 8
--------------------------------------------------------- */

registerBone(
  'frontal',
  'frontal_bone',
  'cranial'
)

registerPairedBone(
  'parietal',
  'parietal_bone',
  'cranial'
)

registerPairedBone(
  'temporal',
  'temporal_bone',
  'cranial'
)

registerBone(
  'occipital',
  'occipital_bone',
  'cranial'
)

registerBone(
  'sphenoid',
  'sphenoid_bone',
  'cranial'
)

registerBone(
  'ethmoid',
  'ethmoid_bone',
  'cranial'
)

/* ---------------------------------------------------------
   FACIAL BONES — 14
--------------------------------------------------------- */

const FACIAL_BONES = [
  ['maxilla', 'maxilla'],
  ['zygomatic', 'zygomatic_bone'],
  ['nasal', 'nasal_bone'],
  ['lacrimal', 'lacrimal_bone'],
  ['palatine', 'palatine_bone'],
  [
    'inferior-nasal-concha',
    'inferior_nasal_concha_bone',
  ],
]

FACIAL_BONES.forEach(
  ([anatomicalName, geometryName]) => {
    registerPairedBone(
      anatomicalName,
      geometryName,
      'facial'
    )
  }
)

registerBone(
  'vomer',
  'vomer',
  'facial'
)

registerBone(
  'mandible',
  'mandible',
  'facial'
)

/* ---------------------------------------------------------
   AUDITORY OSSICLES — 6
--------------------------------------------------------- */

;['malleus', 'incus', 'stapes'].forEach(
  (name) => {
    registerPairedBone(
      name,
      name,
      'auditory-ossicles'
    )
  }
)

/* ---------------------------------------------------------
   HYOID — 1
--------------------------------------------------------- */

registerBone(
  'hyoid',
  'hyoid_bone',
  'hyoid'
)

/* ---------------------------------------------------------
   CERVICAL VERTEBRAE — 7
--------------------------------------------------------- */

registerBone(
  'c1',
  'atlas_c1',
  'cervical'
)

registerBone(
  'c2',
  'axis_c2',
  'cervical'
)

for (let number = 3; number <= 7; number++) {
  registerBone(
    `c${number}`,
    `vertebra_c${number}`,
    'cervical'
  )
}

/* ---------------------------------------------------------
   THORACIC VERTEBRAE — 12
--------------------------------------------------------- */

for (let number = 1; number <= 12; number++) {
  registerBone(
    `t${number}`,
    `vertebra_t${number}`,
    'thoracic-vertebrae'
  )
}

/* ---------------------------------------------------------
   LUMBAR VERTEBRAE — 5
--------------------------------------------------------- */

for (let number = 1; number <= 5; number++) {
  registerBone(
    `l${number}`,
    `vertebra_l${number}`,
    'lumbar'
  )
}

/* ---------------------------------------------------------
   SACRUM AND COCCYX — 2
--------------------------------------------------------- */

registerBone(
  'sacrum',
  'sacrum',
  'vertebral-column'
)

registerBone(
  'coccyx',
  'coccyx',
  'vertebral-column'
)

/* ---------------------------------------------------------
   RIBS — 24
--------------------------------------------------------- */

for (let number = 1; number <= 12; number++) {
  SIDES.forEach((side) => {
    registerBone(
      `rib-${number}-${side.suffix}`,
      `${ORDINALS[number - 1]}_rib_${side.meshSuffix}`,
      'ribs',
      side.name
    )
  })
}

/* ---------------------------------------------------------
   STERNUM — 1 BONE / 3 MESHES
--------------------------------------------------------- */

registerBone(
  'sternum',
  [
    'manubrium_of_sternum',
    'body_of_sternum',
    'xiphoid_process',
  ],
  'thoracic-cage'
)

/* =========================================================
   APPENDICULAR SKELETON — 126 BONES
========================================================= */

/* ---------------------------------------------------------
   PECTORAL GIRDLES — 4
--------------------------------------------------------- */

registerPairedBone(
  'clavicle',
  'clavicle',
  'pectoral-girdles'
)

registerPairedBone(
  'scapula',
  'scapula',
  'pectoral-girdles'
)

/* ---------------------------------------------------------
   UPPER LIMB LONG BONES — 6
--------------------------------------------------------- */

;['humerus', 'radius', 'ulna'].forEach(
  (name) => {
    registerPairedBone(
      name,
      name,
      'upper-limbs'
    )
  }
)

/* ---------------------------------------------------------
   CARPAL BONES — 16
--------------------------------------------------------- */

const CARPAL_BONES = [
  'scaphoid',
  'lunate',
  'triquetrum',
  'pisiform',
  'trapezium',
  'trapezoid',
  'capitate',
  'hamate',
]

CARPAL_BONES.forEach((name) => {
  SIDES.forEach((side) => {
    registerBone(
      `carpal-${name}-${side.suffix}`,
      `${name}_bone_${side.meshSuffix}`,
      'carpals',
      side.name
    )
  })
})

/* ---------------------------------------------------------
   METACARPALS — 10
--------------------------------------------------------- */

for (let number = 1; number <= 5; number++) {
  SIDES.forEach((side) => {
    registerBone(
      `metacarpal-${number}-${side.suffix}`,
      `${ORDINALS[number - 1]}_metacarpal_bone_${side.meshSuffix}`,
      'metacarpals',
      side.name
    )
  })
}

/* ---------------------------------------------------------
   HAND AND FOOT PHALANGES
--------------------------------------------------------- */

function registerPhalanges(region) {
  SIDES.forEach((side) => {
    for (let digit = 1; digit <= 5; digit++) {
      const segments =
        digit === 1
          ? ['proximal', 'distal']
          : ['proximal', 'middle', 'distal']

      segments.forEach((segment) => {
        const boneId =
          `${region}-digit-${digit}-${segment}-${side.suffix}`

        const meshId =
          `${segment}_phalanx_of_${ORDINALS[digit - 1]}_finger_of_${region}_${side.meshSuffix}`

        registerBone(
          boneId,
          meshId,
          `${region}-phalanges`,
          side.name
        )
      })
    }
  })
}

/* HAND PHALANGES — 28 */

registerPhalanges('hand')

/* ---------------------------------------------------------
   PELVIC GIRDLE — 2
--------------------------------------------------------- */

registerPairedBone(
  'hip-bone',
  'hip_bone',
  'pelvic-girdle'
)

/* ---------------------------------------------------------
   LOWER LIMB BONES — 8
--------------------------------------------------------- */

;['femur', 'patella', 'tibia', 'fibula'].forEach(
  (name) => {
    registerPairedBone(
      name,
      name,
      'lower-limbs'
    )
  }
)

/* ---------------------------------------------------------
   TARSAL BONES — 14
--------------------------------------------------------- */

const TARSAL_BONES = [
  ['talus', 'talus'],
  ['calcaneus', 'calcaneus'],
  ['navicular', 'navicular_bone'],
  ['cuboid', 'cuboid_bone'],
  [
    'medial-cuneiform',
    'medial_cuneiform_bone',
  ],
  [
    'intermediate-cuneiform',
    'intermediate_cuneiform_bone',
  ],
  [
    'lateral-cuneiform',
    'lateral_cuneiform_bone',
  ],
]

TARSAL_BONES.forEach(
  ([anatomicalName, geometryName]) => {
    SIDES.forEach((side) => {
      registerBone(
        `tarsal-${anatomicalName}-${side.suffix}`,
        `${geometryName}_${side.meshSuffix}`,
        'tarsals',
        side.name
      )
    })
  }
)

/* ---------------------------------------------------------
   METATARSALS — 10
--------------------------------------------------------- */

for (let number = 1; number <= 5; number++) {
  SIDES.forEach((side) => {
    registerBone(
      `metatarsal-${number}-${side.suffix}`,
      `${ORDINALS[number - 1]}_metatarsal_bone_${side.meshSuffix}`,
      'metatarsals',
      side.name
    )
  })
}

/* FOOT PHALANGES — 28 */

registerPhalanges('foot')

/* =========================================================
   SUPPLEMENTARY ANATOMICAL STRUCTURES

   These are not included in the standard
   206-bone count.
========================================================= */

function registerSupplementary({
  meshId,
  name,
  category,
  region,
  side = null,
}) {
  if (meshRegistry.has(meshId)) {
    throw new Error(
      `Duplicate supplementary mesh: ${meshId}`
    )
  }

  const entry = Object.freeze({
    meshId,
    boneId: null,
    name,
    category,
    region,
    side,
    source: SOURCE,
    qualityStatus: QUALITY_STATUS,
  })

  supplementaryRegistry.set(meshId, entry)
  meshRegistry.set(meshId, entry)
}

/* ---------------------------------------------------------
   DENTAL STRUCTURES — 28 MESHES

   Third molars are not present in this source.
--------------------------------------------------------- */

const DENTAL_STRUCTURES = [
  ['medial_incisor', 'Central incisor'],
  ['lateral_incisor', 'Lateral incisor'],
  ['canine', 'Canine'],
  ['first_premolar', 'First premolar'],
  ['second_premolar', 'Second premolar'],
  ['first_molar_tooth', 'First molar'],
  ['second_molar_tooth', 'Second molar'],
]

;['upper', 'lower'].forEach((arch) => {
  SIDES.forEach((side) => {
    DENTAL_STRUCTURES.forEach(
      ([geometryName, anatomicalName]) => {
        registerSupplementary({
          meshId:
            `${arch}_${geometryName}_${side.meshSuffix}`,
          name:
            `${side.name} ${arch} ${anatomicalName.toLowerCase()}`,
          category: 'tooth',
          region: 'dentition',
          side: side.name,
        })
      }
    )
  })
})

/* ---------------------------------------------------------
   COSTAL CARTILAGE — 20 MESHES
--------------------------------------------------------- */

for (let number = 1; number <= 10; number++) {
  SIDES.forEach((side) => {
    registerSupplementary({
      meshId:
        `costal_cartilage_of_${ORDINALS[number - 1]}_rib_${side.meshSuffix}`,
      name:
        `${side.name} costal cartilage — Rib ${number}`,
      category: 'cartilage',
      region: 'thoracic-cage',
      side: side.name,
    })
  })
}

/* ---------------------------------------------------------
   ADDITIONAL SESAMOID GEOMETRY — 2 MESHES
--------------------------------------------------------- */

SIDES.forEach((side) => {
  registerSupplementary({
    meshId:
      `sesamoid_bones_of_foot_${side.meshSuffix}`,
    name:
      `${side.name} foot sesamoid bones`,
    category: 'accessory-bone',
    region: 'foot',
    side: side.name,
  })
})

/* =========================================================
   PUBLIC MAPPING UTILITIES
========================================================= */

const EMPTY_MESH_IDS = Object.freeze([])

/* Anatomical ID → all associated geometry IDs */

export function getMeshIdsForBone(boneId) {
  return (
    boneRegistry.get(boneId)?.meshIds ||
    EMPTY_MESH_IDS
  )
}

/* Anatomical ID → primary geometry ID

   Compatibility utility for single-mesh operations.
   Multi-mesh operations should use getMeshIdsForBone.
*/

export function getPrimaryMeshId(boneId) {
  return getMeshIdsForBone(boneId)[0] || null
}

/* Geometry ID → anatomical ID */

export function getBoneIdFromMesh(meshId) {
  return meshRegistry.get(meshId)?.boneId || null
}

/* Retrieve complete anatomical mapping */

export function getBoneMapping(boneId) {
  return boneRegistry.get(boneId) || null
}

/* Retrieve geometry metadata */

export function getMeshMetadata(meshId) {
  return meshRegistry.get(meshId) || null
}

/* Check whether an anatomical ID is mapped */

export function hasBoneMapping(boneId) {
  return boneRegistry.has(boneId)
}

/* Check whether a geometry ID is registered */

export function hasMeshMapping(meshId) {
  return meshRegistry.has(meshId)
}

/* Retrieve all anatomical bone mappings */

export function getAllBoneMappings() {
  return Array.from(boneRegistry.values())
}

/* Retrieve all registered geometry identifiers */

export function getAllMeshIds() {
  return Array.from(meshRegistry.keys())
}

/* Retrieve supplementary structures */

export function getSupplementaryStructures() {
  return Array.from(
    supplementaryRegistry.values()
  )
}

/* Retrieve structures belonging to a region */

export function getBonesByRegion(region) {
  return getAllBoneMappings().filter(
    (entry) => entry.region === region
  )
}

/* Retrieve meshes associated with a region */

export function getMeshesByRegion(
  region,
  includeSupplementary = false
) {
  return Array.from(meshRegistry.values())
    .filter((entry) => {
      if (entry.region !== region) {
        return false
      }

      return (
        includeSupplementary ||
        entry.category === 'standard-bone'
      )
    })
    .map((entry) => entry.meshId)
}

/* =========================================================
   HUMAN-READABLE GEOMETRY LABELS
========================================================= */

export function getMeshDisplayName(meshId) {
  if (!meshId) return 'Unknown structure'

  const supplementary =
    supplementaryRegistry.get(meshId)

  if (supplementary) {
    return supplementary.name
  }

  const specialNames = {
    atlas_c1: 'C1 — Atlas',
    axis_c2: 'C2 — Axis',
    manubrium_of_sternum: 'Manubrium of sternum',
    body_of_sternum: 'Body of sternum',
    xiphoid_process: 'Xiphoid process',
  }

  if (specialNames[meshId]) {
    return specialNames[meshId]
  }

  const vertebraMatch =
    meshId.match(/^vertebra_([ctl])(\d+)$/)

  if (vertebraMatch) {
    return (
      `${vertebraMatch[1].toUpperCase()}${vertebraMatch[2]} vertebra`
    )
  }

  const phalanxMatch = meshId.match(
    /^(proximal|middle|distal)_phalanx_of_(first|second|third|fourth|fifth)_finger_of_(hand|foot)_([rl])$/
  )

  if (phalanxMatch) {
    const [, segment, ordinal, region, side] =
      phalanxMatch

    const digit = ORDINALS.indexOf(ordinal) + 1

    return (
      `${side === 'r' ? 'Right' : 'Left'} ${region} — ${segment} phalanx, digit ${digit}`
    )
  }

  const side = meshId.endsWith('_r')
    ? 'Right'
    : meshId.endsWith('_l')
      ? 'Left'
      : ''

  const cleaned = meshId
    .replace(/_[rl]$/, '')
    .replace(/_/g, ' ')
    .trim()

  const formatted = cleaned.replace(
    /\b\w/g,
    (character) => character.toUpperCase()
  )

  return side
    ? `${side} ${formatted}`
    : formatted
}

/* =========================================================
   MAPPING STATISTICS
========================================================= */

export function getMappingStatistics() {
  const standardMeshes = Array.from(
    meshRegistry.values()
  ).filter(
    (entry) => entry.category === 'standard-bone'
  )

  const supplementary =
    getSupplementaryStructures()

  return {
    standardBones: boneRegistry.size,
    standardBoneMeshes: standardMeshes.length,

    supplementaryMeshes:
      supplementary.length,

    teeth: supplementary.filter(
      (entry) => entry.category === 'tooth'
    ).length,

    cartilage: supplementary.filter(
      (entry) => entry.category === 'cartilage'
    ).length,

    accessoryBoneMeshes: supplementary.filter(
      (entry) => entry.category === 'accessory-bone'
    ).length,

    totalMeshes: meshRegistry.size,

    multiMeshBones: getAllBoneMappings().filter(
      (entry) => entry.meshIds.length > 1
    ).length,
  }
}

/* =========================================================
   INTERNAL MAPPING VALIDATION
========================================================= */

export function validateMapping() {
  const statistics = getMappingStatistics()
  const errors = []

  const expected = {
    standardBones: 206,
    standardBoneMeshes: 208,
    supplementaryMeshes: 50,
    teeth: 28,
    cartilage: 20,
    accessoryBoneMeshes: 2,
    totalMeshes: 258,
    multiMeshBones: 1,
  }

  Object.entries(expected).forEach(
    ([key, expectedValue]) => {
      if (statistics[key] !== expectedValue) {
        errors.push(
          `${key}: expected ${expectedValue}, received ${statistics[key]}`
        )
      }
    }
  )

  getAllBoneMappings().forEach((entry) => {
    if (entry.meshIds.length === 0) {
      errors.push(
        `No geometry assigned to ${entry.boneId}`
      )
    }

    entry.meshIds.forEach((meshId) => {
      if (
        getBoneIdFromMesh(meshId) !== entry.boneId
      ) {
        errors.push(
          `Reverse mapping mismatch: ${meshId}`
        )
      }
    })
  })

  return {
    valid: errors.length === 0,
    statistics,
    errors,
  }
}

/* =========================================================
   SOURCE GEOMETRY VALIDATION

   Compare the registry against actual mesh names
   extracted from a GLB or source catalogue.
========================================================= */

export function validateSourceGeometry(meshNames) {
  const supplied = Array.from(meshNames)

  const actualNames = new Set(supplied)
  const expectedNames = new Set(getAllMeshIds())

  const missingMeshes = [...expectedNames].filter(
    (meshId) => !actualNames.has(meshId)
  )

  const unregisteredMeshes = [...actualNames].filter(
    (meshId) => !expectedNames.has(meshId)
  )

  const seen = new Set()
  const duplicates = new Set()

  supplied.forEach((meshId) => {
    if (seen.has(meshId)) {
      duplicates.add(meshId)
    }

    seen.add(meshId)
  })

  const duplicateMeshes = [...duplicates]

  return {
    valid:
      missingMeshes.length === 0 &&
      unregisteredMeshes.length === 0 &&
      duplicateMeshes.length === 0,

    expectedMeshCount: expectedNames.size,
    actualMeshCount: supplied.length,
    uniqueMeshCount: actualNames.size,

    matchedMeshCount: [...expectedNames].filter(
      (meshId) => actualNames.has(meshId)
    ).length,

    missingMeshes,
    unregisteredMeshes,
    duplicateMeshes,
  }
}

/* =========================================================
   HIERARCHY VALIDATION

   Ensure that every anatomical hierarchy entry
   has a corresponding geometry mapping.
========================================================= */

export function validateHierarchy(boneIds) {
  const supplied = Array.from(boneIds)
  const hierarchyIds = new Set(supplied)

  const missingMappings = [...hierarchyIds].filter(
    (boneId) => !boneRegistry.has(boneId)
  )

  const missingHierarchyEntries =
    [...boneRegistry.keys()].filter(
      (boneId) => !hierarchyIds.has(boneId)
    )

  const duplicateCount =
    supplied.length - hierarchyIds.size

  return {
    valid:
      missingMappings.length === 0 &&
      missingHierarchyEntries.length === 0 &&
      duplicateCount === 0,

    hierarchyCount: supplied.length,
    mappedBoneCount: boneRegistry.size,
    duplicateCount,

    missingMappings,
    missingHierarchyEntries,
  }
}

/* =========================================================
   DEVELOPMENT DIAGNOSTICS
========================================================= */

if (import.meta.env?.DEV) {
  const validation = validateMapping()

  if (!validation.valid) {
    console.error(
      'NOTAGOODPHYSIO skeletal mapping errors:',
      validation.errors
    )
  } else {
    console.info(
      'NOTAGOODPHYSIO skeletal mapping registered:',
      validation.statistics
    )
  }
}
