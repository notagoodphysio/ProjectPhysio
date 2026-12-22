// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "palatine",
    "name": "Palatine bone",
    "boneType": "irregular",
    "division": "axial",
    "region": "Facial bones",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "palatine-right",
      "palatine-left"
    ]
  },
  "summary": "Contributes to the posterior bony palate and nasal cavity.",
  "generalAnatomy": {
    "overview": "Contributes to the posterior bony palate and nasal cavity.",
    "location": "Posterior hard palate and lateral nasal wall",
    "classification": "Irregular bone",
    "parts": [
      "Horizontal plate",
      "Perpendicular plate",
      "Greater palatine foramen"
    ],
    "functions": [
      "Contributes to the posterior bony palate and nasal cavity."
    ],
    "referenceIds": [
      "skull"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Posterior hard palate and lateral nasal wall",
    "referenceIds": [
      "skull"
    ]
  },
  "landmarks": [
    {
      "id": "horizontal-plate",
      "name": "Horizontal plate",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Palatine bone",
      "description": "Medial plate forming the posterior hard palate.",
      "anatomicalLocation": "Medial plate forming the posterior hard palate.",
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
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "perpendicular-plate",
      "name": "Perpendicular plate",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Palatine bone",
      "description": "Vertical portion of lateral nasal wall.",
      "anatomicalLocation": "Vertical portion of lateral nasal wall.",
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
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "greater-palatine-foramen",
      "name": "Greater palatine foramen",
      "latinName": "",
      "synonyms": [],
      "type": "foramen",
      "region": "Palatine bone",
      "description": "Opening at the posterolateral hard palate for palatine neurovascular structures.",
      "anatomicalLocation": "Opening at the posterolateral hard palate for palatine neurovascular structures.",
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
        "skull"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "surfacesAndBorders": {
    "surfaces": [
      {
        "id": "surface-horizontal-plate",
        "name": "Horizontal plate",
        "type": "surface",
        "description": "Medial plate forming the posterior hard palate.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "horizontal-plate"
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
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "surface-perpendicular-plate",
        "name": "Perpendicular plate",
        "type": "surface",
        "description": "Vertical portion of lateral nasal wall.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "perpendicular-plate"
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
          "skull"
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
      "id": "joint-palatal-suture-1",
      "jointId": "",
      "jointName": "Palatal suture",
      "articulatingBoneIds": [
        "palatine",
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
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-sphenopalatine-contact-2",
      "jointId": "",
      "jointName": "Sphenopalatine contact",
      "articulatingBoneIds": [
        "palatine",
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
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-medial-palatal-contact-3",
      "jointId": "",
      "jointName": "Medial palatal contact",
      "articulatingBoneIds": [
        "palatine",
        "vomer"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "fibrous",
      "jointType": "suture",
      "description": "Selected anatomical contact with Vomer.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "skull"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "neurovascularRelationships": {
    "overview": "Greater palatine foramen: Opening at the posterolateral hard palate for palatine neurovascular structures.",
    "referenceIds": [
      "skull"
    ]
  },
  "internalArchitecture": {
    "overview": "Bone contains cortical and trabecular tissue in proportions that vary by site and morphology. No specimen-specific section measurements are supplied.",
    "referenceIds": [
      "histology"
    ]
  },
  "biomechanics": {
    "overview": "Contributes to the posterior bony palate and nasal cavity.",
    "mechanicalFunctions": [
      "Contributes to the posterior bony palate and nasal cavity."
    ],
    "movementRelationships": [
      "Palatal suture: Selected anatomical contact with Maxilla.",
      "Sphenopalatine contact: Selected anatomical contact with Sphenoid bone.",
      "Medial palatal contact: Selected anatomical contact with Vomer."
    ],
    "referenceIds": [
      "skull"
    ]
  },
  "clinicalAnatomy": {
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Palatal suture",
        "description": "Anatomical relationship to Maxilla. ",
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-2",
        "name": "Sphenopalatine contact",
        "description": "Anatomical relationship to Sphenoid bone. ",
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-3",
        "name": "Medial palatal contact",
        "description": "Anatomical relationship to Vomer. ",
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "neurovascularCorrelations": [
      {
        "id": "clinical-greater-palatine-foramen",
        "name": "Greater palatine foramen",
        "description": "Opening at the posterolateral hard palate for palatine neurovascular structures.",
        "affectedLandmarkIds": [
          "greater-palatine-foramen"
        ],
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "referenceIds": [
      "skull"
    ]
  },
  "radiologicalAnatomy": {
    "identificationPoints": [
      "Horizontal plate: Medial plate forming the posterior hard palate. Visibility depends on modality and projection.",
      "Perpendicular plate: Vertical portion of lateral nasal wall. Visibility depends on modality and projection.",
      "Greater palatine foramen: Opening at the posterolateral hard palate for palatine neurovascular structures. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "skull"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Palatine bone in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Contributes to the posterior bony palate and nasal cavity.",
      "Horizontal plate: Medial plate forming the posterior hard palate.",
      "Perpendicular plate: Vertical portion of lateral nasal wall.",
      "Greater palatine foramen: Opening at the posterolateral hard palate for palatine neurovascular structures."
    ],
    "identificationTasks": [
      "horizontal-plate",
      "perpendicular-plate",
      "greater-palatine-foramen"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Palatine bone.",
      "Identify the Horizontal plate."
    ],
    "flashcards": [
      {
        "question": "Identify Horizontal plate on Palatine bone.",
        "answer": "Medial plate forming the posterior hard palate.",
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Perpendicular plate on Palatine bone.",
        "answer": "Vertical portion of lateral nasal wall.",
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Greater palatine foramen on Palatine bone.",
        "answer": "Opening at the posterolateral hard palate for palatine neurovascular structures.",
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "palatine-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Posterior hard palate and lateral nasal wall?",
        "options": [
          "Zygomatic bone",
          "Nasal bone",
          "Palatine bone",
          "Maxilla"
        ],
        "correctAnswer": "Palatine bone",
        "explanation": "Palatine bone: Contributes to the posterior bony palate and nasal cavity.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "palatine-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Palatine bone, which landmark fits this description? Medial plate forming the posterior hard palate.",
        "options": [
          "Perpendicular plate",
          "Greater palatine foramen",
          "Articular disc",
          "Horizontal plate"
        ],
        "correctAnswer": "Horizontal plate",
        "explanation": "Horizontal plate: Medial plate forming the posterior hard palate.",
        "targetLandmarkIds": [
          "horizontal-plate"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "palatine-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Palatine bone, which landmark fits this description? Vertical portion of lateral nasal wall.",
        "options": [
          "Perpendicular plate",
          "Horizontal plate",
          "Greater palatine foramen",
          "Articular disc"
        ],
        "correctAnswer": "Perpendicular plate",
        "explanation": "Perpendicular plate: Vertical portion of lateral nasal wall.",
        "targetLandmarkIds": [
          "perpendicular-plate"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "palatine-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Palatine bone, which landmark fits this description? Opening at the posterolateral hard palate for palatine neurovascular structures.",
        "options": [
          "Articular disc",
          "Greater palatine foramen",
          "Horizontal plate",
          "Perpendicular plate"
        ],
        "correctAnswer": "Greater palatine foramen",
        "explanation": "Greater palatine foramen: Opening at the posterolateral hard palate for palatine neurovascular structures.",
        "targetLandmarkIds": [
          "greater-palatine-foramen"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "palatine-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Palatine bone in the Palatal suture?",
        "options": [
          "Axis (C2)",
          "C3 cervical vertebra",
          "Maxilla",
          "Atlas (C1)"
        ],
        "correctAnswer": "Maxilla",
        "explanation": "Palatine bone and Maxilla have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "maxilla"
        ],
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      }
    ]
  },
  "relationships": [
    {
      "id": "relation-maxilla",
      "type": "articulates-with",
      "sourceStructureId": "palatine",
      "targetStructureId": "maxilla",
      "targetStructureName": "Maxilla",
      "targetSystem": "osteology",
      "description": "Selected contact: Palatal suture.",
      "landmarkIds": [],
      "referenceIds": [
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-sphenoid",
      "type": "articulates-with",
      "sourceStructureId": "palatine",
      "targetStructureId": "sphenoid",
      "targetStructureName": "Sphenoid bone",
      "targetSystem": "osteology",
      "description": "Selected contact: Sphenopalatine contact.",
      "landmarkIds": [],
      "referenceIds": [
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-vomer",
      "type": "articulates-with",
      "sourceStructureId": "palatine",
      "targetStructureId": "vomer",
      "targetStructureName": "Vomer",
      "targetSystem": "osteology",
      "description": "Selected contact: Medial palatal contact.",
      "landmarkIds": [],
      "referenceIds": [
        "skull"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "geometry": {
    "instances": {
      "palatine-right": {
        "structureId": "palatine-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "palatine_bone_r"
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
      "palatine-left": {
        "structureId": "palatine-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "palatine_bone_l"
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
