// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "carpal-trapezoid",
    "name": "Trapezoid",
    "boneType": "short",
    "division": "appendicular",
    "region": "Carpus",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "carpal-trapezoid-right",
      "carpal-trapezoid-left"
    ]
  },
  "summary": "Supports the comparatively stable index carpometacarpal region.",
  "generalAnatomy": {
    "overview": "Supports the comparatively stable index carpometacarpal region.",
    "location": "Distal carpal row at index metacarpal base",
    "classification": "Short bone",
    "parts": [
      "Distal facet",
      "Proximal facet",
      "Medial facet"
    ],
    "functions": [
      "Supports the comparatively stable index carpometacarpal region."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Distal carpal row at index metacarpal base",
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "landmarks": [
    {
      "id": "distal-facet",
      "name": "Distal facet",
      "latinName": "",
      "synonyms": [],
      "type": "facet",
      "region": "Trapezoid",
      "description": "Surface facing second metacarpal.",
      "anatomicalLocation": "Surface facing second metacarpal.",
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
      "id": "proximal-facet",
      "name": "Proximal facet",
      "latinName": "",
      "synonyms": [],
      "type": "facet",
      "region": "Trapezoid",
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
    },
    {
      "id": "medial-facet",
      "name": "Medial facet",
      "latinName": "",
      "synonyms": [],
      "type": "facet",
      "region": "Trapezoid",
      "description": "Surface facing capitate.",
      "anatomicalLocation": "Surface facing capitate.",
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
        "id": "surface-distal-facet",
        "name": "Distal facet",
        "type": "facet",
        "description": "Surface facing second metacarpal.",
        "anatomicalLocation": "",
        "isArticular": true,
        "landmarkIds": [
          "distal-facet"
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
      },
      {
        "id": "surface-medial-facet",
        "name": "Medial facet",
        "type": "facet",
        "description": "Surface facing capitate.",
        "anatomicalLocation": "",
        "isArticular": true,
        "landmarkIds": [
          "medial-facet"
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
  "ligamentousAttachments": [],
  "capsularAttachments": [],
  "otherAttachments": [],
  "articulations": [
    {
      "id": "joint-intercarpal-joint-1",
      "jointId": "",
      "jointName": "Intercarpal joint",
      "articulatingBoneIds": [
        "carpal-trapezoid",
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
        "carpal-trapezoid",
        "carpal-trapezium"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Trapezium.",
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
      "id": "joint-intercarpal-joint-3",
      "jointId": "",
      "jointName": "Intercarpal joint",
      "articulatingBoneIds": [
        "carpal-trapezoid",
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
        "carpal-trapezoid",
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
    "overview": "Supports the comparatively stable index carpometacarpal region.",
    "mechanicalFunctions": [
      "Supports the comparatively stable index carpometacarpal region."
    ],
    "movementRelationships": [
      "Intercarpal joint: Selected anatomical contact with Scaphoid.",
      "Intercarpal joint: Selected anatomical contact with Trapezium.",
      "Intercarpal joint: Selected anatomical contact with Capitate.",
      "Carpometacarpal joint: Selected anatomical contact with Metacarpal 2."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "clinicalAnatomy": {
    "overview": "Locate the trapezoid within the carpal row and distinguish its selected joint surfaces from adjacent wrist bones.",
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
        "description": "Anatomical relationship to Trapezium. ",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-3",
        "name": "Intercarpal joint",
        "description": "Anatomical relationship to Capitate. ",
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
      "Distal facet: Surface facing second metacarpal. Visibility depends on modality and projection.",
      "Proximal facet: Surface facing scaphoid. Visibility depends on modality and projection.",
      "Medial facet: Surface facing capitate. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Trapezoid in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Supports the comparatively stable index carpometacarpal region.",
      "Distal facet: Surface facing second metacarpal.",
      "Proximal facet: Surface facing scaphoid.",
      "Medial facet: Surface facing capitate."
    ],
    "identificationTasks": [
      "distal-facet",
      "proximal-facet",
      "medial-facet"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Trapezoid.",
      "Identify the Distal facet."
    ],
    "flashcards": [
      {
        "question": "Identify Distal facet on Trapezoid.",
        "answer": "Surface facing second metacarpal.",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Proximal facet on Trapezoid.",
        "answer": "Surface facing scaphoid.",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Medial facet on Trapezoid.",
        "answer": "Surface facing capitate.",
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
        "id": "carpal-trapezoid-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Distal carpal row at index metacarpal base?",
        "options": [
          "Scaphoid",
          "Lunate",
          "Triquetrum",
          "Trapezoid"
        ],
        "correctAnswer": "Trapezoid",
        "explanation": "Trapezoid: Supports the comparatively stable index carpometacarpal region.",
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
        "id": "carpal-trapezoid-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Trapezoid, which landmark fits this description? Surface facing second metacarpal.",
        "options": [
          "Distal facet",
          "Proximal facet",
          "Medial facet",
          "Articular disc"
        ],
        "correctAnswer": "Distal facet",
        "explanation": "Distal facet: Surface facing second metacarpal.",
        "targetLandmarkIds": [
          "distal-facet"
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
        "id": "carpal-trapezoid-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Trapezoid, which landmark fits this description? Surface facing scaphoid.",
        "options": [
          "Articular disc",
          "Proximal facet",
          "Distal facet",
          "Medial facet"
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
        "id": "carpal-trapezoid-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Trapezoid, which landmark fits this description? Surface facing capitate.",
        "options": [
          "Proximal facet",
          "Articular disc",
          "Medial facet",
          "Distal facet"
        ],
        "correctAnswer": "Medial facet",
        "explanation": "Medial facet: Surface facing capitate.",
        "targetLandmarkIds": [
          "medial-facet"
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
        "id": "carpal-trapezoid-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Trapezoid in the Intercarpal joint?",
        "options": [
          "Proximal phalanx of thumb",
          "Distal phalanx of thumb",
          "Proximal phalanx of index finger",
          "Scaphoid"
        ],
        "correctAnswer": "Scaphoid",
        "explanation": "Trapezoid and Scaphoid have this anatomical contact.",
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
      "sourceStructureId": "carpal-trapezoid",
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
      "id": "relation-carpal-trapezium",
      "type": "articulates-with",
      "sourceStructureId": "carpal-trapezoid",
      "targetStructureId": "carpal-trapezium",
      "targetStructureName": "Trapezium",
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
      "id": "relation-carpal-capitate",
      "type": "articulates-with",
      "sourceStructureId": "carpal-trapezoid",
      "targetStructureId": "carpal-capitate",
      "targetStructureName": "Capitate",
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
      "id": "relation-metacarpal-2",
      "type": "articulates-with",
      "sourceStructureId": "carpal-trapezoid",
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
      "carpal-trapezoid-right": {
        "structureId": "carpal-trapezoid-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "trapezoid_bone_r"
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
      "carpal-trapezoid-left": {
        "structureId": "carpal-trapezoid-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "trapezoid_bone_l"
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
