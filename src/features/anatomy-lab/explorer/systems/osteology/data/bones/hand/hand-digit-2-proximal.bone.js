// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "hand-digit-2-proximal",
    "name": "Proximal phalanx of index finger",
    "boneType": "long",
    "division": "appendicular",
    "region": "Hand digits",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "hand-digit-2-proximal-right",
      "hand-digit-2-proximal-left"
    ]
  },
  "summary": "Digital lever linking adjacent segments of the index finger.",
  "generalAnatomy": {
    "overview": "Digital lever linking adjacent segments of the index finger.",
    "location": "Hand, index finger, proximal segment",
    "classification": "Long bone",
    "parts": [
      "Base",
      "Shaft",
      "Head"
    ],
    "functions": [
      "Digital lever linking adjacent segments of the index finger."
    ],
    "referenceIds": [
      "arm",
      "armmuscle"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Hand, index finger, proximal segment",
    "referenceIds": [
      "arm",
      "armmuscle"
    ]
  },
  "landmarks": [
    {
      "id": "base",
      "name": "Base",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Proximal phalanx of index finger",
      "description": "Proximal joint region facing metacarpal.",
      "anatomicalLocation": "Proximal joint region facing metacarpal.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-metacarpophalangeal-joint-collateral-ligaments-1"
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
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "shaft",
      "name": "Shaft",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Proximal phalanx of index finger",
      "description": "Central portion of this phalanx.",
      "anatomicalLocation": "Central portion of this phalanx.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [],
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
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "head",
      "name": "Head",
      "latinName": "",
      "synonyms": [],
      "type": "head",
      "region": "Proximal phalanx of index finger",
      "description": "Distal articular region facing the middle phalanx.",
      "anatomicalLocation": "Distal articular region facing the middle phalanx.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [],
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
        "arm",
        "armmuscle"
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
        "description": "Proximal joint region facing metacarpal.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "base"
        ],
        "attachmentIds": [
          "attachment-metacarpophalangeal-joint-collateral-ligaments-1"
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
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "surface-shaft",
        "name": "Shaft",
        "type": "surface",
        "description": "Central portion of this phalanx.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "shaft"
        ],
        "attachmentIds": [],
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
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "borders": [],
    "articularSurfaces": []
  },
  "muscularAttachments": [],
  "ligamentousAttachments": [
    {
      "id": "attachment-metacarpophalangeal-joint-collateral-ligaments-1",
      "name": "Metacarpophalangeal joint collateral ligaments",
      "type": "ligament",
      "relatedStructureId": "",
      "relatedStructureName": "Metacarpophalangeal joint collateral ligaments",
      "boneRegion": "Base",
      "landmarkIds": [
        "base"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Support the joint at the proximal end of this phalanx.",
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
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "capsularAttachments": [],
  "otherAttachments": [],
  "articulations": [
    {
      "id": "joint-metacarpophalangeal-joint-1",
      "jointId": "",
      "jointName": "Metacarpophalangeal joint",
      "articulatingBoneIds": [
        "hand-digit-2-proximal",
        "metacarpal-2"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "condyloid",
      "description": "Selected anatomical contact with Metacarpal 2.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-proximal-interphalangeal-joint-2",
      "jointId": "",
      "jointName": "Proximal interphalangeal joint",
      "articulatingBoneIds": [
        "hand-digit-2-proximal",
        "hand-digit-2-middle"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "hinge",
      "description": "Selected anatomical contact with Middle phalanx of index finger.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "arm",
        "armmuscle"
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
    "overview": "Digital lever linking adjacent segments of the index finger.",
    "mechanicalFunctions": [
      "Digital lever linking adjacent segments of the index finger."
    ],
    "movementRelationships": [
      "Metacarpophalangeal joint: Selected anatomical contact with Metacarpal 2.",
      "Proximal interphalangeal joint: Selected anatomical contact with Middle phalanx of index finger."
    ],
    "referenceIds": [
      "arm",
      "armmuscle"
    ]
  },
  "clinicalAnatomy": {
    "overview": "Distinguish this proximal phalanx of the index finger from its neighbouring digital segments and joint levels.",
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Metacarpophalangeal joint",
        "description": "Anatomical relationship to Metacarpal 2. ",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-2",
        "name": "Proximal interphalangeal joint",
        "description": "Anatomical relationship to Middle phalanx of index finger. ",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "referenceIds": [
      "arm",
      "armmuscle"
    ]
  },
  "radiologicalAnatomy": {
    "identificationPoints": [
      "Base: Proximal joint region facing metacarpal. Visibility depends on modality and projection.",
      "Shaft: Central portion of this phalanx. Visibility depends on modality and projection.",
      "Head: Distal articular region facing the middle phalanx. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "arm",
      "armmuscle"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Proximal phalanx of index finger in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Digital lever linking adjacent segments of the index finger.",
      "Base: Proximal joint region facing metacarpal.",
      "Shaft: Central portion of this phalanx.",
      "Head: Distal articular region facing the middle phalanx."
    ],
    "identificationTasks": [
      "base",
      "shaft",
      "head"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Proximal phalanx of index finger.",
      "Identify the Base."
    ],
    "flashcards": [
      {
        "question": "Identify Base on Proximal phalanx of index finger.",
        "answer": "Proximal joint region facing metacarpal.",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Shaft on Proximal phalanx of index finger.",
        "answer": "Central portion of this phalanx.",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Head on Proximal phalanx of index finger.",
        "answer": "Distal articular region facing the middle phalanx.",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "hand-digit-2-proximal-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Hand, index finger, proximal segment?",
        "options": [
          "Middle phalanx of index finger",
          "Proximal phalanx of index finger",
          "Proximal phalanx of thumb",
          "Distal phalanx of thumb"
        ],
        "correctAnswer": "Proximal phalanx of index finger",
        "explanation": "Proximal phalanx of index finger: Digital lever linking adjacent segments of the index finger.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "hand-digit-2-proximal-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Proximal phalanx of index finger, which landmark fits this description? Proximal joint region facing metacarpal.",
        "options": [
          "Head",
          "Articular disc",
          "Base",
          "Shaft"
        ],
        "correctAnswer": "Base",
        "explanation": "Base: Proximal joint region facing metacarpal.",
        "targetLandmarkIds": [
          "base"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "hand-digit-2-proximal-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Proximal phalanx of index finger, which landmark fits this description? Central portion of this phalanx.",
        "options": [
          "Base",
          "Head",
          "Articular disc",
          "Shaft"
        ],
        "correctAnswer": "Shaft",
        "explanation": "Shaft: Central portion of this phalanx.",
        "targetLandmarkIds": [
          "shaft"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "hand-digit-2-proximal-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Proximal phalanx of index finger, which landmark fits this description? Distal articular region facing the middle phalanx.",
        "options": [
          "Head",
          "Base",
          "Shaft",
          "Articular disc"
        ],
        "correctAnswer": "Head",
        "explanation": "Head: Distal articular region facing the middle phalanx.",
        "targetLandmarkIds": [
          "head"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "hand-digit-2-proximal-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Proximal phalanx of index finger in the Metacarpophalangeal joint?",
        "options": [
          "Fibula",
          "Metacarpal 2",
          "Patella",
          "Tibia"
        ],
        "correctAnswer": "Metacarpal 2",
        "explanation": "Proximal phalanx of index finger and Metacarpal 2 have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "metacarpal-2"
        ],
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ]
  },
  "relationships": [
    {
      "id": "relation-metacarpal-2",
      "type": "articulates-with",
      "sourceStructureId": "hand-digit-2-proximal",
      "targetStructureId": "metacarpal-2",
      "targetStructureName": "Metacarpal 2",
      "targetSystem": "osteology",
      "description": "Selected contact: Metacarpophalangeal joint.",
      "landmarkIds": [],
      "referenceIds": [
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-hand-digit-2-middle",
      "type": "articulates-with",
      "sourceStructureId": "hand-digit-2-proximal",
      "targetStructureId": "hand-digit-2-middle",
      "targetStructureName": "Middle phalanx of index finger",
      "targetSystem": "osteology",
      "description": "Selected contact: Proximal interphalangeal joint.",
      "landmarkIds": [],
      "referenceIds": [
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "geometry": {
    "instances": {
      "hand-digit-2-proximal-right": {
        "structureId": "hand-digit-2-proximal-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "proximal_phalanx_of_second_finger_of_hand_r"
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
      "hand-digit-2-proximal-left": {
        "structureId": "hand-digit-2-proximal-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "proximal_phalanx_of_second_finger_of_hand_l"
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
      "id": "arm",
      "type": "online-reference",
      "title": "OpenStax: Anatomy and Physiology 2e, 8.2 Bones of the Upper Limb",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/8-2-bones-of-the-upper-limb",
      "accessedAt": null,
      "notes": "Reference for review of original educational summary; record is not independently reviewed."
    },
    {
      "id": "armmuscle",
      "type": "online-reference",
      "title": "OpenStax: Anatomy and Physiology 2e, 11.5 Muscles of the Pectoral Girdle and Upper Limbs",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs",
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
