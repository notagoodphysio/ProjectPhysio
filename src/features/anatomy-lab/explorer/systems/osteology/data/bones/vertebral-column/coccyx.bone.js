// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "coccyx",
    "name": "Coccyx",
    "boneType": "irregular",
    "division": "axial",
    "region": "Vertebral column",
    "laterality": "midline",
    "paired": false,
    "instanceIds": [
      "coccyx"
    ]
  },
  "summary": "Provides part of the posterior pelvic floor attachment framework.",
  "generalAnatomy": {
    "overview": "Provides part of the posterior pelvic floor attachment framework.",
    "location": "Inferior end of the vertebral column below sacrum",
    "classification": "Irregular bone",
    "parts": [
      "Coccygeal base",
      "Coccygeal cornua",
      "Coccygeal apex"
    ],
    "functions": [
      "Provides part of the posterior pelvic floor attachment framework."
    ],
    "referenceIds": [
      "spine",
      "pelvis",
      "neckmuscle"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Inferior end of the vertebral column below sacrum",
    "referenceIds": [
      "spine",
      "pelvis",
      "neckmuscle"
    ]
  },
  "landmarks": [
    {
      "id": "coccygeal-base",
      "name": "Coccygeal base",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Coccyx",
      "description": "Superior portion facing sacrum.",
      "anatomicalLocation": "Superior portion facing sacrum.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-coccygeus-1"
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
        "spine",
        "pelvis",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "coccygeal-cornua",
      "name": "Coccygeal cornua",
      "latinName": "",
      "synonyms": [],
      "type": "process",
      "region": "Coccyx",
      "description": "Small superior projections of the first coccygeal segment.",
      "anatomicalLocation": "Small superior projections of the first coccygeal segment.",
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
        "spine",
        "pelvis",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "coccygeal-apex",
      "name": "Coccygeal apex",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Coccyx",
      "description": "Inferior tip.",
      "anatomicalLocation": "Inferior tip.",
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
        "spine",
        "pelvis",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "surfacesAndBorders": {
    "surfaces": [
      {
        "id": "surface-coccygeal-base",
        "name": "Coccygeal base",
        "type": "surface",
        "description": "Superior portion facing sacrum.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "coccygeal-base"
        ],
        "attachmentIds": [
          "attachment-coccygeus-1"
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
          "spine",
          "pelvis",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "surface-coccygeal-apex",
        "name": "Coccygeal apex",
        "type": "surface",
        "description": "Inferior tip.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "coccygeal-apex"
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
          "spine",
          "pelvis",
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
      "id": "attachment-coccygeus-1",
      "name": "Coccygeus",
      "type": "muscle-insertion",
      "relatedStructureId": "",
      "relatedStructureName": "Coccygeus",
      "boneRegion": "Coccygeal base",
      "landmarkIds": [
        "coccygeal-base"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Attachment along the lateral coccygeal region.",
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
        "spine",
        "pelvis",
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
      "id": "joint-sacrococcygeal-joint-1",
      "jointId": "",
      "jointName": "Sacrococcygeal joint",
      "articulatingBoneIds": [
        "coccyx",
        "sacrum"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "cartilaginous",
      "jointType": "symphysis",
      "description": "Selected anatomical contact with Sacrum.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "spine",
        "pelvis",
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
    "overview": "Provides part of the posterior pelvic floor attachment framework.",
    "mechanicalFunctions": [
      "Provides part of the posterior pelvic floor attachment framework."
    ],
    "movementRelationships": [
      "Sacrococcygeal joint: Selected anatomical contact with Sacrum."
    ],
    "referenceIds": [
      "spine",
      "pelvis",
      "neckmuscle"
    ]
  },
  "clinicalAnatomy": {
    "overview": "Segment number and fusion vary; model represents a single standard adult coccyx.",
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Sacrococcygeal joint",
        "description": "Anatomical relationship to Sacrum. ",
        "referenceIds": [
          "spine",
          "pelvis",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "referenceIds": [
      "spine",
      "pelvis",
      "neckmuscle"
    ]
  },
  "radiologicalAnatomy": {
    "identificationPoints": [
      "Coccygeal base: Superior portion facing sacrum. Visibility depends on modality and projection.",
      "Coccygeal cornua: Small superior projections of the first coccygeal segment. Visibility depends on modality and projection.",
      "Coccygeal apex: Inferior tip. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "spine",
      "pelvis",
      "neckmuscle"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Coccyx in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Provides part of the posterior pelvic floor attachment framework.",
      "Coccygeal base: Superior portion facing sacrum.",
      "Coccygeal cornua: Small superior projections of the first coccygeal segment.",
      "Coccygeal apex: Inferior tip."
    ],
    "identificationTasks": [
      "coccygeal-base",
      "coccygeal-cornua",
      "coccygeal-apex"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Coccyx.",
      "Identify the Coccygeal base."
    ],
    "flashcards": [
      {
        "question": "Identify Coccygeal base on Coccyx.",
        "answer": "Superior portion facing sacrum.",
        "referenceIds": [
          "spine",
          "pelvis",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Coccygeal cornua on Coccyx.",
        "answer": "Small superior projections of the first coccygeal segment.",
        "referenceIds": [
          "spine",
          "pelvis",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Coccygeal apex on Coccyx.",
        "answer": "Inferior tip.",
        "referenceIds": [
          "spine",
          "pelvis",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "coccyx-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Inferior end of the vertebral column below sacrum?",
        "options": [
          "Sacrum",
          "Rib 2",
          "Rib 3",
          "Coccyx"
        ],
        "correctAnswer": "Coccyx",
        "explanation": "Coccyx: Provides part of the posterior pelvic floor attachment framework.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "spine",
          "pelvis",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "coccyx-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Coccyx, which landmark fits this description? Superior portion facing sacrum.",
        "options": [
          "Coccygeal base",
          "Coccygeal cornua",
          "Coccygeal apex",
          "Articular disc"
        ],
        "correctAnswer": "Coccygeal base",
        "explanation": "Coccygeal base: Superior portion facing sacrum.",
        "targetLandmarkIds": [
          "coccygeal-base"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "spine",
          "pelvis",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "coccyx-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Coccyx, which landmark fits this description? Small superior projections of the first coccygeal segment.",
        "options": [
          "Articular disc",
          "Coccygeal cornua",
          "Coccygeal base",
          "Coccygeal apex"
        ],
        "correctAnswer": "Coccygeal cornua",
        "explanation": "Coccygeal cornua: Small superior projections of the first coccygeal segment.",
        "targetLandmarkIds": [
          "coccygeal-cornua"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "spine",
          "pelvis",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "coccyx-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Coccyx, which landmark fits this description? Inferior tip.",
        "options": [
          "Coccygeal cornua",
          "Articular disc",
          "Coccygeal apex",
          "Coccygeal base"
        ],
        "correctAnswer": "Coccygeal apex",
        "explanation": "Coccygeal apex: Inferior tip.",
        "targetLandmarkIds": [
          "coccygeal-apex"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "spine",
          "pelvis",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "coccyx-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Coccyx in the Sacrococcygeal joint?",
        "options": [
          "Rib 2",
          "Rib 3",
          "Rib 4",
          "Sacrum"
        ],
        "correctAnswer": "Sacrum",
        "explanation": "Coccyx and Sacrum have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "sacrum"
        ],
        "referenceIds": [
          "spine",
          "pelvis",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ]
  },
  "relationships": [
    {
      "id": "relation-sacrum",
      "type": "articulates-with",
      "sourceStructureId": "coccyx",
      "targetStructureId": "sacrum",
      "targetStructureName": "Sacrum",
      "targetSystem": "osteology",
      "description": "Selected contact: Sacrococcygeal joint.",
      "landmarkIds": [],
      "referenceIds": [
        "spine",
        "pelvis",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "geometry": {
    "instances": {
      "coccyx": {
        "structureId": "coccyx",
        "side": "midline",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "coccyx"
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
      "id": "spine",
      "type": "online-reference",
      "title": "OpenStax: Anatomy and Physiology 2e, 7.3 The Vertebral Column",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/7-3-the-vertebral-column",
      "accessedAt": null,
      "notes": "Reference for review of original educational summary; record is not independently reviewed."
    },
    {
      "id": "pelvis",
      "type": "online-reference",
      "title": "OpenStax: Anatomy and Physiology 2e, 8.3 The Pelvic Girdle and Pelvis",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/8-3-the-pelvic-girdle-and-pelvis",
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
