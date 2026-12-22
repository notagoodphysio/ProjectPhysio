// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "carpal-hamate",
    "name": "Hamate",
    "boneType": "short",
    "division": "appendicular",
    "region": "Carpus",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "carpal-hamate-right",
      "carpal-hamate-left"
    ]
  },
  "summary": "Supports the ring and little finger carpometacarpal regions.",
  "generalAnatomy": {
    "overview": "Supports the ring and little finger carpometacarpal regions.",
    "location": "Ulnar distal carpal row",
    "classification": "Short bone",
    "parts": [
      "Hook of hamate",
      "Distal articular surfaces",
      "Proximal articular surface"
    ],
    "functions": [
      "Supports the ring and little finger carpometacarpal regions."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Ulnar distal carpal row",
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "landmarks": [
    {
      "id": "hook-of-hamate",
      "name": "Hook of hamate",
      "latinName": "",
      "synonyms": [],
      "type": "process",
      "region": "Hamate",
      "description": "Palmar hook-shaped prominence.",
      "anatomicalLocation": "Palmar hook-shaped prominence.",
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
      "id": "distal-articular-surfaces",
      "name": "Distal articular surfaces",
      "latinName": "",
      "synonyms": [],
      "type": "facet",
      "region": "Hamate",
      "description": "Regions facing fourth and fifth metacarpals.",
      "anatomicalLocation": "Regions facing fourth and fifth metacarpals.",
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
      "id": "proximal-articular-surface",
      "name": "Proximal articular surface",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Hamate",
      "description": "Region facing proximal carpal row.",
      "anatomicalLocation": "Region facing proximal carpal row.",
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
        "id": "surface-proximal-articular-surface",
        "name": "Proximal articular surface",
        "type": "surface",
        "description": "Region facing proximal carpal row.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "proximal-articular-surface"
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
        "id": "surface-distal-articular-surfaces",
        "name": "Distal articular surfaces",
        "type": "facet",
        "description": "Regions facing fourth and fifth metacarpals.",
        "anatomicalLocation": "",
        "isArticular": true,
        "landmarkIds": [
          "distal-articular-surfaces"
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
      "boneRegion": "Hook of hamate",
      "landmarkIds": [
        "hook-of-hamate"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Ulnar distal attachment.",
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
        "carpal-hamate",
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
      "id": "joint-intercarpal-joint-2",
      "jointId": "",
      "jointName": "Intercarpal joint",
      "articulatingBoneIds": [
        "carpal-hamate",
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
    },
    {
      "id": "joint-carpometacarpal-joint-3",
      "jointId": "",
      "jointName": "Carpometacarpal joint",
      "articulatingBoneIds": [
        "carpal-hamate",
        "metacarpal-4"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Metacarpal 4.",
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
        "carpal-hamate",
        "metacarpal-5"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Metacarpal 5.",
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
    "overview": "Supports the ring and little finger carpometacarpal regions.",
    "mechanicalFunctions": [
      "Supports the ring and little finger carpometacarpal regions."
    ],
    "movementRelationships": [
      "Intercarpal joint: Selected anatomical contact with Capitate.",
      "Intercarpal joint: Selected anatomical contact with Triquetrum.",
      "Carpometacarpal joint: Selected anatomical contact with Metacarpal 4.",
      "Carpometacarpal joint: Selected anatomical contact with Metacarpal 5."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "clinicalAnatomy": {
    "overview": "Locate the hamate within the carpal row and distinguish its selected joint surfaces from adjacent wrist bones.",
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Intercarpal joint",
        "description": "Anatomical relationship to Capitate. ",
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
        "description": "Anatomical relationship to Triquetrum. ",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-3",
        "name": "Carpometacarpal joint",
        "description": "Anatomical relationship to Metacarpal 4. ",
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
      "Hook of hamate: Palmar hook-shaped prominence. Visibility depends on modality and projection.",
      "Distal articular surfaces: Regions facing fourth and fifth metacarpals. Visibility depends on modality and projection.",
      "Proximal articular surface: Region facing proximal carpal row. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Hamate in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Supports the ring and little finger carpometacarpal regions.",
      "Hook of hamate: Palmar hook-shaped prominence.",
      "Distal articular surfaces: Regions facing fourth and fifth metacarpals.",
      "Proximal articular surface: Region facing proximal carpal row."
    ],
    "identificationTasks": [
      "hook-of-hamate",
      "distal-articular-surfaces",
      "proximal-articular-surface"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Hamate.",
      "Identify the Hook of hamate."
    ],
    "flashcards": [
      {
        "question": "Identify Hook of hamate on Hamate.",
        "answer": "Palmar hook-shaped prominence.",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Distal articular surfaces on Hamate.",
        "answer": "Regions facing fourth and fifth metacarpals.",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Proximal articular surface on Hamate.",
        "answer": "Region facing proximal carpal row.",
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
        "id": "carpal-hamate-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Ulnar distal carpal row?",
        "options": [
          "Triquetrum",
          "Hamate",
          "Scaphoid",
          "Lunate"
        ],
        "correctAnswer": "Hamate",
        "explanation": "Hamate: Supports the ring and little finger carpometacarpal regions.",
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
        "id": "carpal-hamate-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Hamate, which landmark fits this description? Palmar hook-shaped prominence.",
        "options": [
          "Proximal articular surface",
          "Articular disc",
          "Hook of hamate",
          "Distal articular surfaces"
        ],
        "correctAnswer": "Hook of hamate",
        "explanation": "Hook of hamate: Palmar hook-shaped prominence.",
        "targetLandmarkIds": [
          "hook-of-hamate"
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
        "id": "carpal-hamate-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Hamate, which landmark fits this description? Regions facing fourth and fifth metacarpals.",
        "options": [
          "Hook of hamate",
          "Proximal articular surface",
          "Articular disc",
          "Distal articular surfaces"
        ],
        "correctAnswer": "Distal articular surfaces",
        "explanation": "Distal articular surfaces: Regions facing fourth and fifth metacarpals.",
        "targetLandmarkIds": [
          "distal-articular-surfaces"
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
        "id": "carpal-hamate-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Hamate, which landmark fits this description? Region facing proximal carpal row.",
        "options": [
          "Proximal articular surface",
          "Hook of hamate",
          "Distal articular surfaces",
          "Articular disc"
        ],
        "correctAnswer": "Proximal articular surface",
        "explanation": "Proximal articular surface: Region facing proximal carpal row.",
        "targetLandmarkIds": [
          "proximal-articular-surface"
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
        "id": "carpal-hamate-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Hamate in the Intercarpal joint?",
        "options": [
          "Distal phalanx of index finger",
          "Capitate",
          "Proximal phalanx of index finger",
          "Middle phalanx of index finger"
        ],
        "correctAnswer": "Capitate",
        "explanation": "Hamate and Capitate have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "carpal-capitate"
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
      "id": "relation-carpal-capitate",
      "type": "articulates-with",
      "sourceStructureId": "carpal-hamate",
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
      "id": "relation-carpal-triquetrum",
      "type": "articulates-with",
      "sourceStructureId": "carpal-hamate",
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
    },
    {
      "id": "relation-metacarpal-4",
      "type": "articulates-with",
      "sourceStructureId": "carpal-hamate",
      "targetStructureId": "metacarpal-4",
      "targetStructureName": "Metacarpal 4",
      "targetSystem": "osteology",
      "description": "Selected contact: Carpometacarpal joint.",
      "landmarkIds": [],
      "referenceIds": [
        "arm",
        "carpal",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-metacarpal-5",
      "type": "articulates-with",
      "sourceStructureId": "carpal-hamate",
      "targetStructureId": "metacarpal-5",
      "targetStructureName": "Metacarpal 5",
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
      "carpal-hamate-right": {
        "structureId": "carpal-hamate-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "hamate_bone_r"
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
      "carpal-hamate-left": {
        "structureId": "carpal-hamate-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "hamate_bone_l"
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
