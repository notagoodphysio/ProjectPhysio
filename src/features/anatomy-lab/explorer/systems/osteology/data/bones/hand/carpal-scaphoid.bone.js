// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "carpal-scaphoid",
    "name": "Scaphoid",
    "boneType": "short",
    "division": "appendicular",
    "region": "Carpus",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "carpal-scaphoid-right",
      "carpal-scaphoid-left"
    ]
  },
  "summary": "Bridges the proximal and distal carpal rows.",
  "generalAnatomy": {
    "overview": "Bridges the proximal and distal carpal rows.",
    "location": "Radial proximal carpal row",
    "classification": "Short bone",
    "parts": [
      "Scaphoid tubercle",
      "Proximal facet",
      "Distal facets"
    ],
    "functions": [
      "Bridges the proximal and distal carpal rows."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Radial proximal carpal row",
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "landmarks": [
    {
      "id": "scaphoid-tubercle",
      "name": "Scaphoid tubercle",
      "latinName": "",
      "synonyms": [],
      "type": "tubercle",
      "region": "Scaphoid",
      "description": "Palmar prominence near the radial wrist.",
      "anatomicalLocation": "Palmar prominence near the radial wrist.",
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
      "region": "Scaphoid",
      "description": "Convex region facing radius.",
      "anatomicalLocation": "Convex region facing radius.",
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
      "id": "distal-facets",
      "name": "Distal facets",
      "latinName": "",
      "synonyms": [],
      "type": "facet",
      "region": "Scaphoid",
      "description": "Articular regions facing distal carpal row.",
      "anatomicalLocation": "Articular regions facing distal carpal row.",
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
        "id": "surface-proximal-facet",
        "name": "Proximal facet",
        "type": "facet",
        "description": "Convex region facing radius.",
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
        "id": "surface-distal-facets",
        "name": "Distal facets",
        "type": "facet",
        "description": "Articular regions facing distal carpal row.",
        "anatomicalLocation": "",
        "isArticular": true,
        "landmarkIds": [
          "distal-facets"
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
      "boneRegion": "Scaphoid tubercle",
      "landmarkIds": [
        "scaphoid-tubercle"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Radial proximal attachment.",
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
      "id": "joint-radiocarpal-joint-1",
      "jointId": "",
      "jointName": "Radiocarpal joint",
      "articulatingBoneIds": [
        "carpal-scaphoid",
        "radius"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "condyloid",
      "description": "Selected anatomical contact with Radius.",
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
        "carpal-scaphoid",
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
        "carpal-scaphoid",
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
      "id": "joint-intercarpal-joint-4",
      "jointId": "",
      "jointName": "Intercarpal joint",
      "articulatingBoneIds": [
        "carpal-scaphoid",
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
      "id": "joint-intercarpal-joint-5",
      "jointId": "",
      "jointName": "Intercarpal joint",
      "articulatingBoneIds": [
        "carpal-scaphoid",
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
    }
  ],
  "internalArchitecture": {
    "overview": "Bone contains cortical and trabecular tissue in proportions that vary by site and morphology. No specimen-specific section measurements are supplied.",
    "referenceIds": [
      "histology"
    ]
  },
  "biomechanics": {
    "overview": "Bridges the proximal and distal carpal rows.",
    "mechanicalFunctions": [
      "Bridges the proximal and distal carpal rows."
    ],
    "movementRelationships": [
      "Radiocarpal joint: Selected anatomical contact with Radius.",
      "Intercarpal joint: Selected anatomical contact with Lunate.",
      "Intercarpal joint: Selected anatomical contact with Trapezium.",
      "Intercarpal joint: Selected anatomical contact with Trapezoid.",
      "Intercarpal joint: Selected anatomical contact with Capitate."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "clinicalAnatomy": {
    "overview": "Locate the scaphoid within the carpal row and distinguish its selected joint surfaces from adjacent wrist bones.",
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Radiocarpal joint",
        "description": "Anatomical relationship to Radius. ",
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
        "description": "Anatomical relationship to Trapezium. ",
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
      "Scaphoid tubercle: Palmar prominence near the radial wrist. Visibility depends on modality and projection.",
      "Proximal facet: Convex region facing radius. Visibility depends on modality and projection.",
      "Distal facets: Articular regions facing distal carpal row. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "arm",
      "carpal",
      "armmuscle"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Scaphoid in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Bridges the proximal and distal carpal rows.",
      "Scaphoid tubercle: Palmar prominence near the radial wrist.",
      "Proximal facet: Convex region facing radius.",
      "Distal facets: Articular regions facing distal carpal row."
    ],
    "identificationTasks": [
      "scaphoid-tubercle",
      "proximal-facet",
      "distal-facets"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Scaphoid.",
      "Identify the Scaphoid tubercle."
    ],
    "flashcards": [
      {
        "question": "Identify Scaphoid tubercle on Scaphoid.",
        "answer": "Palmar prominence near the radial wrist.",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Proximal facet on Scaphoid.",
        "answer": "Convex region facing radius.",
        "referenceIds": [
          "arm",
          "carpal",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Distal facets on Scaphoid.",
        "answer": "Articular regions facing distal carpal row.",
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
        "id": "carpal-scaphoid-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Radial proximal carpal row?",
        "options": [
          "Triquetrum",
          "Pisiform",
          "Scaphoid",
          "Lunate"
        ],
        "correctAnswer": "Scaphoid",
        "explanation": "Scaphoid: Bridges the proximal and distal carpal rows.",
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
        "id": "carpal-scaphoid-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Scaphoid, which landmark fits this description? Palmar prominence near the radial wrist.",
        "options": [
          "Proximal facet",
          "Distal facets",
          "Articular disc",
          "Scaphoid tubercle"
        ],
        "correctAnswer": "Scaphoid tubercle",
        "explanation": "Scaphoid tubercle: Palmar prominence near the radial wrist.",
        "targetLandmarkIds": [
          "scaphoid-tubercle"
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
        "id": "carpal-scaphoid-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Scaphoid, which landmark fits this description? Convex region facing radius.",
        "options": [
          "Proximal facet",
          "Scaphoid tubercle",
          "Distal facets",
          "Articular disc"
        ],
        "correctAnswer": "Proximal facet",
        "explanation": "Proximal facet: Convex region facing radius.",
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
        "id": "carpal-scaphoid-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Scaphoid, which landmark fits this description? Articular regions facing distal carpal row.",
        "options": [
          "Articular disc",
          "Distal facets",
          "Scaphoid tubercle",
          "Proximal facet"
        ],
        "correctAnswer": "Distal facets",
        "explanation": "Distal facets: Articular regions facing distal carpal row.",
        "targetLandmarkIds": [
          "distal-facets"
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
        "id": "carpal-scaphoid-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Scaphoid in the Radiocarpal joint?",
        "options": [
          "Metacarpal 2",
          "Metacarpal 3",
          "Radius",
          "Metacarpal 1"
        ],
        "correctAnswer": "Radius",
        "explanation": "Scaphoid and Radius have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "radius"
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
      "id": "relation-radius",
      "type": "articulates-with",
      "sourceStructureId": "carpal-scaphoid",
      "targetStructureId": "radius",
      "targetStructureName": "Radius",
      "targetSystem": "osteology",
      "description": "Selected contact: Radiocarpal joint.",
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
      "sourceStructureId": "carpal-scaphoid",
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
      "id": "relation-carpal-trapezium",
      "type": "articulates-with",
      "sourceStructureId": "carpal-scaphoid",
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
      "id": "relation-carpal-trapezoid",
      "type": "articulates-with",
      "sourceStructureId": "carpal-scaphoid",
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
      "id": "relation-carpal-capitate",
      "type": "articulates-with",
      "sourceStructureId": "carpal-scaphoid",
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
    }
  ],
  "geometry": {
    "instances": {
      "carpal-scaphoid-right": {
        "structureId": "carpal-scaphoid-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "scaphoid_bone_r"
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
      "carpal-scaphoid-left": {
        "structureId": "carpal-scaphoid-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "scaphoid_bone_l"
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
