// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "metacarpal-3",
    "name": "Metacarpal 3",
    "boneType": "long",
    "division": "appendicular",
    "region": "Metacarpus",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "metacarpal-3-right",
      "metacarpal-3-left"
    ]
  },
  "summary": "Connects the carpus to the middle finger and provides a lever for hand function.",
  "generalAnatomy": {
    "overview": "Connects the carpus to the middle finger and provides a lever for hand function.",
    "location": "Palm, aligned with the middle finger",
    "classification": "Long bone",
    "parts": [
      "Base",
      "Shaft",
      "Head"
    ],
    "functions": [
      "Connects the carpus to the middle finger and provides a lever for hand function."
    ],
    "referenceIds": [
      "arm",
      "armmuscle"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Palm, aligned with the middle finger",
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
      "region": "Metacarpal 3",
      "description": "Proximal region meeting the carpus.",
      "anatomicalLocation": "Proximal region meeting the carpus.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-extensor-carpi-radialis-brevis-2"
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
      "region": "Metacarpal 3",
      "description": "Elongated middle portion.",
      "anatomicalLocation": "Elongated middle portion.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-dorsal-interossei-3"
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
      "id": "head",
      "name": "Head",
      "latinName": "",
      "synonyms": [],
      "type": "head",
      "region": "Metacarpal 3",
      "description": "Rounded distal joint region facing the proximal phalanx.",
      "anatomicalLocation": "Rounded distal joint region facing the proximal phalanx.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-metacarpophalangeal-collateral-ligament-complex-1"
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
    }
  ],
  "surfacesAndBorders": {
    "surfaces": [
      {
        "id": "surface-base",
        "name": "Base",
        "type": "surface",
        "description": "Proximal region meeting the carpus.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "base"
        ],
        "attachmentIds": [
          "attachment-extensor-carpi-radialis-brevis-2"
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
        "description": "Elongated middle portion.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "shaft"
        ],
        "attachmentIds": [
          "attachment-dorsal-interossei-3"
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
      }
    ],
    "borders": [],
    "articularSurfaces": []
  },
  "muscularAttachments": [
    {
      "id": "attachment-extensor-carpi-radialis-brevis-2",
      "name": "Extensor carpi radialis brevis",
      "type": "muscle-insertion",
      "relatedStructureId": "",
      "relatedStructureName": "Extensor carpi radialis brevis",
      "boneRegion": "Base",
      "landmarkIds": [
        "base"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Attaches to the dorsal base of third metacarpal.",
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
    },
    {
      "id": "attachment-dorsal-interossei-3",
      "name": "Dorsal interossei",
      "type": "muscle-origin",
      "relatedStructureId": "",
      "relatedStructureName": "Dorsal interossei",
      "boneRegion": "Shaft",
      "landmarkIds": [
        "shaft"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Part of the origin from adjacent metacarpal surfaces.",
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
      "id": "attachment-metacarpophalangeal-collateral-ligament-complex-1",
      "name": "Metacarpophalangeal collateral ligament complex",
      "type": "ligament",
      "relatedStructureId": "",
      "relatedStructureName": "Metacarpophalangeal collateral ligament complex",
      "boneRegion": "Head",
      "landmarkIds": [
        "head"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Supports the joint at the distal end of the metacarpal.",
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
      "id": "joint-carpometacarpal-joint-1",
      "jointId": "",
      "jointName": "Carpometacarpal joint",
      "articulatingBoneIds": [
        "metacarpal-3",
        "carpal-capitate"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Capitate.",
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
      "id": "joint-metacarpophalangeal-joint-2",
      "jointId": "",
      "jointName": "Metacarpophalangeal joint",
      "articulatingBoneIds": [
        "metacarpal-3",
        "hand-digit-3-proximal"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "condyloid",
      "description": "Selected anatomical contact with Proximal phalanx of middle finger.",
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
    "overview": "Connects the carpus to the middle finger and provides a lever for hand function.",
    "mechanicalFunctions": [
      "Connects the carpus to the middle finger and provides a lever for hand function."
    ],
    "movementRelationships": [
      "Carpometacarpal joint: Selected anatomical contact with Capitate.",
      "Metacarpophalangeal joint: Selected anatomical contact with Proximal phalanx of middle finger."
    ],
    "referenceIds": [
      "arm",
      "armmuscle"
    ]
  },
  "clinicalAnatomy": {
    "overview": "The base, shaft and head distinguish the metacarpal levels of the middle finger.",
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Carpometacarpal joint",
        "description": "Anatomical relationship to Capitate. ",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-2",
        "name": "Metacarpophalangeal joint",
        "description": "Anatomical relationship to Proximal phalanx of middle finger. ",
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
      "Base: Proximal region meeting the carpus. Visibility depends on modality and projection.",
      "Shaft: Elongated middle portion. Visibility depends on modality and projection.",
      "Head: Rounded distal joint region facing the proximal phalanx. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "arm",
      "armmuscle"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Metacarpal 3 in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Connects the carpus to the middle finger and provides a lever for hand function.",
      "Base: Proximal region meeting the carpus.",
      "Shaft: Elongated middle portion.",
      "Head: Rounded distal joint region facing the proximal phalanx."
    ],
    "identificationTasks": [
      "base",
      "shaft",
      "head"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Metacarpal 3.",
      "Identify the Base."
    ],
    "flashcards": [
      {
        "question": "Identify Base on Metacarpal 3.",
        "answer": "Proximal region meeting the carpus.",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Shaft on Metacarpal 3.",
        "answer": "Elongated middle portion.",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Head on Metacarpal 3.",
        "answer": "Rounded distal joint region facing the proximal phalanx.",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "metacarpal-3-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Palm, aligned with the middle finger?",
        "options": [
          "Metacarpal 3",
          "Metacarpal 1",
          "Metacarpal 2",
          "Metacarpal 4"
        ],
        "correctAnswer": "Metacarpal 3",
        "explanation": "Metacarpal 3: Connects the carpus to the middle finger and provides a lever for hand function.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "metacarpal-3-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Metacarpal 3, which landmark fits this description? Proximal region meeting the carpus.",
        "options": [
          "Articular disc",
          "Base",
          "Shaft",
          "Head"
        ],
        "correctAnswer": "Base",
        "explanation": "Base: Proximal region meeting the carpus.",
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
        "id": "metacarpal-3-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Metacarpal 3, which landmark fits this description? Elongated middle portion.",
        "options": [
          "Head",
          "Articular disc",
          "Shaft",
          "Base"
        ],
        "correctAnswer": "Shaft",
        "explanation": "Shaft: Elongated middle portion.",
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
        "id": "metacarpal-3-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Metacarpal 3, which landmark fits this description? Rounded distal joint region facing the proximal phalanx.",
        "options": [
          "Base",
          "Shaft",
          "Articular disc",
          "Head"
        ],
        "correctAnswer": "Head",
        "explanation": "Head: Rounded distal joint region facing the proximal phalanx.",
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
        "id": "metacarpal-3-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Metacarpal 3 in the Carpometacarpal joint?",
        "options": [
          "Capitate",
          "Proximal phalanx of index finger",
          "Middle phalanx of index finger",
          "Distal phalanx of index finger"
        ],
        "correctAnswer": "Capitate",
        "explanation": "Metacarpal 3 and Capitate have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "carpal-capitate"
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
      "id": "relation-carpal-capitate",
      "type": "articulates-with",
      "sourceStructureId": "metacarpal-3",
      "targetStructureId": "carpal-capitate",
      "targetStructureName": "Capitate",
      "targetSystem": "osteology",
      "description": "Selected contact: Carpometacarpal joint.",
      "landmarkIds": [],
      "referenceIds": [
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-hand-digit-3-proximal",
      "type": "articulates-with",
      "sourceStructureId": "metacarpal-3",
      "targetStructureId": "hand-digit-3-proximal",
      "targetStructureName": "Proximal phalanx of middle finger",
      "targetSystem": "osteology",
      "description": "Selected contact: Metacarpophalangeal joint.",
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
      "metacarpal-3-right": {
        "structureId": "metacarpal-3-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "third_metacarpal_bone_r"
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
      "metacarpal-3-left": {
        "structureId": "metacarpal-3-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "third_metacarpal_bone_l"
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
