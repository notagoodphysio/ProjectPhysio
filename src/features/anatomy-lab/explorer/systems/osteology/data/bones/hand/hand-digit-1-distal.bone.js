// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "hand-digit-1-distal",
    "name": "Distal phalanx of thumb",
    "boneType": "long",
    "division": "appendicular",
    "region": "Hand digits",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "hand-digit-1-distal-right",
      "hand-digit-1-distal-left"
    ]
  },
  "summary": "Terminal digital bone supporting the fingertip.",
  "generalAnatomy": {
    "overview": "Terminal digital bone supporting the fingertip.",
    "location": "Hand, thumb, distal segment",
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
    "anatomicalPosition": "Hand, thumb, distal segment",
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
      "region": "Distal phalanx of thumb",
      "description": "Proximal joint region facing the proximal phalanx.",
      "anatomicalLocation": "Proximal joint region facing the proximal phalanx.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-interphalangeal-collateral-ligaments-1",
        "attachment-flexor-pollicis-longus-2"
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
      "region": "Distal phalanx of thumb",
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
      "region": "Distal phalanx of thumb",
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
        "description": "Proximal joint region facing the proximal phalanx.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "base"
        ],
        "attachmentIds": [
          "attachment-interphalangeal-collateral-ligaments-1",
          "attachment-flexor-pollicis-longus-2"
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
      "id": "attachment-flexor-pollicis-longus-2",
      "name": "Flexor pollicis longus",
      "type": "muscle-insertion",
      "relatedStructureId": "",
      "relatedStructureName": "Flexor pollicis longus",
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
      "id": "joint-interphalangeal-joint-1",
      "jointId": "",
      "jointName": "Interphalangeal joint",
      "articulatingBoneIds": [
        "hand-digit-1-distal",
        "hand-digit-1-proximal"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "hinge",
      "description": "Selected anatomical contact with Proximal phalanx of thumb.",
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
      "Interphalangeal joint: Selected anatomical contact with Proximal phalanx of thumb."
    ],
    "referenceIds": [
      "arm",
      "armmuscle"
    ]
  },
  "clinicalAnatomy": {
    "overview": "Distinguish this distal phalanx of the thumb from its neighbouring digital segments and joint levels.",
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Interphalangeal joint",
        "description": "Anatomical relationship to Proximal phalanx of thumb. ",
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
      "Base: Proximal joint region facing the proximal phalanx. Visibility depends on modality and projection.",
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
      "Identify Distal phalanx of thumb in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Terminal digital bone supporting the fingertip.",
      "Base: Proximal joint region facing the proximal phalanx.",
      "Shaft: Central portion of this phalanx.",
      "Distal tuft: Expanded terminal region beneath the digital tip."
    ],
    "identificationTasks": [
      "base",
      "shaft",
      "distal-tuft"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Distal phalanx of thumb.",
      "Identify the Base."
    ],
    "flashcards": [
      {
        "question": "Identify Base on Distal phalanx of thumb.",
        "answer": "Proximal joint region facing the proximal phalanx.",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Shaft on Distal phalanx of thumb.",
        "answer": "Central portion of this phalanx.",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Distal tuft on Distal phalanx of thumb.",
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
        "id": "hand-digit-1-distal-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Hand, thumb, distal segment?",
        "options": [
          "Distal phalanx of thumb",
          "Proximal phalanx of thumb",
          "Proximal phalanx of index finger",
          "Middle phalanx of index finger"
        ],
        "correctAnswer": "Distal phalanx of thumb",
        "explanation": "Distal phalanx of thumb: Terminal digital bone supporting the fingertip.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "hand-digit-1-distal-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Distal phalanx of thumb, which landmark fits this description? Proximal joint region facing the proximal phalanx.",
        "options": [
          "Articular disc",
          "Base",
          "Shaft",
          "Distal tuft"
        ],
        "correctAnswer": "Base",
        "explanation": "Base: Proximal joint region facing the proximal phalanx.",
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
        "id": "hand-digit-1-distal-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Distal phalanx of thumb, which landmark fits this description? Central portion of this phalanx.",
        "options": [
          "Distal tuft",
          "Articular disc",
          "Shaft",
          "Base"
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
        "id": "hand-digit-1-distal-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Distal phalanx of thumb, which landmark fits this description? Expanded terminal region beneath the digital tip.",
        "options": [
          "Base",
          "Shaft",
          "Articular disc",
          "Distal tuft"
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
        "id": "hand-digit-1-distal-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Distal phalanx of thumb in the Interphalangeal joint?",
        "options": [
          "Proximal phalanx of thumb",
          "Femur",
          "Patella",
          "Tibia"
        ],
        "correctAnswer": "Proximal phalanx of thumb",
        "explanation": "Distal phalanx of thumb and Proximal phalanx of thumb have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "hand-digit-1-proximal"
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
      "id": "relation-hand-digit-1-proximal",
      "type": "articulates-with",
      "sourceStructureId": "hand-digit-1-distal",
      "targetStructureId": "hand-digit-1-proximal",
      "targetStructureName": "Proximal phalanx of thumb",
      "targetSystem": "osteology",
      "description": "Selected contact: Interphalangeal joint.",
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
      "hand-digit-1-distal-right": {
        "structureId": "hand-digit-1-distal-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "distal_phalanx_of_first_finger_of_hand_r"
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
      "hand-digit-1-distal-left": {
        "structureId": "hand-digit-1-distal-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "distal_phalanx_of_first_finger_of_hand_l"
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
