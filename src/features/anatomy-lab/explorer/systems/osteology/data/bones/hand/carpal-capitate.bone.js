// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "carpal-capitate",
    "name": "Capitate",
    "boneType": "short",
    "division": "appendicular",
    "region": "Carpus",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "carpal-capitate-right",
      "carpal-capitate-left"
    ]
  },
  "summary": "Large central carpal contributing to the axis of the middle finger.",
  "generalAnatomy": {
    "overview": "Large central carpal contributing to the axis of the middle finger.",
    "location": "Central distal carpal row",
    "classification": "Short bone",
    "parts": [
      "Capitate head",
      "Neck",
      "Distal articular surface"
    ],
    "functions": [
      "Large central carpal contributing to the axis of the middle finger."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Central distal carpal row",
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "landmarks": [
    {
      "id": "capitate-head",
      "name": "Capitate head",
      "latinName": "",
      "synonyms": [],
      "type": "head",
      "region": "Capitate",
      "description": "Rounded proximal portion.",
      "anatomicalLocation": "Rounded proximal portion.",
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
      "id": "neck",
      "name": "Neck",
      "latinName": "",
      "synonyms": [],
      "type": "neck",
      "region": "Capitate",
      "description": "Narrower region beneath head.",
      "anatomicalLocation": "Narrower region beneath head.",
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
      "id": "distal-articular-surface",
      "name": "Distal articular surface",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Capitate",
      "description": "Principal region facing third metacarpal.",
      "anatomicalLocation": "Principal region facing third metacarpal.",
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
    "surfaces": [
      {
        "id": "surface-distal-articular-surface",
        "name": "Distal articular surface",
        "type": "surface",
        "description": "Principal region facing third metacarpal.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "distal-articular-surface"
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
    ],
    "borders": [],
    "articularSurfaces": []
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
        "carpal-capitate",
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
        "carpal-capitate",
        "carpal-lunate"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Lunate.",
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
        "carpal-capitate",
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
      "id": "joint-intercarpal-joint-4",
      "jointId": "",
      "jointName": "Intercarpal joint",
      "articulatingBoneIds": [
        "carpal-capitate",
        "carpal-hamate"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Hamate.",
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
      "id": "joint-carpometacarpal-joint-5",
      "jointId": "",
      "jointName": "Carpometacarpal joint",
      "articulatingBoneIds": [
        "carpal-capitate",
        "metacarpal-3"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Metacarpal 3.",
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
    "overview": "Large central carpal contributing to the axis of the middle finger.",
    "mechanicalFunctions": [
      "Large central carpal contributing to the axis of the middle finger."
    ],
    "movementRelationships": [
      "Intercarpal joint: Selected anatomical contact with Scaphoid.",
      "Intercarpal joint: Selected anatomical contact with Lunate.",
      "Intercarpal joint: Selected anatomical contact with Trapezoid.",
      "Intercarpal joint: Selected anatomical contact with Hamate.",
      "Carpometacarpal joint: Selected anatomical contact with Metacarpal 3."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "clinicalAnatomy": {
    "overview": "Locate the capitate within the carpal row and distinguish its selected joint surfaces from adjacent wrist bones.",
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
        "description": "Anatomical relationship to Lunate. ",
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
        "description": "Anatomical relationship to Trapezoid. ",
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
      "Capitate head: Rounded proximal portion. Visibility depends on modality and projection.",
      "Neck: Narrower region beneath head. Visibility depends on modality and projection.",
      "Distal articular surface: Principal region facing third metacarpal. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Capitate in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Large central carpal contributing to the axis of the middle finger.",
      "Capitate head: Rounded proximal portion.",
      "Neck: Narrower region beneath head.",
      "Distal articular surface: Principal region facing third metacarpal."
    ],
    "identificationTasks": [
      "capitate-head",
      "neck",
      "distal-articular-surface"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Capitate.",
      "Identify the Capitate head."
    ],
    "flashcards": [
      {
        "question": "Identify Capitate head on Capitate.",
        "answer": "Rounded proximal portion.",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Neck on Capitate.",
        "answer": "Narrower region beneath head.",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Distal articular surface on Capitate.",
        "answer": "Principal region facing third metacarpal.",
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
        "id": "carpal-capitate-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Central distal carpal row?",
        "options": [
          "Capitate",
          "Scaphoid",
          "Lunate",
          "Triquetrum"
        ],
        "correctAnswer": "Capitate",
        "explanation": "Capitate: Large central carpal contributing to the axis of the middle finger.",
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
        "id": "carpal-capitate-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Capitate, which landmark fits this description? Rounded proximal portion.",
        "options": [
          "Articular disc",
          "Capitate head",
          "Neck",
          "Distal articular surface"
        ],
        "correctAnswer": "Capitate head",
        "explanation": "Capitate head: Rounded proximal portion.",
        "targetLandmarkIds": [
          "capitate-head"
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
        "id": "carpal-capitate-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Capitate, which landmark fits this description? Narrower region beneath head.",
        "options": [
          "Distal articular surface",
          "Articular disc",
          "Neck",
          "Capitate head"
        ],
        "correctAnswer": "Neck",
        "explanation": "Neck: Narrower region beneath head.",
        "targetLandmarkIds": [
          "neck"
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
        "id": "carpal-capitate-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Capitate, which landmark fits this description? Principal region facing third metacarpal.",
        "options": [
          "Capitate head",
          "Neck",
          "Articular disc",
          "Distal articular surface"
        ],
        "correctAnswer": "Distal articular surface",
        "explanation": "Distal articular surface: Principal region facing third metacarpal.",
        "targetLandmarkIds": [
          "distal-articular-surface"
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
        "id": "carpal-capitate-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Capitate in the Intercarpal joint?",
        "options": [
          "Scaphoid",
          "Distal phalanx of thumb",
          "Proximal phalanx of index finger",
          "Middle phalanx of index finger"
        ],
        "correctAnswer": "Scaphoid",
        "explanation": "Capitate and Scaphoid have this anatomical contact.",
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
      "sourceStructureId": "carpal-capitate",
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
      "id": "relation-carpal-lunate",
      "type": "articulates-with",
      "sourceStructureId": "carpal-capitate",
      "targetStructureId": "carpal-lunate",
      "targetStructureName": "Lunate",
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
      "sourceStructureId": "carpal-capitate",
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
      "id": "relation-carpal-hamate",
      "type": "articulates-with",
      "sourceStructureId": "carpal-capitate",
      "targetStructureId": "carpal-hamate",
      "targetStructureName": "Hamate",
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
      "id": "relation-metacarpal-3",
      "type": "articulates-with",
      "sourceStructureId": "carpal-capitate",
      "targetStructureId": "metacarpal-3",
      "targetStructureName": "Metacarpal 3",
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
      "carpal-capitate-right": {
        "structureId": "carpal-capitate-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "capitate_bone_r"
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
      "carpal-capitate-left": {
        "structureId": "carpal-capitate-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "capitate_bone_l"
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
