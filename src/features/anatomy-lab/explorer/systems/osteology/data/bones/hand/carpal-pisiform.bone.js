// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "carpal-pisiform",
    "name": "Pisiform",
    "boneType": "sesamoid",
    "division": "appendicular",
    "region": "Carpus",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "carpal-pisiform-right",
      "carpal-pisiform-left"
    ]
  },
  "summary": "A sesamoid bone within the flexor carpi ulnaris tendon.",
  "generalAnatomy": {
    "overview": "A sesamoid bone within the flexor carpi ulnaris tendon.",
    "location": "Palmar aspect of the triquetrum",
    "classification": "Sesamoid bone",
    "parts": [
      "Dorsal articular facet",
      "Palmar surface",
      "Inferior region"
    ],
    "functions": [
      "A sesamoid bone within the flexor carpi ulnaris tendon."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Palmar aspect of the triquetrum",
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "landmarks": [
    {
      "id": "dorsal-articular-facet",
      "name": "Dorsal articular facet",
      "latinName": "",
      "synonyms": [],
      "type": "facet",
      "region": "Pisiform",
      "description": "Surface meeting triquetrum.",
      "anatomicalLocation": "Surface meeting triquetrum.",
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
      "id": "palmar-surface",
      "name": "Palmar surface",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Pisiform",
      "description": "Superficial rounded nonarticular aspect.",
      "anatomicalLocation": "Superficial rounded nonarticular aspect.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-flexor-carpi-ulnaris-1",
        "attachment-flexor-retinaculum-2"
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
      "id": "inferior-region",
      "name": "Inferior region",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Pisiform",
      "description": "Area of ligament continuity toward distal ulnar wrist.",
      "anatomicalLocation": "Area of ligament continuity toward distal ulnar wrist.",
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
        "id": "surface-palmar-surface",
        "name": "Palmar surface",
        "type": "surface",
        "description": "Superficial rounded nonarticular aspect.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "palmar-surface"
        ],
        "attachmentIds": [
          "attachment-flexor-carpi-ulnaris-1",
          "attachment-flexor-retinaculum-2"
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
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "surface-inferior-region",
        "name": "Inferior region",
        "type": "surface",
        "description": "Area of ligament continuity toward distal ulnar wrist.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "inferior-region"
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
        "id": "surface-dorsal-articular-facet",
        "name": "Dorsal articular facet",
        "type": "facet",
        "description": "Surface meeting triquetrum.",
        "anatomicalLocation": "",
        "isArticular": true,
        "landmarkIds": [
          "dorsal-articular-facet"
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
  "muscularAttachments": [
    {
      "id": "attachment-flexor-carpi-ulnaris-1",
      "name": "Flexor carpi ulnaris",
      "type": "muscle-insertion",
      "relatedStructureId": "",
      "relatedStructureName": "Flexor carpi ulnaris",
      "boneRegion": "Palmar surface",
      "landmarkIds": [
        "palmar-surface"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Tendon includes the pisiform.",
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
  "ligamentousAttachments": [
    {
      "id": "attachment-flexor-retinaculum-2",
      "name": "Flexor retinaculum",
      "type": "ligament",
      "relatedStructureId": "",
      "relatedStructureName": "Flexor retinaculum",
      "boneRegion": "Palmar surface",
      "landmarkIds": [
        "palmar-surface"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Ulnar proximal attachment.",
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
        "carpal-pisiform",
        "carpal-triquetrum"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Triquetrum.",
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
    "overview": "A sesamoid bone within the flexor carpi ulnaris tendon.",
    "mechanicalFunctions": [
      "A sesamoid bone within the flexor carpi ulnaris tendon."
    ],
    "movementRelationships": [
      "Intercarpal joint: Selected anatomical contact with Triquetrum."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "clinicalAnatomy": {
    "overview": "Locate the pisiform within the carpal row and distinguish its selected joint surfaces from adjacent wrist bones.",
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Intercarpal joint",
        "description": "Anatomical relationship to Triquetrum. ",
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
      "Dorsal articular facet: Surface meeting triquetrum. Visibility depends on modality and projection.",
      "Palmar surface: Superficial rounded nonarticular aspect. Visibility depends on modality and projection.",
      "Inferior region: Area of ligament continuity toward distal ulnar wrist. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Pisiform in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "A sesamoid bone within the flexor carpi ulnaris tendon.",
      "Dorsal articular facet: Surface meeting triquetrum.",
      "Palmar surface: Superficial rounded nonarticular aspect.",
      "Inferior region: Area of ligament continuity toward distal ulnar wrist."
    ],
    "identificationTasks": [
      "dorsal-articular-facet",
      "palmar-surface",
      "inferior-region"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Pisiform.",
      "Identify the Dorsal articular facet."
    ],
    "flashcards": [
      {
        "question": "Identify Dorsal articular facet on Pisiform.",
        "answer": "Surface meeting triquetrum.",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Palmar surface on Pisiform.",
        "answer": "Superficial rounded nonarticular aspect.",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Inferior region on Pisiform.",
        "answer": "Area of ligament continuity toward distal ulnar wrist.",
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
        "id": "carpal-pisiform-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Palmar aspect of the triquetrum?",
        "options": [
          "Triquetrum",
          "Pisiform",
          "Scaphoid",
          "Lunate"
        ],
        "correctAnswer": "Pisiform",
        "explanation": "Pisiform: A sesamoid bone within the flexor carpi ulnaris tendon.",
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
        "id": "carpal-pisiform-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Pisiform, which landmark fits this description? Surface meeting triquetrum.",
        "options": [
          "Inferior region",
          "Articular disc",
          "Dorsal articular facet",
          "Palmar surface"
        ],
        "correctAnswer": "Dorsal articular facet",
        "explanation": "Dorsal articular facet: Surface meeting triquetrum.",
        "targetLandmarkIds": [
          "dorsal-articular-facet"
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
        "id": "carpal-pisiform-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Pisiform, which landmark fits this description? Superficial rounded nonarticular aspect.",
        "options": [
          "Dorsal articular facet",
          "Inferior region",
          "Articular disc",
          "Palmar surface"
        ],
        "correctAnswer": "Palmar surface",
        "explanation": "Palmar surface: Superficial rounded nonarticular aspect.",
        "targetLandmarkIds": [
          "palmar-surface"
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
        "id": "carpal-pisiform-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Pisiform, which landmark fits this description? Area of ligament continuity toward distal ulnar wrist.",
        "options": [
          "Inferior region",
          "Dorsal articular facet",
          "Palmar surface",
          "Articular disc"
        ],
        "correctAnswer": "Inferior region",
        "explanation": "Inferior region: Area of ligament continuity toward distal ulnar wrist.",
        "targetLandmarkIds": [
          "inferior-region"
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
        "id": "carpal-pisiform-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Pisiform in the Intercarpal joint?",
        "options": [
          "Proximal phalanx of thumb",
          "Triquetrum",
          "Metacarpal 4",
          "Metacarpal 5"
        ],
        "correctAnswer": "Triquetrum",
        "explanation": "Pisiform and Triquetrum have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "carpal-triquetrum"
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
      "id": "relation-carpal-triquetrum",
      "type": "articulates-with",
      "sourceStructureId": "carpal-pisiform",
      "targetStructureId": "carpal-triquetrum",
      "targetStructureName": "Triquetrum",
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
      "carpal-pisiform-right": {
        "structureId": "carpal-pisiform-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "pisiform_bone_r"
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
      "carpal-pisiform-left": {
        "structureId": "carpal-pisiform-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "pisiform_bone_l"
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
