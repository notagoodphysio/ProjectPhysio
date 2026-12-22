// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "zygomatic",
    "name": "Zygomatic bone",
    "boneType": "irregular",
    "division": "axial",
    "region": "Facial bones",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "zygomatic-right",
      "zygomatic-left"
    ]
  },
  "summary": "Forms the cheek prominence and contributes to the lateral orbital boundary and zygomatic arch.",
  "generalAnatomy": {
    "overview": "Forms the cheek prominence and contributes to the lateral orbital boundary and zygomatic arch.",
    "location": "Lateral cheek and lateral orbit",
    "classification": "Irregular bone",
    "parts": [
      "Frontal process",
      "Temporal process",
      "Orbital surface",
      "Lateral surface"
    ],
    "functions": [
      "Forms the cheek prominence and contributes to the lateral orbital boundary and zygomatic arch."
    ],
    "referenceIds": [
      "skull",
      "neckmuscle"
    ]
  },
  "sideDetermination": {
    "overview": "The orbital surface faces medially, frontal process superiorly and temporal process posteriorly.",
    "identificationSteps": [
      "The orbital surface faces medially, frontal process superiorly and temporal process posteriorly."
    ],
    "referenceIds": [
      "skull",
      "neckmuscle"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Lateral cheek and lateral orbit",
    "orientationNotes": "The orbital surface faces medially, frontal process superiorly and temporal process posteriorly.",
    "referenceIds": [
      "skull",
      "neckmuscle"
    ]
  },
  "landmarks": [
    {
      "id": "frontal-process",
      "name": "Frontal process",
      "latinName": "",
      "synonyms": [],
      "type": "process",
      "region": "Zygomatic bone",
      "description": "Superior extension toward the frontal bone.",
      "anatomicalLocation": "Superior extension toward the frontal bone.",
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
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "temporal-process",
      "name": "Temporal process",
      "latinName": "",
      "synonyms": [],
      "type": "process",
      "region": "Zygomatic bone",
      "description": "Posterior extension toward the temporal bone.",
      "anatomicalLocation": "Posterior extension toward the temporal bone.",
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
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "orbital-surface",
      "name": "Orbital surface",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Zygomatic bone",
      "description": "Contribution to the orbital wall.",
      "anatomicalLocation": "Contribution to the orbital wall.",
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
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "lateral-surface",
      "name": "Lateral surface",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Zygomatic bone",
      "description": "External cheek prominence.",
      "anatomicalLocation": "External cheek prominence.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-zygomaticus-major-1"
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
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "surfacesAndBorders": {
    "surfaces": [
      {
        "id": "surface-orbital-surface",
        "name": "Orbital surface",
        "type": "surface",
        "description": "Contribution to the orbital wall.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "orbital-surface"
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
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "surface-lateral-surface",
        "name": "Lateral surface",
        "type": "surface",
        "description": "External cheek prominence.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "lateral-surface"
        ],
        "attachmentIds": [
          "attachment-zygomaticus-major-1"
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
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "borders": [],
    "articularSurfaces": []
  },
  "muscularAttachments": [
    {
      "id": "attachment-zygomaticus-major-1",
      "name": "Zygomaticus major",
      "type": "muscle-origin",
      "relatedStructureId": "",
      "relatedStructureName": "Zygomaticus major",
      "boneRegion": "Lateral surface",
      "landmarkIds": [
        "lateral-surface"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Arises from the facial surface of the zygomatic bone.",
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
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "ligamentousAttachments": [],
  "capsularAttachments": [],
  "otherAttachments": [],
  "articulations": [
    {
      "id": "joint-frontozygomatic-suture-1",
      "jointId": "",
      "jointName": "Frontozygomatic suture",
      "articulatingBoneIds": [
        "zygomatic",
        "frontal"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "fibrous",
      "jointType": "suture",
      "description": "Selected anatomical contact with Frontal bone.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-zygomaticomaxillary-suture-2",
      "jointId": "",
      "jointName": "Zygomaticomaxillary suture",
      "articulatingBoneIds": [
        "zygomatic",
        "maxilla"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "fibrous",
      "jointType": "suture",
      "description": "Selected anatomical contact with Maxilla.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-temporozygomatic-suture-3",
      "jointId": "",
      "jointName": "Temporozygomatic suture",
      "articulatingBoneIds": [
        "zygomatic",
        "temporal"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "fibrous",
      "jointType": "suture",
      "description": "Selected anatomical contact with Temporal bone.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-sphenozygomatic-suture-4",
      "jointId": "",
      "jointName": "Sphenozygomatic suture",
      "articulatingBoneIds": [
        "zygomatic",
        "sphenoid"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "fibrous",
      "jointType": "suture",
      "description": "Selected anatomical contact with Sphenoid bone.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "skull",
        "neckmuscle"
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
    "overview": "Forms the cheek prominence and contributes to the lateral orbital boundary and zygomatic arch.",
    "mechanicalFunctions": [
      "Forms the cheek prominence and contributes to the lateral orbital boundary and zygomatic arch."
    ],
    "movementRelationships": [
      "Frontozygomatic suture: Selected anatomical contact with Frontal bone.",
      "Zygomaticomaxillary suture: Selected anatomical contact with Maxilla.",
      "Temporozygomatic suture: Selected anatomical contact with Temporal bone.",
      "Sphenozygomatic suture: Selected anatomical contact with Sphenoid bone."
    ],
    "referenceIds": [
      "skull",
      "neckmuscle"
    ]
  },
  "clinicalAnatomy": {
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Frontozygomatic suture",
        "description": "Anatomical relationship to Frontal bone. ",
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-2",
        "name": "Zygomaticomaxillary suture",
        "description": "Anatomical relationship to Maxilla. ",
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-3",
        "name": "Temporozygomatic suture",
        "description": "Anatomical relationship to Temporal bone. ",
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "referenceIds": [
      "skull",
      "neckmuscle"
    ]
  },
  "radiologicalAnatomy": {
    "identificationPoints": [
      "Frontal process: Superior extension toward the frontal bone. Visibility depends on modality and projection.",
      "Temporal process: Posterior extension toward the temporal bone. Visibility depends on modality and projection.",
      "Orbital surface: Contribution to the orbital wall. Visibility depends on modality and projection.",
      "Lateral surface: External cheek prominence. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "skull",
      "neckmuscle"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Zygomatic bone in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Forms the cheek prominence and contributes to the lateral orbital boundary and zygomatic arch.",
      "Frontal process: Superior extension toward the frontal bone.",
      "Temporal process: Posterior extension toward the temporal bone.",
      "Orbital surface: Contribution to the orbital wall."
    ],
    "identificationTasks": [
      "frontal-process",
      "temporal-process",
      "orbital-surface",
      "lateral-surface"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Zygomatic bone.",
      "Identify the Frontal process."
    ],
    "flashcards": [
      {
        "question": "Identify Frontal process on Zygomatic bone.",
        "answer": "Superior extension toward the frontal bone.",
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Temporal process on Zygomatic bone.",
        "answer": "Posterior extension toward the temporal bone.",
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Orbital surface on Zygomatic bone.",
        "answer": "Contribution to the orbital wall.",
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Lateral surface on Zygomatic bone.",
        "answer": "External cheek prominence.",
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "zygomatic-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Lateral cheek and lateral orbit?",
        "options": [
          "Maxilla",
          "Nasal bone",
          "Lacrimal bone",
          "Zygomatic bone"
        ],
        "correctAnswer": "Zygomatic bone",
        "explanation": "Zygomatic bone: Forms the cheek prominence and contributes to the lateral orbital boundary and zygomatic arch.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "zygomatic-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Zygomatic bone, which landmark fits this description? Superior extension toward the frontal bone.",
        "options": [
          "Frontal process",
          "Temporal process",
          "Orbital surface",
          "Lateral surface"
        ],
        "correctAnswer": "Frontal process",
        "explanation": "Frontal process: Superior extension toward the frontal bone.",
        "targetLandmarkIds": [
          "frontal-process"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "zygomatic-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Zygomatic bone, which landmark fits this description? Posterior extension toward the temporal bone.",
        "options": [
          "Lateral surface",
          "Temporal process",
          "Frontal process",
          "Orbital surface"
        ],
        "correctAnswer": "Temporal process",
        "explanation": "Temporal process: Posterior extension toward the temporal bone.",
        "targetLandmarkIds": [
          "temporal-process"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "zygomatic-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Zygomatic bone, which landmark fits this description? Contribution to the orbital wall.",
        "options": [
          "Temporal process",
          "Lateral surface",
          "Orbital surface",
          "Frontal process"
        ],
        "correctAnswer": "Orbital surface",
        "explanation": "Orbital surface: Contribution to the orbital wall.",
        "targetLandmarkIds": [
          "orbital-surface"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "zygomatic-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Zygomatic bone in the Frontozygomatic suture?",
        "options": [
          "Incus",
          "Stapes",
          "Hyoid bone",
          "Frontal bone"
        ],
        "correctAnswer": "Frontal bone",
        "explanation": "Zygomatic bone and Frontal bone have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "frontal"
        ],
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ]
  },
  "relationships": [
    {
      "id": "relation-frontal",
      "type": "articulates-with",
      "sourceStructureId": "zygomatic",
      "targetStructureId": "frontal",
      "targetStructureName": "Frontal bone",
      "targetSystem": "osteology",
      "description": "Selected contact: Frontozygomatic suture.",
      "landmarkIds": [],
      "referenceIds": [
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-maxilla",
      "type": "articulates-with",
      "sourceStructureId": "zygomatic",
      "targetStructureId": "maxilla",
      "targetStructureName": "Maxilla",
      "targetSystem": "osteology",
      "description": "Selected contact: Zygomaticomaxillary suture.",
      "landmarkIds": [],
      "referenceIds": [
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-temporal",
      "type": "articulates-with",
      "sourceStructureId": "zygomatic",
      "targetStructureId": "temporal",
      "targetStructureName": "Temporal bone",
      "targetSystem": "osteology",
      "description": "Selected contact: Temporozygomatic suture.",
      "landmarkIds": [],
      "referenceIds": [
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-sphenoid",
      "type": "articulates-with",
      "sourceStructureId": "zygomatic",
      "targetStructureId": "sphenoid",
      "targetStructureName": "Sphenoid bone",
      "targetSystem": "osteology",
      "description": "Selected contact: Sphenozygomatic suture.",
      "landmarkIds": [],
      "referenceIds": [
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "geometry": {
    "instances": {
      "zygomatic-right": {
        "structureId": "zygomatic-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "zygomatic_bone_r"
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
      "zygomatic-left": {
        "structureId": "zygomatic-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "zygomatic_bone_l"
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
      "id": "skull",
      "type": "online-reference",
      "title": "OpenStax: Anatomy and Physiology 2e, 7.2 The Skull",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/7-2-the-skull",
      "accessedAt": null,
      "notes": "Reference for review of original educational summary; record is not independently reviewed."
    },
    {
      "id": "neckmuscle",
      "type": "online-reference",
      "title": "OpenStax: Anatomy and Physiology 2e, 11.3 Axial Muscles of the Head, Neck, and Back",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/11-3-axial-muscles-of-the-head-neck-and-back",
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
