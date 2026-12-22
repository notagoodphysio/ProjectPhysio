// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "incus",
    "name": "Incus",
    "boneType": "irregular",
    "division": "axial",
    "region": "Auditory ossicles",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "incus-right",
      "incus-left"
    ]
  },
  "summary": "Relays sound-induced motion through the ossicular chain.",
  "generalAnatomy": {
    "overview": "Relays sound-induced motion through the ossicular chain.",
    "location": "Middle ear, between malleus and stapes",
    "classification": "Irregular bone",
    "parts": [
      "Body",
      "Short process",
      "Long process",
      "Lenticular process"
    ],
    "functions": [
      "Relays sound-induced motion through the ossicular chain."
    ],
    "referenceIds": [
      "ear"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Middle ear, between malleus and stapes",
    "referenceIds": [
      "ear"
    ]
  },
  "landmarks": [
    {
      "id": "body",
      "name": "Body",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Incus",
      "description": "Proximal portion communicating with the malleus.",
      "anatomicalLocation": "Proximal portion communicating with the malleus.",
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
        "ear"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "short-process",
      "name": "Short process",
      "latinName": "",
      "synonyms": [],
      "type": "process",
      "region": "Incus",
      "description": "Posterior projection anchoring to the middle ear region.",
      "anatomicalLocation": "Posterior projection anchoring to the middle ear region.",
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
        "ear"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "long-process",
      "name": "Long process",
      "latinName": "",
      "synonyms": [],
      "type": "process",
      "region": "Incus",
      "description": "Descends toward the stapes.",
      "anatomicalLocation": "Descends toward the stapes.",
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
        "ear"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "lenticular-process",
      "name": "Lenticular process",
      "latinName": "",
      "synonyms": [],
      "type": "process",
      "region": "Incus",
      "description": "Small terminal region at the incudostapedial joint.",
      "anatomicalLocation": "Small terminal region at the incudostapedial joint.",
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
        "ear"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "surfacesAndBorders": {
    "surfaces": [
      {
        "id": "surface-body",
        "name": "Body",
        "type": "surface",
        "description": "Proximal portion communicating with the malleus.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "body"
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
          "ear"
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
      "id": "joint-incudomalleolar-joint-1",
      "jointId": "",
      "jointName": "Incudomalleolar joint",
      "articulatingBoneIds": [
        "incus",
        "malleus"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "synovial",
      "description": "Selected anatomical contact with Malleus.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "ear"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-incudostapedial-joint-2",
      "jointId": "",
      "jointName": "Incudostapedial joint",
      "articulatingBoneIds": [
        "incus",
        "stapes"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "synovial",
      "description": "Selected anatomical contact with Stapes.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "ear"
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
    "overview": "Relays sound-induced motion through the ossicular chain.",
    "mechanicalFunctions": [
      "Relays sound-induced motion through the ossicular chain."
    ],
    "movementRelationships": [
      "Incudomalleolar joint: Selected anatomical contact with Malleus.",
      "Incudostapedial joint: Selected anatomical contact with Stapes."
    ],
    "referenceIds": [
      "ear"
    ]
  },
  "clinicalAnatomy": {
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Incudomalleolar joint",
        "description": "Anatomical relationship to Malleus. ",
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-2",
        "name": "Incudostapedial joint",
        "description": "Anatomical relationship to Stapes. ",
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "referenceIds": [
      "ear"
    ]
  },
  "radiologicalAnatomy": {
    "identificationPoints": [
      "Body: Proximal portion communicating with the malleus. Visibility depends on modality and projection.",
      "Short process: Posterior projection anchoring to the middle ear region. Visibility depends on modality and projection.",
      "Long process: Descends toward the stapes. Visibility depends on modality and projection.",
      "Lenticular process: Small terminal region at the incudostapedial joint. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "ear"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Incus in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Relays sound-induced motion through the ossicular chain.",
      "Body: Proximal portion communicating with the malleus.",
      "Short process: Posterior projection anchoring to the middle ear region.",
      "Long process: Descends toward the stapes."
    ],
    "identificationTasks": [
      "body",
      "short-process",
      "long-process",
      "lenticular-process"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Incus.",
      "Identify the Body."
    ],
    "flashcards": [
      {
        "question": "Identify Body on Incus.",
        "answer": "Proximal portion communicating with the malleus.",
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Short process on Incus.",
        "answer": "Posterior projection anchoring to the middle ear region.",
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Long process on Incus.",
        "answer": "Descends toward the stapes.",
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Lenticular process on Incus.",
        "answer": "Small terminal region at the incudostapedial joint.",
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "incus-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Middle ear, between malleus and stapes?",
        "options": [
          "Malleus",
          "Stapes",
          "Atlas (C1)",
          "Incus"
        ],
        "correctAnswer": "Incus",
        "explanation": "Incus: Relays sound-induced motion through the ossicular chain.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "incus-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Incus, which landmark fits this description? Proximal portion communicating with the malleus.",
        "options": [
          "Body",
          "Short process",
          "Long process",
          "Lenticular process"
        ],
        "correctAnswer": "Body",
        "explanation": "Body: Proximal portion communicating with the malleus.",
        "targetLandmarkIds": [
          "body"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "incus-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Incus, which landmark fits this description? Posterior projection anchoring to the middle ear region.",
        "options": [
          "Lenticular process",
          "Short process",
          "Body",
          "Long process"
        ],
        "correctAnswer": "Short process",
        "explanation": "Short process: Posterior projection anchoring to the middle ear region.",
        "targetLandmarkIds": [
          "short-process"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "incus-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Incus, which landmark fits this description? Descends toward the stapes.",
        "options": [
          "Short process",
          "Lenticular process",
          "Long process",
          "Body"
        ],
        "correctAnswer": "Long process",
        "explanation": "Long process: Descends toward the stapes.",
        "targetLandmarkIds": [
          "long-process"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "incus-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Incus in the Incudomalleolar joint?",
        "options": [
          "Atlas (C1)",
          "Axis (C2)",
          "C3 cervical vertebra",
          "Malleus"
        ],
        "correctAnswer": "Malleus",
        "explanation": "Incus and Malleus have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "malleus"
        ],
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      }
    ]
  },
  "relationships": [
    {
      "id": "relation-malleus",
      "type": "articulates-with",
      "sourceStructureId": "incus",
      "targetStructureId": "malleus",
      "targetStructureName": "Malleus",
      "targetSystem": "osteology",
      "description": "Selected contact: Incudomalleolar joint.",
      "landmarkIds": [],
      "referenceIds": [
        "ear"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-stapes",
      "type": "articulates-with",
      "sourceStructureId": "incus",
      "targetStructureId": "stapes",
      "targetStructureName": "Stapes",
      "targetSystem": "osteology",
      "description": "Selected contact: Incudostapedial joint.",
      "landmarkIds": [],
      "referenceIds": [
        "ear"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "geometry": {
    "instances": {
      "incus-right": {
        "structureId": "incus-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "incus_r"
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
      "incus-left": {
        "structureId": "incus-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "incus_l"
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
      "id": "ear",
      "type": "online-reference",
      "title": "StatPearls: Ossiculoplasty, anatomy and physiology",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://www.ncbi.nlm.nih.gov/books/NBK563162/",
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
