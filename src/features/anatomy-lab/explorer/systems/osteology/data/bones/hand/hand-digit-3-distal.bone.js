// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "hand-digit-3-distal",
    "name": "Distal phalanx of middle finger",
    "boneType": "long",
    "division": "appendicular",
    "region": "Hand digits",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "hand-digit-3-distal-right",
      "hand-digit-3-distal-left"
    ]
  },
  "summary": "Terminal digital bone supporting the fingertip.",
  "generalAnatomy": {
    "overview": "Terminal digital bone supporting the fingertip.",
    "location": "Hand, middle finger, distal segment",
    "classification": "Long bone",
    "parts": [
      "Base",
      "Shaft",
      "Distal tuft"
    ],
    "functions": [
      "Terminal digital bone supporting the fingertip."
    ],
    "referenceIds": [
      "arm",
      "armmuscle"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Hand, middle finger, distal segment",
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
      "region": "Distal phalanx of middle finger",
      "description": "Proximal joint region facing the middle phalanx.",
      "anatomicalLocation": "Proximal joint region facing the middle phalanx.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-interphalangeal-collateral-ligaments-1",
        "attachment-flexor-digitorum-profundus-2"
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
      "region": "Distal phalanx of middle finger",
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
      "id": "distal-tuft",
      "name": "Distal tuft",
      "latinName": "",
      "synonyms": [],
      "type": "tuberosity",
      "region": "Distal phalanx of middle finger",
      "description": "Expanded terminal region beneath the digital tip.",
      "anatomicalLocation": "Expanded terminal region beneath the digital tip.",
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
        "description": "Proximal joint region facing the middle phalanx.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "base"
        ],
        "attachmentIds": [
          "attachment-interphalangeal-collateral-ligaments-1",
          "attachment-flexor-digitorum-profundus-2"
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
  "muscularAttachments": [
    {
      "id": "attachment-flexor-digitorum-profundus-2",
      "name": "Flexor digitorum profundus",
      "type": "muscle-insertion",
      "relatedStructureId": "",
      "relatedStructureName": "Flexor digitorum profundus",
      "boneRegion": "Base",
      "landmarkIds": [
        "base"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Flexor tendon inserts on the palmar base of the distal phalanx.",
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
  "ligamentousAttachments": [
    {
      "id": "attachment-interphalangeal-collateral-ligaments-1",
      "name": "Interphalangeal collateral ligaments",
      "type": "ligament",
      "relatedStructureId": "",
      "relatedStructureName": "Interphalangeal collateral ligaments",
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
      "id": "joint-distal-interphalangeal-joint-1",
      "jointId": "",
      "jointName": "Distal interphalangeal joint",
      "articulatingBoneIds": [
        "hand-digit-3-distal",
        "hand-digit-3-middle"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "hinge",
      "description": "Selected anatomical contact with Middle phalanx of middle finger.",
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
    "overview": "Terminal digital bone supporting the fingertip.",
    "mechanicalFunctions": [
      "Terminal digital bone supporting the fingertip."
    ],
    "movementRelationships": [
      "Distal interphalangeal joint: Selected anatomical contact with Middle phalanx of middle finger."
    ],
    "referenceIds": [
      "arm",
      "armmuscle"
    ]
  },
  "clinicalAnatomy": {
    "overview": "Distinguish this distal phalanx of the middle finger from its neighbouring digital segments and joint levels.",
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Distal interphalangeal joint",
        "description": "Anatomical relationship to Middle phalanx of middle finger. ",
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
      "Base: Proximal joint region facing the middle phalanx. Visibility depends on modality and projection.",
      "Shaft: Central portion of this phalanx. Visibility depends on modality and projection.",
      "Distal tuft: Expanded terminal region beneath the digital tip. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "arm",
      "armmuscle"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Distal phalanx of middle finger in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Terminal digital bone supporting the fingertip.",
      "Base: Proximal joint region facing the middle phalanx.",
      "Shaft: Central portion of this phalanx.",
      "Distal tuft: Expanded terminal region beneath the digital tip."
    ],
    "identificationTasks": [
      "base",
      "shaft",
      "distal-tuft"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Distal phalanx of middle finger.",
      "Identify the Base."
    ],
    "flashcards": [
      {
        "question": "Identify Base on Distal phalanx of middle finger.",
        "answer": "Proximal joint region facing the middle phalanx.",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Shaft on Distal phalanx of middle finger.",
        "answer": "Central portion of this phalanx.",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Distal tuft on Distal phalanx of middle finger.",
        "answer": "Expanded terminal region beneath the digital tip.",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "hand-digit-3-distal-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Hand, middle finger, distal segment?",
        "options": [
          "Distal phalanx of thumb",
          "Proximal phalanx of index finger",
          "Distal phalanx of middle finger",
          "Proximal phalanx of thumb"
        ],
        "correctAnswer": "Distal phalanx of middle finger",
        "explanation": "Distal phalanx of middle finger: Terminal digital bone supporting the fingertip.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "hand-digit-3-distal-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Distal phalanx of middle finger, which landmark fits this description? Proximal joint region facing the middle phalanx.",
        "options": [
          "Shaft",
          "Distal tuft",
          "Articular disc",
          "Base"
        ],
        "correctAnswer": "Base",
        "explanation": "Base: Proximal joint region facing the middle phalanx.",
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
        "id": "hand-digit-3-distal-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Distal phalanx of middle finger, which landmark fits this description? Central portion of this phalanx.",
        "options": [
          "Shaft",
          "Base",
          "Distal tuft",
          "Articular disc"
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
        "id": "hand-digit-3-distal-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Distal phalanx of middle finger, which landmark fits this description? Expanded terminal region beneath the digital tip.",
        "options": [
          "Articular disc",
          "Distal tuft",
          "Base",
          "Shaft"
        ],
        "correctAnswer": "Distal tuft",
        "explanation": "Distal tuft: Expanded terminal region beneath the digital tip.",
        "targetLandmarkIds": [
          "distal-tuft"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "hand-digit-3-distal-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Distal phalanx of middle finger in the Distal interphalangeal joint?",
        "options": [
          "Cuboid",
          "Medial cuneiform",
          "Middle phalanx of middle finger",
          "Navicular"
        ],
        "correctAnswer": "Middle phalanx of middle finger",
        "explanation": "Distal phalanx of middle finger and Middle phalanx of middle finger have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "hand-digit-3-middle"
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
      "id": "relation-hand-digit-3-middle",
      "type": "articulates-with",
      "sourceStructureId": "hand-digit-3-distal",
      "targetStructureId": "hand-digit-3-middle",
      "targetStructureName": "Middle phalanx of middle finger",
      "targetSystem": "osteology",
      "description": "Selected contact: Distal interphalangeal joint.",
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
      "hand-digit-3-distal-right": {
        "structureId": "hand-digit-3-distal-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "distal_phalanx_of_third_finger_of_hand_r"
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
      "hand-digit-3-distal-left": {
        "structureId": "hand-digit-3-distal-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "distal_phalanx_of_third_finger_of_hand_l"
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
