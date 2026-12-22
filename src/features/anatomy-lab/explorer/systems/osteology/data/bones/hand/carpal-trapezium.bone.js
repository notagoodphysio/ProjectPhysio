// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "carpal-trapezium",
    "name": "Trapezium",
    "boneType": "short",
    "division": "appendicular",
    "region": "Carpus",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "carpal-trapezium-right",
      "carpal-trapezium-left"
    ]
  },
  "summary": "Provides the saddle-shaped thumb carpometacarpal articulation.",
  "generalAnatomy": {
    "overview": "Provides the saddle-shaped thumb carpometacarpal articulation.",
    "location": "Radial distal carpal row at thumb base",
    "classification": "Short bone",
    "parts": [
      "Thumb articular facet",
      "Trapezium tubercle",
      "Proximal facet"
    ],
    "functions": [
      "Provides the saddle-shaped thumb carpometacarpal articulation."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Radial distal carpal row at thumb base",
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "landmarks": [
    {
      "id": "thumb-articular-facet",
      "name": "Thumb articular facet",
      "latinName": "",
      "synonyms": [],
      "type": "facet",
      "region": "Trapezium",
      "description": "Saddle-shaped surface for first metacarpal.",
      "anatomicalLocation": "Saddle-shaped surface for first metacarpal.",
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
        "carpal",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "trapezium-tubercle",
      "name": "Trapezium tubercle",
      "latinName": "",
      "synonyms": [],
      "type": "tubercle",
      "region": "Trapezium",
      "description": "Palmar ridge associated with flexor retinaculum.",
      "anatomicalLocation": "Palmar ridge associated with flexor retinaculum.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-flexor-retinaculum-1"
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
        "carpal",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "proximal-facet",
      "name": "Proximal facet",
      "latinName": "",
      "synonyms": [],
      "type": "facet",
      "region": "Trapezium",
      "description": "Surface facing scaphoid.",
      "anatomicalLocation": "Surface facing scaphoid.",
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
        "carpal",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "surfacesAndBorders": {
    "surfaces": [],
    "borders": [],
    "articularSurfaces": [
      {
        "id": "surface-thumb-articular-facet",
        "name": "Thumb articular facet",
        "type": "facet",
        "description": "Saddle-shaped surface for first metacarpal.",
        "anatomicalLocation": "",
        "isArticular": true,
        "landmarkIds": [
          "thumb-articular-facet"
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
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "surface-proximal-facet",
        "name": "Proximal facet",
        "type": "facet",
        "description": "Surface facing scaphoid.",
        "anatomicalLocation": "",
        "isArticular": true,
        "landmarkIds": [
          "proximal-facet"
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
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ]
  },
  "muscularAttachments": [],
  "ligamentousAttachments": [
    {
      "id": "attachment-flexor-retinaculum-1",
      "name": "Flexor retinaculum",
      "type": "ligament",
      "relatedStructureId": "",
      "relatedStructureName": "Flexor retinaculum",
      "boneRegion": "Trapezium tubercle",
      "landmarkIds": [
        "trapezium-tubercle"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Radial distal attachment.",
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
        "carpal",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "capsularAttachments": [],
  "otherAttachments": [],
  "articulations": [
    {
      "id": "joint-intercarpal-joint-1",
      "jointId": "",
      "jointName": "Intercarpal joint",
      "articulatingBoneIds": [
        "carpal-trapezium",
        "carpal-scaphoid"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Scaphoid.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "arm",
        "carpal",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-intercarpal-joint-2",
      "jointId": "",
      "jointName": "Intercarpal joint",
      "articulatingBoneIds": [
        "carpal-trapezium",
        "carpal-trapezoid"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Trapezoid.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "arm",
        "carpal",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-first-carpometacarpal-joint-3",
      "jointId": "",
      "jointName": "First carpometacarpal joint",
      "articulatingBoneIds": [
        "carpal-trapezium",
        "metacarpal-1"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "saddle",
      "description": "Selected anatomical contact with Metacarpal 1.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "arm",
        "carpal",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-carpometacarpal-joint-4",
      "jointId": "",
      "jointName": "Carpometacarpal joint",
      "articulatingBoneIds": [
        "carpal-trapezium",
        "metacarpal-2"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Metacarpal 2.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "arm",
        "carpal",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "internalArchitecture": {
    "overview": "Bone contains cortical and trabecular tissue in proportions that vary by site and morphology. No specimen-specific section measurements are supplied.",
    "referenceIds": [
      "histology"
    ]
  },
  "biomechanics": {
    "overview": "Provides the saddle-shaped thumb carpometacarpal articulation.",
    "mechanicalFunctions": [
      "Provides the saddle-shaped thumb carpometacarpal articulation."
    ],
    "movementRelationships": [
      "Intercarpal joint: Selected anatomical contact with Scaphoid.",
      "Intercarpal joint: Selected anatomical contact with Trapezoid.",
      "First carpometacarpal joint: Selected anatomical contact with Metacarpal 1.",
      "Carpometacarpal joint: Selected anatomical contact with Metacarpal 2."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "clinicalAnatomy": {
    "overview": "Locate the trapezium within the carpal row and distinguish its selected joint surfaces from adjacent wrist bones.",
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Intercarpal joint",
        "description": "Anatomical relationship to Scaphoid. ",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-2",
        "name": "Intercarpal joint",
        "description": "Anatomical relationship to Trapezoid. ",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-3",
        "name": "First carpometacarpal joint",
        "description": "Anatomical relationship to Metacarpal 1. ",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "radiologicalAnatomy": {
    "identificationPoints": [
      "Thumb articular facet: Saddle-shaped surface for first metacarpal. Visibility depends on modality and projection.",
      "Trapezium tubercle: Palmar ridge associated with flexor retinaculum. Visibility depends on modality and projection.",
      "Proximal facet: Surface facing scaphoid. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Trapezium in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Provides the saddle-shaped thumb carpometacarpal articulation.",
      "Thumb articular facet: Saddle-shaped surface for first metacarpal.",
      "Trapezium tubercle: Palmar ridge associated with flexor retinaculum.",
      "Proximal facet: Surface facing scaphoid."
    ],
    "identificationTasks": [
      "thumb-articular-facet",
      "trapezium-tubercle",
      "proximal-facet"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Trapezium.",
      "Identify the Thumb articular facet."
    ],
    "flashcards": [
      {
        "question": "Identify Thumb articular facet on Trapezium.",
        "answer": "Saddle-shaped surface for first metacarpal.",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Trapezium tubercle on Trapezium.",
        "answer": "Palmar ridge associated with flexor retinaculum.",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Proximal facet on Trapezium.",
        "answer": "Surface facing scaphoid.",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "carpal-trapezium-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Radial distal carpal row at thumb base?",
        "options": [
          "Lunate",
          "Triquetrum",
          "Trapezium",
          "Scaphoid"
        ],
        "correctAnswer": "Trapezium",
        "explanation": "Trapezium: Provides the saddle-shaped thumb carpometacarpal articulation.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "carpal-trapezium-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Trapezium, which landmark fits this description? Saddle-shaped surface for first metacarpal.",
        "options": [
          "Trapezium tubercle",
          "Proximal facet",
          "Articular disc",
          "Thumb articular facet"
        ],
        "correctAnswer": "Thumb articular facet",
        "explanation": "Thumb articular facet: Saddle-shaped surface for first metacarpal.",
        "targetLandmarkIds": [
          "thumb-articular-facet"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "carpal-trapezium-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Trapezium, which landmark fits this description? Palmar ridge associated with flexor retinaculum.",
        "options": [
          "Trapezium tubercle",
          "Thumb articular facet",
          "Proximal facet",
          "Articular disc"
        ],
        "correctAnswer": "Trapezium tubercle",
        "explanation": "Trapezium tubercle: Palmar ridge associated with flexor retinaculum.",
        "targetLandmarkIds": [
          "trapezium-tubercle"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "carpal-trapezium-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Trapezium, which landmark fits this description? Surface facing scaphoid.",
        "options": [
          "Articular disc",
          "Proximal facet",
          "Thumb articular facet",
          "Trapezium tubercle"
        ],
        "correctAnswer": "Proximal facet",
        "explanation": "Proximal facet: Surface facing scaphoid.",
        "targetLandmarkIds": [
          "proximal-facet"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "carpal-trapezium-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Trapezium in the Intercarpal joint?",
        "options": [
          "Proximal phalanx of thumb",
          "Distal phalanx of thumb",
          "Scaphoid",
          "Metacarpal 5"
        ],
        "correctAnswer": "Scaphoid",
        "explanation": "Trapezium and Scaphoid have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "carpal-scaphoid"
        ],
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ]
  },
  "relationships": [
    {
      "id": "relation-carpal-scaphoid",
      "type": "articulates-with",
      "sourceStructureId": "carpal-trapezium",
      "targetStructureId": "carpal-scaphoid",
      "targetStructureName": "Scaphoid",
      "targetSystem": "osteology",
      "description": "Selected contact: Intercarpal joint.",
      "landmarkIds": [],
      "referenceIds": [
        "arm",
        "carpal",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-carpal-trapezoid",
      "type": "articulates-with",
      "sourceStructureId": "carpal-trapezium",
      "targetStructureId": "carpal-trapezoid",
      "targetStructureName": "Trapezoid",
      "targetSystem": "osteology",
      "description": "Selected contact: Intercarpal joint.",
      "landmarkIds": [],
      "referenceIds": [
        "arm",
        "carpal",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-metacarpal-1",
      "type": "articulates-with",
      "sourceStructureId": "carpal-trapezium",
      "targetStructureId": "metacarpal-1",
      "targetStructureName": "Metacarpal 1",
      "targetSystem": "osteology",
      "description": "Selected contact: First carpometacarpal joint.",
      "landmarkIds": [],
      "referenceIds": [
        "arm",
        "carpal",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-metacarpal-2",
      "type": "articulates-with",
      "sourceStructureId": "carpal-trapezium",
      "targetStructureId": "metacarpal-2",
      "targetStructureName": "Metacarpal 2",
      "targetSystem": "osteology",
      "description": "Selected contact: Carpometacarpal joint.",
      "landmarkIds": [],
      "referenceIds": [
        "arm",
        "carpal",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "geometry": {
    "instances": {
      "carpal-trapezium-right": {
        "structureId": "carpal-trapezium-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "trapezium_bone_r"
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
      "carpal-trapezium-left": {
        "structureId": "carpal-trapezium-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "trapezium_bone_l"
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
      "id": "carpal",
      "type": "online-reference",
      "title": "StatPearls: Anatomy, Shoulder and Upper Limb, Hand Carpal Bones",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://www.ncbi.nlm.nih.gov/books/NBK535382/",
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
