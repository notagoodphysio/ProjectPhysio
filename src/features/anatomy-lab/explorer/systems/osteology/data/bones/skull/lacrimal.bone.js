// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "lacrimal",
    "name": "Lacrimal bone",
    "boneType": "flat",
    "division": "axial",
    "region": "Facial bones",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "lacrimal-right",
      "lacrimal-left"
    ]
  },
  "summary": "Contributes to the bony route of tear drainage.",
  "generalAnatomy": {
    "overview": "Contributes to the bony route of tear drainage.",
    "location": "Anterior medial orbital wall",
    "classification": "Flat bone",
    "parts": [
      "Lacrimal groove",
      "Posterior lacrimal crest",
      "Orbital surface"
    ],
    "functions": [
      "Contributes to the bony route of tear drainage."
    ],
    "referenceIds": [
      "skull"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Anterior medial orbital wall",
    "referenceIds": [
      "skull"
    ]
  },
  "landmarks": [
    {
      "id": "lacrimal-groove",
      "name": "Lacrimal groove",
      "latinName": "",
      "synonyms": [],
      "type": "groove",
      "region": "Lacrimal bone",
      "description": "Groove contributing to the lacrimal sac fossa.",
      "anatomicalLocation": "Groove contributing to the lacrimal sac fossa.",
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
      "id": "posterior-lacrimal-crest",
      "name": "Posterior lacrimal crest",
      "latinName": "",
      "synonyms": [],
      "type": "crest",
      "region": "Lacrimal bone",
      "description": "Ridge behind the lacrimal groove.",
      "anatomicalLocation": "Ridge behind the lacrimal groove.",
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
      "id": "orbital-surface",
      "name": "Orbital surface",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Lacrimal bone",
      "description": "Faces the medial orbital contents.",
      "anatomicalLocation": "Faces the medial orbital contents.",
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
        "id": "surface-orbital-surface",
        "name": "Orbital surface",
        "type": "surface",
        "description": "Faces the medial orbital contents.",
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
      "id": "joint-frontolacrimal-contact-1",
      "jointId": "",
      "jointName": "Frontolacrimal contact",
      "articulatingBoneIds": [
        "lacrimal",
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
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-lacrimal-maxillary-contact-2",
      "jointId": "",
      "jointName": "Lacrimal-maxillary contact",
      "articulatingBoneIds": [
        "lacrimal",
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
      "id": "joint-lacrimal-ethmoid-contact-3",
      "jointId": "",
      "jointName": "Lacrimal-ethmoid contact",
      "articulatingBoneIds": [
        "lacrimal",
        "ethmoid"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "fibrous",
      "jointType": "suture",
      "description": "Selected anatomical contact with Ethmoid bone.",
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
  "internalArchitecture": {
    "overview": "Bone contains cortical and trabecular tissue in proportions that vary by site and morphology. No specimen-specific section measurements are supplied.",
    "referenceIds": [
      "histology"
    ]
  },
  "biomechanics": {
    "overview": "Contributes to the bony route of tear drainage.",
    "mechanicalFunctions": [
      "Contributes to the bony route of tear drainage."
    ],
    "movementRelationships": [
      "Frontolacrimal contact: Selected anatomical contact with Frontal bone.",
      "Lacrimal-maxillary contact: Selected anatomical contact with Maxilla.",
      "Lacrimal-ethmoid contact: Selected anatomical contact with Ethmoid bone."
    ],
    "referenceIds": [
      "skull"
    ]
  },
  "clinicalAnatomy": {
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Frontolacrimal contact",
        "description": "Anatomical relationship to Frontal bone. ",
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-2",
        "name": "Lacrimal-maxillary contact",
        "description": "Anatomical relationship to Maxilla. ",
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-3",
        "name": "Lacrimal-ethmoid contact",
        "description": "Anatomical relationship to Ethmoid bone. ",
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
      "Lacrimal groove: Groove contributing to the lacrimal sac fossa. Visibility depends on modality and projection.",
      "Posterior lacrimal crest: Ridge behind the lacrimal groove. Visibility depends on modality and projection.",
      "Orbital surface: Faces the medial orbital contents. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "skull"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Lacrimal bone in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Contributes to the bony route of tear drainage.",
      "Lacrimal groove: Groove contributing to the lacrimal sac fossa.",
      "Posterior lacrimal crest: Ridge behind the lacrimal groove.",
      "Orbital surface: Faces the medial orbital contents."
    ],
    "identificationTasks": [
      "lacrimal-groove",
      "posterior-lacrimal-crest",
      "orbital-surface"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Lacrimal bone.",
      "Identify the Lacrimal groove."
    ],
    "flashcards": [
      {
        "question": "Identify Lacrimal groove on Lacrimal bone.",
        "answer": "Groove contributing to the lacrimal sac fossa.",
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Posterior lacrimal crest on Lacrimal bone.",
        "answer": "Ridge behind the lacrimal groove.",
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Orbital surface on Lacrimal bone.",
        "answer": "Faces the medial orbital contents.",
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "lacrimal-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Anterior medial orbital wall?",
        "options": [
          "Nasal bone",
          "Lacrimal bone",
          "Maxilla",
          "Zygomatic bone"
        ],
        "correctAnswer": "Lacrimal bone",
        "explanation": "Lacrimal bone: Contributes to the bony route of tear drainage.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "lacrimal-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Lacrimal bone, which landmark fits this description? Groove contributing to the lacrimal sac fossa.",
        "options": [
          "Orbital surface",
          "Articular disc",
          "Lacrimal groove",
          "Posterior lacrimal crest"
        ],
        "correctAnswer": "Lacrimal groove",
        "explanation": "Lacrimal groove: Groove contributing to the lacrimal sac fossa.",
        "targetLandmarkIds": [
          "lacrimal-groove"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "lacrimal-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Lacrimal bone, which landmark fits this description? Ridge behind the lacrimal groove.",
        "options": [
          "Lacrimal groove",
          "Orbital surface",
          "Articular disc",
          "Posterior lacrimal crest"
        ],
        "correctAnswer": "Posterior lacrimal crest",
        "explanation": "Posterior lacrimal crest: Ridge behind the lacrimal groove.",
        "targetLandmarkIds": [
          "posterior-lacrimal-crest"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "lacrimal-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Lacrimal bone, which landmark fits this description? Faces the medial orbital contents.",
        "options": [
          "Orbital surface",
          "Lacrimal groove",
          "Posterior lacrimal crest",
          "Articular disc"
        ],
        "correctAnswer": "Orbital surface",
        "explanation": "Orbital surface: Faces the medial orbital contents.",
        "targetLandmarkIds": [
          "orbital-surface"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "lacrimal-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Lacrimal bone in the Frontolacrimal contact?",
        "options": [
          "Axis (C2)",
          "Frontal bone",
          "Hyoid bone",
          "Atlas (C1)"
        ],
        "correctAnswer": "Frontal bone",
        "explanation": "Lacrimal bone and Frontal bone have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "frontal"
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
      "id": "relation-frontal",
      "type": "articulates-with",
      "sourceStructureId": "lacrimal",
      "targetStructureId": "frontal",
      "targetStructureName": "Frontal bone",
      "targetSystem": "osteology",
      "description": "Selected contact: Frontolacrimal contact.",
      "landmarkIds": [],
      "referenceIds": [
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-maxilla",
      "type": "articulates-with",
      "sourceStructureId": "lacrimal",
      "targetStructureId": "maxilla",
      "targetStructureName": "Maxilla",
      "targetSystem": "osteology",
      "description": "Selected contact: Lacrimal-maxillary contact.",
      "landmarkIds": [],
      "referenceIds": [
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-ethmoid",
      "type": "articulates-with",
      "sourceStructureId": "lacrimal",
      "targetStructureId": "ethmoid",
      "targetStructureName": "Ethmoid bone",
      "targetSystem": "osteology",
      "description": "Selected contact: Lacrimal-ethmoid contact.",
      "landmarkIds": [],
      "referenceIds": [
        "skull"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "geometry": {
    "instances": {
      "lacrimal-right": {
        "structureId": "lacrimal-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "lacrimal_bone_r"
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
      "lacrimal-left": {
        "structureId": "lacrimal-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "lacrimal_bone_l"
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
