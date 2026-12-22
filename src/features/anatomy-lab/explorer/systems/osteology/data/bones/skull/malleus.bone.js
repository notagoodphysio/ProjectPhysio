// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "malleus",
    "name": "Malleus",
    "boneType": "irregular",
    "division": "axial",
    "region": "Auditory ossicles",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "malleus-right",
      "malleus-left"
    ]
  },
  "summary": "Transfers tympanic membrane vibration toward the incus.",
  "generalAnatomy": {
    "overview": "Transfers tympanic membrane vibration toward the incus.",
    "location": "Middle ear, lateral ossicular chain",
    "classification": "Irregular bone",
    "parts": [
      "Head",
      "Neck",
      "Manubrium",
      "Lateral process"
    ],
    "functions": [
      "Transfers tympanic membrane vibration toward the incus."
    ],
    "referenceIds": [
      "ear",
      "skull"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Middle ear, lateral ossicular chain",
    "referenceIds": [
      "ear",
      "skull"
    ]
  },
  "landmarks": [
    {
      "id": "head",
      "name": "Head",
      "latinName": "",
      "synonyms": [],
      "type": "head",
      "region": "Malleus",
      "description": "Rounded superior area articulating with the incus.",
      "anatomicalLocation": "Rounded superior area articulating with the incus.",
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
        "ear",
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "neck",
      "name": "Neck",
      "latinName": "",
      "synonyms": [],
      "type": "neck",
      "region": "Malleus",
      "description": "Narrow portion below the head.",
      "anatomicalLocation": "Narrow portion below the head.",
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
        "ear",
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "manubrium",
      "name": "Manubrium",
      "latinName": "",
      "synonyms": [],
      "type": "process",
      "region": "Malleus",
      "description": "Handle attached to the tympanic membrane.",
      "anatomicalLocation": "Handle attached to the tympanic membrane.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-tensor-tympani-1"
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
        "ear",
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "lateral-process",
      "name": "Lateral process",
      "latinName": "",
      "synonyms": [],
      "type": "process",
      "region": "Malleus",
      "description": "Short projection near the handle.",
      "anatomicalLocation": "Short projection near the handle.",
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
        "ear",
        "skull"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "surfacesAndBorders": {
    "surfaces": [],
    "borders": [],
    "articularSurfaces": []
  },
  "muscularAttachments": [],
  "ligamentousAttachments": [],
  "capsularAttachments": [],
  "otherAttachments": [
    {
      "id": "attachment-tensor-tympani-1",
      "name": "Tensor tympani",
      "type": "tendon",
      "relatedStructureId": "",
      "relatedStructureName": "Tensor tympani",
      "boneRegion": "Manubrium",
      "landmarkIds": [
        "manubrium"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Tendon attachment near the proximal handle.",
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
        "ear",
        "skull"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "articulations": [
    {
      "id": "joint-incudomalleolar-joint-1",
      "jointId": "",
      "jointName": "Incudomalleolar joint",
      "articulatingBoneIds": [
        "malleus",
        "incus"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "synovial",
      "description": "Selected anatomical contact with Incus.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "ear",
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
    "overview": "Transfers tympanic membrane vibration toward the incus.",
    "mechanicalFunctions": [
      "Transfers tympanic membrane vibration toward the incus."
    ],
    "movementRelationships": [
      "Incudomalleolar joint: Selected anatomical contact with Incus."
    ],
    "referenceIds": [
      "ear",
      "skull"
    ]
  },
  "clinicalAnatomy": {
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Incudomalleolar joint",
        "description": "Anatomical relationship to Incus. ",
        "referenceIds": [
          "ear",
          "skull"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "referenceIds": [
      "ear",
      "skull"
    ]
  },
  "radiologicalAnatomy": {
    "identificationPoints": [
      "Head: Rounded superior area articulating with the incus. Visibility depends on modality and projection.",
      "Neck: Narrow portion below the head. Visibility depends on modality and projection.",
      "Manubrium: Handle attached to the tympanic membrane. Visibility depends on modality and projection.",
      "Lateral process: Short projection near the handle. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "ear",
      "skull"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Malleus in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Transfers tympanic membrane vibration toward the incus.",
      "Head: Rounded superior area articulating with the incus.",
      "Neck: Narrow portion below the head.",
      "Manubrium: Handle attached to the tympanic membrane."
    ],
    "identificationTasks": [
      "head",
      "neck",
      "manubrium",
      "lateral-process"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Malleus.",
      "Identify the Head."
    ],
    "flashcards": [
      {
        "question": "Identify Head on Malleus.",
        "answer": "Rounded superior area articulating with the incus.",
        "referenceIds": [
          "ear",
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Neck on Malleus.",
        "answer": "Narrow portion below the head.",
        "referenceIds": [
          "ear",
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Manubrium on Malleus.",
        "answer": "Handle attached to the tympanic membrane.",
        "referenceIds": [
          "ear",
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Lateral process on Malleus.",
        "answer": "Short projection near the handle.",
        "referenceIds": [
          "ear",
          "skull"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "malleus-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Middle ear, lateral ossicular chain?",
        "options": [
          "Stapes",
          "Hyoid bone",
          "Malleus",
          "Incus"
        ],
        "correctAnswer": "Malleus",
        "explanation": "Malleus: Transfers tympanic membrane vibration toward the incus.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "ear",
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "malleus-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Malleus, which landmark fits this description? Rounded superior area articulating with the incus.",
        "options": [
          "Neck",
          "Manubrium",
          "Lateral process",
          "Head"
        ],
        "correctAnswer": "Head",
        "explanation": "Head: Rounded superior area articulating with the incus.",
        "targetLandmarkIds": [
          "head"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "ear",
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "malleus-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Malleus, which landmark fits this description? Narrow portion below the head.",
        "options": [
          "Neck",
          "Head",
          "Manubrium",
          "Lateral process"
        ],
        "correctAnswer": "Neck",
        "explanation": "Neck: Narrow portion below the head.",
        "targetLandmarkIds": [
          "neck"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "ear",
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "malleus-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Malleus, which landmark fits this description? Handle attached to the tympanic membrane.",
        "options": [
          "Lateral process",
          "Manubrium",
          "Head",
          "Neck"
        ],
        "correctAnswer": "Manubrium",
        "explanation": "Manubrium: Handle attached to the tympanic membrane.",
        "targetLandmarkIds": [
          "manubrium"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "ear",
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "malleus-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Malleus in the Incudomalleolar joint?",
        "options": [
          "Atlas (C1)",
          "Axis (C2)",
          "Incus",
          "Hyoid bone"
        ],
        "correctAnswer": "Incus",
        "explanation": "Malleus and Incus have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "incus"
        ],
        "referenceIds": [
          "ear",
          "skull"
        ],
        "reviewStatus": "pending-review"
      }
    ]
  },
  "relationships": [
    {
      "id": "relation-incus",
      "type": "articulates-with",
      "sourceStructureId": "malleus",
      "targetStructureId": "incus",
      "targetStructureName": "Incus",
      "targetSystem": "osteology",
      "description": "Selected contact: Incudomalleolar joint.",
      "landmarkIds": [],
      "referenceIds": [
        "ear",
        "skull"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "geometry": {
    "instances": {
      "malleus-right": {
        "structureId": "malleus-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "malleus_r"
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
      "malleus-left": {
        "structureId": "malleus-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "malleus_l"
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
