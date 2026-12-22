// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "metatarsal-1",
    "name": "Metatarsal 1",
    "boneType": "long",
    "division": "appendicular",
    "region": "Metatarsus",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "metatarsal-1-right",
      "metatarsal-1-left"
    ]
  },
  "summary": "Transmits load between the midfoot and great toe.",
  "generalAnatomy": {
    "overview": "Transmits load between the midfoot and great toe.",
    "location": "Forefoot aligned with great toe",
    "classification": "Long bone",
    "parts": [
      "Base",
      "Shaft",
      "Head"
    ],
    "functions": [
      "Transmits load between the midfoot and great toe."
    ],
    "referenceIds": [
      "leg",
      "foot",
      "legmuscle",
      "ttumuscle"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Forefoot aligned with great toe",
    "referenceIds": [
      "leg",
      "foot",
      "legmuscle",
      "ttumuscle"
    ]
  },
  "landmarks": [
    {
      "id": "base",
      "name": "Base",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Metatarsal 1",
      "description": "Proximal region articulating with tarsus.",
      "anatomicalLocation": "Proximal region articulating with tarsus.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-fibularis-longus-3"
      ],
      "geometry": {
        "assetId": "",
        "assetVersion": "",
        "meshId": "",
        "coordinateSpace": "mesh-local",
        "units": null,
        "position": null,
        "normal": null,
        "vertexIndices": [],
        "faceIndices": [],
        "regionMeshUrl": null,
        "cameraPosition": null,
        "cameraTarget": null,
        "registrationStatus": "pending-review",
        "referenceIds": [],
        "notes": ""
      },
      "referenceIds": [
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "shaft",
      "name": "Shaft",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Metatarsal 1",
      "description": "Central elongated portion.",
      "anatomicalLocation": "Central elongated portion.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-dorsal-interossei-1"
      ],
      "geometry": {
        "assetId": "",
        "assetVersion": "",
        "meshId": "",
        "coordinateSpace": "mesh-local",
        "units": null,
        "position": null,
        "normal": null,
        "vertexIndices": [],
        "faceIndices": [],
        "regionMeshUrl": null,
        "cameraPosition": null,
        "cameraTarget": null,
        "registrationStatus": "pending-review",
        "referenceIds": [],
        "notes": ""
      },
      "referenceIds": [
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "head",
      "name": "Head",
      "latinName": "",
      "synonyms": [],
      "type": "head",
      "region": "Metatarsal 1",
      "description": "Rounded region articulating with proximal toe phalanx.",
      "anatomicalLocation": "Rounded region articulating with proximal toe phalanx.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-metatarsophalangeal-collateral-ligaments-2"
      ],
      "geometry": {
        "assetId": "",
        "assetVersion": "",
        "meshId": "",
        "coordinateSpace": "mesh-local",
        "units": null,
        "position": null,
        "normal": null,
        "vertexIndices": [],
        "faceIndices": [],
        "regionMeshUrl": null,
        "cameraPosition": null,
        "cameraTarget": null,
        "registrationStatus": "pending-review",
        "referenceIds": [],
        "notes": ""
      },
      "referenceIds": [
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "surfacesAndBorders": {
    "surfaces": [
      {
        "id": "surface-base",
        "name": "Base",
        "type": "surface",
        "description": "Proximal region articulating with tarsus.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "base"
        ],
        "attachmentIds": [
          "attachment-fibularis-longus-3"
        ],
        "relatedStructureIds": [],
        "geometry": {
          "assetId": "",
          "assetVersion": "",
          "meshId": "",
          "coordinateSpace": "mesh-local",
          "units": null,
          "position": null,
          "normal": null,
          "vertexIndices": [],
          "faceIndices": [],
          "regionMeshUrl": null,
          "cameraPosition": null,
          "cameraTarget": null,
          "registrationStatus": "pending-review",
          "referenceIds": [],
          "notes": ""
        },
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "surface-shaft",
        "name": "Shaft",
        "type": "surface",
        "description": "Central elongated portion.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "shaft"
        ],
        "attachmentIds": [
          "attachment-dorsal-interossei-1"
        ],
        "relatedStructureIds": [],
        "geometry": {
          "assetId": "",
          "assetVersion": "",
          "meshId": "",
          "coordinateSpace": "mesh-local",
          "units": null,
          "position": null,
          "normal": null,
          "vertexIndices": [],
          "faceIndices": [],
          "regionMeshUrl": null,
          "cameraPosition": null,
          "cameraTarget": null,
          "registrationStatus": "pending-review",
          "referenceIds": [],
          "notes": ""
        },
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "borders": [],
    "articularSurfaces": []
  },
  "muscularAttachments": [
    {
      "id": "attachment-dorsal-interossei-1",
      "name": "Dorsal interossei",
      "type": "muscle-origin",
      "relatedStructureId": "",
      "relatedStructureName": "Dorsal interossei",
      "boneRegion": "Shaft",
      "landmarkIds": [
        "shaft"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Part of origin from neighbouring metatarsal surfaces.",
      "functionalSignificance": "",
      "clinicalSignificance": "",
      "geometry": {
        "assetId": "",
        "assetVersion": "",
        "meshId": "",
        "coordinateSpace": "mesh-local",
        "units": null,
        "position": null,
        "normal": null,
        "vertexIndices": [],
        "faceIndices": [],
        "regionMeshUrl": null,
        "cameraPosition": null,
        "cameraTarget": null,
        "registrationStatus": "pending-review",
        "referenceIds": [],
        "notes": ""
      },
      "referenceIds": [
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "attachment-fibularis-longus-3",
      "name": "Fibularis longus",
      "type": "muscle-insertion",
      "relatedStructureId": "",
      "relatedStructureName": "Fibularis longus",
      "boneRegion": "Base",
      "landmarkIds": [
        "base"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Part of plantar attachment at the first metatarsal base.",
      "functionalSignificance": "",
      "clinicalSignificance": "",
      "geometry": {
        "assetId": "",
        "assetVersion": "",
        "meshId": "",
        "coordinateSpace": "mesh-local",
        "units": null,
        "position": null,
        "normal": null,
        "vertexIndices": [],
        "faceIndices": [],
        "regionMeshUrl": null,
        "cameraPosition": null,
        "cameraTarget": null,
        "registrationStatus": "pending-review",
        "referenceIds": [],
        "notes": ""
      },
      "referenceIds": [
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "ligamentousAttachments": [
    {
      "id": "attachment-metatarsophalangeal-collateral-ligaments-2",
      "name": "Metatarsophalangeal collateral ligaments",
      "type": "ligament",
      "relatedStructureId": "",
      "relatedStructureName": "Metatarsophalangeal collateral ligaments",
      "boneRegion": "Head",
      "landmarkIds": [
        "head"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Help support the distal joint.",
      "functionalSignificance": "",
      "clinicalSignificance": "",
      "geometry": {
        "assetId": "",
        "assetVersion": "",
        "meshId": "",
        "coordinateSpace": "mesh-local",
        "units": null,
        "position": null,
        "normal": null,
        "vertexIndices": [],
        "faceIndices": [],
        "regionMeshUrl": null,
        "cameraPosition": null,
        "cameraTarget": null,
        "registrationStatus": "pending-review",
        "referenceIds": [],
        "notes": ""
      },
      "referenceIds": [
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "capsularAttachments": [],
  "otherAttachments": [],
  "articulations": [
    {
      "id": "joint-tarsometatarsal-joint-1",
      "jointId": "",
      "jointName": "Tarsometatarsal joint",
      "articulatingBoneIds": [
        "metatarsal-1",
        "tarsal-medial-cuneiform"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Medial cuneiform.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-metatarsophalangeal-joint-2",
      "jointId": "",
      "jointName": "Metatarsophalangeal joint",
      "articulatingBoneIds": [
        "metatarsal-1",
        "foot-digit-1-proximal"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "condyloid",
      "description": "Selected anatomical contact with Proximal phalanx of great toe.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "internalArchitecture": {
    "overview": "General long-bone organisation: a cortical shaft surrounding a medullary space, with trabecular bone prominent toward the ends. Regional thickness and internal structure vary.",
    "corticalBone": "Supports the shaft and outer bone surface.",
    "trabecularBone": "Typically prominent near the ends.",
    "referenceIds": [
      "histology"
    ]
  },
  "biomechanics": {
    "overview": "Transmits load between the midfoot and great toe.",
    "mechanicalFunctions": [
      "Transmits load between the midfoot and great toe."
    ],
    "movementRelationships": [
      "Tarsometatarsal joint: Selected anatomical contact with Medial cuneiform.",
      "Metatarsophalangeal joint: Selected anatomical contact with Proximal phalanx of great toe."
    ],
    "referenceIds": [
      "leg",
      "foot",
      "legmuscle",
      "ttumuscle"
    ]
  },
  "clinicalAnatomy": {
    "overview": "Distinguish the base, shaft and head of the great toe ray.",
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Tarsometatarsal joint",
        "description": "Anatomical relationship to Medial cuneiform. ",
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-2",
        "name": "Metatarsophalangeal joint",
        "description": "Anatomical relationship to Proximal phalanx of great toe. ",
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "referenceIds": [
      "leg",
      "foot",
      "legmuscle",
      "ttumuscle"
    ]
  },
  "radiologicalAnatomy": {
    "identificationPoints": [
      "Base: Proximal region articulating with tarsus. Visibility depends on modality and projection.",
      "Shaft: Central elongated portion. Visibility depends on modality and projection.",
      "Head: Rounded region articulating with proximal toe phalanx. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "leg",
      "foot",
      "legmuscle",
      "ttumuscle"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Metatarsal 1 in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Transmits load between the midfoot and great toe.",
      "Base: Proximal region articulating with tarsus.",
      "Shaft: Central elongated portion.",
      "Head: Rounded region articulating with proximal toe phalanx."
    ],
    "identificationTasks": [
      "base",
      "shaft",
      "head"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Metatarsal 1.",
      "Identify the Base."
    ],
    "flashcards": [
      {
        "question": "Identify Base on Metatarsal 1.",
        "answer": "Proximal region articulating with tarsus.",
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Shaft on Metatarsal 1.",
        "answer": "Central elongated portion.",
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Head on Metatarsal 1.",
        "answer": "Rounded region articulating with proximal toe phalanx.",
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "metatarsal-1-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Forefoot aligned with great toe?",
        "options": [
          "Metatarsal 2",
          "Metatarsal 3",
          "Metatarsal 4",
          "Metatarsal 1"
        ],
        "correctAnswer": "Metatarsal 1",
        "explanation": "Metatarsal 1: Transmits load between the midfoot and great toe.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "metatarsal-1-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Metatarsal 1, which landmark fits this description? Proximal region articulating with tarsus.",
        "options": [
          "Base",
          "Shaft",
          "Head",
          "Articular disc"
        ],
        "correctAnswer": "Base",
        "explanation": "Base: Proximal region articulating with tarsus.",
        "targetLandmarkIds": [
          "base"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "metatarsal-1-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Metatarsal 1, which landmark fits this description? Central elongated portion.",
        "options": [
          "Articular disc",
          "Shaft",
          "Base",
          "Head"
        ],
        "correctAnswer": "Shaft",
        "explanation": "Shaft: Central elongated portion.",
        "targetLandmarkIds": [
          "shaft"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "metatarsal-1-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Metatarsal 1, which landmark fits this description? Rounded region articulating with proximal toe phalanx.",
        "options": [
          "Shaft",
          "Articular disc",
          "Head",
          "Base"
        ],
        "correctAnswer": "Head",
        "explanation": "Head: Rounded region articulating with proximal toe phalanx.",
        "targetLandmarkIds": [
          "head"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "metatarsal-1-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Metatarsal 1 in the Tarsometatarsal joint?",
        "options": [
          "Intermediate cuneiform",
          "Lateral cuneiform",
          "Distal phalanx of great toe",
          "Medial cuneiform"
        ],
        "correctAnswer": "Medial cuneiform",
        "explanation": "Metatarsal 1 and Medial cuneiform have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "tarsal-medial-cuneiform"
        ],
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ]
  },
  "relationships": [
    {
      "id": "relation-tarsal-medial-cuneiform",
      "type": "articulates-with",
      "sourceStructureId": "metatarsal-1",
      "targetStructureId": "tarsal-medial-cuneiform",
      "targetStructureName": "Medial cuneiform",
      "targetSystem": "osteology",
      "description": "Selected contact: Tarsometatarsal joint.",
      "landmarkIds": [],
      "referenceIds": [
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-foot-digit-1-proximal",
      "type": "articulates-with",
      "sourceStructureId": "metatarsal-1",
      "targetStructureId": "foot-digit-1-proximal",
      "targetStructureName": "Proximal phalanx of great toe",
      "targetSystem": "osteology",
      "description": "Selected contact: Metatarsophalangeal joint.",
      "landmarkIds": [],
      "referenceIds": [
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "geometry": {
    "instances": {
      "metatarsal-1-right": {
        "structureId": "metatarsal-1-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "first_metatarsal_bone_r"
        ],
        "source": "MSK Map",
        "sourceVersion": "",
        "licence": "CC BY-SA 4.0",
        "attribution": "Existing project geometry: MSK Map; adapted from Z-Anatomy and BodyParts3D / DBCLS.",
        "coordinateSpace": "mesh-local",
        "units": null,
        "landmarks": {},
        "surfaces": {},
        "attachments": {},
        "geometryReviewStatus": "pending-review",
        "referenceIds": [],
        "notes": "Mapped identifier only; geometric scale, orientation and morphology have not been independently verified."
      },
      "metatarsal-1-left": {
        "structureId": "metatarsal-1-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "first_metatarsal_bone_l"
        ],
        "source": "MSK Map",
        "sourceVersion": "",
        "licence": "CC BY-SA 4.0",
        "attribution": "Existing project geometry: MSK Map; adapted from Z-Anatomy and BodyParts3D / DBCLS.",
        "coordinateSpace": "mesh-local",
        "units": null,
        "landmarks": {},
        "surfaces": {},
        "attachments": {},
        "geometryReviewStatus": "pending-review",
        "referenceIds": [],
        "notes": "Mapped identifier only; geometric scale, orientation and morphology have not been independently verified."
      }
    },
    "sourceLibraries": [
      {
        "name": "MSK Map",
        "role": "Existing project prototype geometry",
        "licence": "CC BY-SA 4.0"
      }
    ],
    "registrationStatus": "pending-review"
  },
  "references": [
    {
      "id": "leg",
      "type": "online-reference",
      "title": "OpenStax: Anatomy and Physiology 2e, 8.4 Bones of the Lower Limb",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/8-4-bones-of-the-lower-limb",
      "accessedAt": null,
      "notes": "Reference for review of original educational summary; record is not independently reviewed."
    },
    {
      "id": "foot",
      "type": "online-reference",
      "title": "StatPearls: Anatomy, Bony Pelvis and Lower Limb, Foot and Ankle",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://www.ncbi.nlm.nih.gov/books/NBK546698/",
      "accessedAt": null,
      "notes": "Reference for review of original educational summary; record is not independently reviewed."
    },
    {
      "id": "legmuscle",
      "type": "online-reference",
      "title": "OpenStax: Anatomy and Physiology 2e, 11.6 Appendicular Muscles of the Pelvic Girdle and Lower Limbs",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs",
      "accessedAt": null,
      "notes": "Reference for review of original educational summary; record is not independently reviewed."
    },
    {
      "id": "ttumuscle",
      "type": "online-reference",
      "title": "Texas Tech University Health Sciences Center El Paso: Muscles of the Lower Limb",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://anatomy.ttuhscep.edu/anatomytables/muscles_lowerlimb.html",
      "accessedAt": null,
      "notes": "Reference for review of original educational summary; record is not independently reviewed."
    },
    {
      "id": "histology",
      "type": "online-reference",
      "title": "OpenStax: Anatomy and Physiology 2e, 6.3 Bone Structure",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/6-3-bone-structure",
      "accessedAt": null,
      "notes": "Reference for review of original educational summary; record is not independently reviewed."
    }
  ],
  "metadata": {
    "contentVersion": "0.1.0",
    "language": "en",
    "author": "NOTAGOODPHYSIO draft content",
    "reviewStatus": "pending-review",
    "limitations": [
      "Original concise educational draft; selected anatomical relationships, not an exhaustive academic record.",
      "Reference links are provided for expert review. No review or publication approval is asserted.",
      "Unprovided blood supply, detailed ossification, measurements, clinical conditions, image assets and model-local coordinates remain incomplete.",
      "The mapped geometry is inherited from the project and is not anatomically verified."
    ],
    "changeLog": [
      {
        "version": "0.1.0",
        "description": "Initial academic foundation in the 118-record batch."
      }
    ]
  }
})
