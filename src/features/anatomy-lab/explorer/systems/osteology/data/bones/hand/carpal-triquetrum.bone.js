// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "carpal-triquetrum",
    "name": "Triquetrum",
    "boneType": "short",
    "division": "appendicular",
    "region": "Carpus",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "carpal-triquetrum-right",
      "carpal-triquetrum-left"
    ]
  },
  "summary": "Supports the ulnar side of the proximal carpal row.",
  "generalAnatomy": {
    "overview": "Supports the ulnar side of the proximal carpal row.",
    "location": "Ulnar proximal carpal row",
    "classification": "Short bone",
    "parts": [
      "Pisiform facet",
      "Radial facet",
      "Distal articular surface"
    ],
    "functions": [
      "Supports the ulnar side of the proximal carpal row."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Ulnar proximal carpal row",
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "landmarks": [
    {
      "id": "pisiform-facet",
      "name": "Pisiform facet",
      "latinName": "",
      "synonyms": [],
      "type": "facet",
      "region": "Triquetrum",
      "description": "Palmar articular surface for pisiform.",
      "anatomicalLocation": "Palmar articular surface for pisiform.",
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
      "id": "radial-facet",
      "name": "Radial facet",
      "latinName": "",
      "synonyms": [],
      "type": "facet",
      "region": "Triquetrum",
      "description": "Region facing lunate.",
      "anatomicalLocation": "Region facing lunate.",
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
      "region": "Triquetrum",
      "description": "Surface facing hamate.",
      "anatomicalLocation": "Surface facing hamate.",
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
        "description": "Surface facing hamate.",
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
    "articularSurfaces": [
      {
        "id": "surface-pisiform-facet",
        "name": "Pisiform facet",
        "type": "facet",
        "description": "Palmar articular surface for pisiform.",
        "anatomicalLocation": "",
        "isArticular": true,
        "landmarkIds": [
          "pisiform-facet"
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
        "id": "surface-radial-facet",
        "name": "Radial facet",
        "type": "facet",
        "description": "Region facing lunate.",
        "anatomicalLocation": "",
        "isArticular": true,
        "landmarkIds": [
          "radial-facet"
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
        "carpal-triquetrum",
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
      "id": "joint-intercarpal-joint-2",
      "jointId": "",
      "jointName": "Intercarpal joint",
      "articulatingBoneIds": [
        "carpal-triquetrum",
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
      "id": "joint-intercarpal-joint-3",
      "jointId": "",
      "jointName": "Intercarpal joint",
      "articulatingBoneIds": [
        "carpal-triquetrum",
        "carpal-pisiform"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Pisiform.",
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
    "overview": "Supports the ulnar side of the proximal carpal row.",
    "mechanicalFunctions": [
      "Supports the ulnar side of the proximal carpal row."
    ],
    "movementRelationships": [
      "Intercarpal joint: Selected anatomical contact with Lunate.",
      "Intercarpal joint: Selected anatomical contact with Hamate.",
      "Intercarpal joint: Selected anatomical contact with Pisiform."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "clinicalAnatomy": {
    "overview": "Locate the triquetrum within the carpal row and distinguish its selected joint surfaces from adjacent wrist bones.",
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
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
        "id": "clinical-joint-2",
        "name": "Intercarpal joint",
        "description": "Anatomical relationship to Hamate. ",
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
        "description": "Anatomical relationship to Pisiform. ",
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
      "Pisiform facet: Palmar articular surface for pisiform. Visibility depends on modality and projection.",
      "Radial facet: Region facing lunate. Visibility depends on modality and projection.",
      "Distal articular surface: Surface facing hamate. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Triquetrum in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Supports the ulnar side of the proximal carpal row.",
      "Pisiform facet: Palmar articular surface for pisiform.",
      "Radial facet: Region facing lunate.",
      "Distal articular surface: Surface facing hamate."
    ],
    "identificationTasks": [
      "pisiform-facet",
      "radial-facet",
      "distal-articular-surface"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Triquetrum.",
      "Identify the Pisiform facet."
    ],
    "flashcards": [
      {
        "question": "Identify Pisiform facet on Triquetrum.",
        "answer": "Palmar articular surface for pisiform.",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Radial facet on Triquetrum.",
        "answer": "Region facing lunate.",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Distal articular surface on Triquetrum.",
        "answer": "Surface facing hamate.",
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
        "id": "carpal-triquetrum-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Ulnar proximal carpal row?",
        "options": [
          "Triquetrum",
          "Scaphoid",
          "Lunate",
          "Pisiform"
        ],
        "correctAnswer": "Triquetrum",
        "explanation": "Triquetrum: Supports the ulnar side of the proximal carpal row.",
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
        "id": "carpal-triquetrum-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Triquetrum, which landmark fits this description? Palmar articular surface for pisiform.",
        "options": [
          "Articular disc",
          "Pisiform facet",
          "Radial facet",
          "Distal articular surface"
        ],
        "correctAnswer": "Pisiform facet",
        "explanation": "Pisiform facet: Palmar articular surface for pisiform.",
        "targetLandmarkIds": [
          "pisiform-facet"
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
        "id": "carpal-triquetrum-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Triquetrum, which landmark fits this description? Region facing lunate.",
        "options": [
          "Distal articular surface",
          "Articular disc",
          "Radial facet",
          "Pisiform facet"
        ],
        "correctAnswer": "Radial facet",
        "explanation": "Radial facet: Region facing lunate.",
        "targetLandmarkIds": [
          "radial-facet"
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
        "id": "carpal-triquetrum-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Triquetrum, which landmark fits this description? Surface facing hamate.",
        "options": [
          "Pisiform facet",
          "Radial facet",
          "Articular disc",
          "Distal articular surface"
        ],
        "correctAnswer": "Distal articular surface",
        "explanation": "Distal articular surface: Surface facing hamate.",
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
        "id": "carpal-triquetrum-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Triquetrum in the Intercarpal joint?",
        "options": [
          "Lunate",
          "Metacarpal 3",
          "Metacarpal 4",
          "Metacarpal 5"
        ],
        "correctAnswer": "Lunate",
        "explanation": "Triquetrum and Lunate have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "carpal-lunate"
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
      "id": "relation-carpal-lunate",
      "type": "articulates-with",
      "sourceStructureId": "carpal-triquetrum",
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
      "id": "relation-carpal-hamate",
      "type": "articulates-with",
      "sourceStructureId": "carpal-triquetrum",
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
      "id": "relation-carpal-pisiform",
      "type": "articulates-with",
      "sourceStructureId": "carpal-triquetrum",
      "targetStructureId": "carpal-pisiform",
      "targetStructureName": "Pisiform",
      "targetSystem": "osteology",
      "description": "Selected contact: Intercarpal joint.",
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
      "carpal-triquetrum-right": {
        "structureId": "carpal-triquetrum-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "triquetrum_bone_r"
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
      "carpal-triquetrum-left": {
        "structureId": "carpal-triquetrum-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "triquetrum_bone_l"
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
