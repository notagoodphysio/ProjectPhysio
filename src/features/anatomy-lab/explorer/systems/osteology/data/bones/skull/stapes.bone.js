// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "stapes",
    "name": "Stapes",
    "boneType": "irregular",
    "division": "axial",
    "region": "Auditory ossicles",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "stapes-right",
      "stapes-left"
    ]
  },
  "summary": "Conveys vibration from the incus to the inner-ear fluid interface.",
  "generalAnatomy": {
    "overview": "Conveys vibration from the incus to the inner-ear fluid interface.",
    "location": "Middle ear, adjacent to oval window",
    "classification": "Irregular bone",
    "parts": [
      "Head",
      "Anterior crus",
      "Posterior crus",
      "Footplate"
    ],
    "functions": [
      "Conveys vibration from the incus to the inner-ear fluid interface."
    ],
    "referenceIds": [
      "ear"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Middle ear, adjacent to oval window",
    "referenceIds": [
      "ear"
    ]
  },
  "landmarks": [
    {
      "id": "head",
      "name": "Head",
      "latinName": "",
      "synonyms": [],
      "type": "head",
      "region": "Stapes",
      "description": "Surfaces contact the incus.",
      "anatomicalLocation": "Surfaces contact the incus.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-stapedius-1"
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
        "ear"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "anterior-crus",
      "name": "Anterior crus",
      "latinName": "",
      "synonyms": [],
      "type": "process",
      "region": "Stapes",
      "description": "Anterior strut connecting head and footplate.",
      "anatomicalLocation": "Anterior strut connecting head and footplate.",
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
      "id": "posterior-crus",
      "name": "Posterior crus",
      "latinName": "",
      "synonyms": [],
      "type": "process",
      "region": "Stapes",
      "description": "Posterior strut connecting head and footplate.",
      "anatomicalLocation": "Posterior strut connecting head and footplate.",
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
      "id": "footplate",
      "name": "Footplate",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Stapes",
      "description": "Base occupying the oval window.",
      "anatomicalLocation": "Base occupying the oval window.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-annular-ligament-2"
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
        "ear"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "surfacesAndBorders": {
    "surfaces": [
      {
        "id": "surface-footplate",
        "name": "Footplate",
        "type": "surface",
        "description": "Base occupying the oval window.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "footplate"
        ],
        "attachmentIds": [
          "attachment-annular-ligament-2"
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
          "ear"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "borders": [],
    "articularSurfaces": []
  },
  "muscularAttachments": [],
  "ligamentousAttachments": [
    {
      "id": "attachment-annular-ligament-2",
      "name": "Annular ligament",
      "type": "ligament",
      "relatedStructureId": "",
      "relatedStructureName": "Annular ligament",
      "boneRegion": "Footplate",
      "landmarkIds": [
        "footplate"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Surrounds the base at the oval window.",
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
        "ear"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "capsularAttachments": [],
  "otherAttachments": [
    {
      "id": "attachment-stapedius-1",
      "name": "Stapedius",
      "type": "tendon",
      "relatedStructureId": "",
      "relatedStructureName": "Stapedius",
      "boneRegion": "Head",
      "landmarkIds": [
        "head"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Tendon attaches on the neck/posterior part near the head.",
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
        "ear"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "articulations": [
    {
      "id": "joint-incudostapedial-joint-1",
      "jointId": "",
      "jointName": "Incudostapedial joint",
      "articulatingBoneIds": [
        "stapes",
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
        "ear"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-stapedial-footplate-at-oval-window-2",
      "jointId": "",
      "jointName": "Stapedial footplate at oval window",
      "articulatingBoneIds": [
        "stapes",
        "temporal"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "fibrous",
      "jointType": "syndesmosis",
      "description": "Annular ligament joins the footplate to the bony window.",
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
    "overview": "Conveys vibration from the incus to the inner-ear fluid interface.",
    "mechanicalFunctions": [
      "Conveys vibration from the incus to the inner-ear fluid interface."
    ],
    "movementRelationships": [
      "Incudostapedial joint: Selected anatomical contact with Incus.",
      "Stapedial footplate at oval window: Annular ligament joins the footplate to the bony window."
    ],
    "referenceIds": [
      "ear"
    ]
  },
  "clinicalAnatomy": {
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Incudostapedial joint",
        "description": "Anatomical relationship to Incus. ",
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-2",
        "name": "Stapedial footplate at oval window",
        "description": "Anatomical relationship to Temporal bone. Annular ligament joins the footplate to the bony window.",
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
      "Head: Surfaces contact the incus. Visibility depends on modality and projection.",
      "Anterior crus: Anterior strut connecting head and footplate. Visibility depends on modality and projection.",
      "Posterior crus: Posterior strut connecting head and footplate. Visibility depends on modality and projection.",
      "Footplate: Base occupying the oval window. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "ear"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Stapes in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Conveys vibration from the incus to the inner-ear fluid interface.",
      "Head: Surfaces contact the incus.",
      "Anterior crus: Anterior strut connecting head and footplate.",
      "Posterior crus: Posterior strut connecting head and footplate."
    ],
    "identificationTasks": [
      "head",
      "anterior-crus",
      "posterior-crus",
      "footplate"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Stapes.",
      "Identify the Head."
    ],
    "flashcards": [
      {
        "question": "Identify Head on Stapes.",
        "answer": "Surfaces contact the incus.",
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Anterior crus on Stapes.",
        "answer": "Anterior strut connecting head and footplate.",
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Posterior crus on Stapes.",
        "answer": "Posterior strut connecting head and footplate.",
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Footplate on Stapes.",
        "answer": "Base occupying the oval window.",
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "stapes-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Middle ear, adjacent to oval window?",
        "options": [
          "Stapes",
          "Malleus",
          "Incus",
          "Axis (C2)"
        ],
        "correctAnswer": "Stapes",
        "explanation": "Stapes: Conveys vibration from the incus to the inner-ear fluid interface.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "stapes-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Stapes, which landmark fits this description? Surfaces contact the incus.",
        "options": [
          "Footplate",
          "Head",
          "Anterior crus",
          "Posterior crus"
        ],
        "correctAnswer": "Head",
        "explanation": "Head: Surfaces contact the incus.",
        "targetLandmarkIds": [
          "head"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "stapes-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Stapes, which landmark fits this description? Anterior strut connecting head and footplate.",
        "options": [
          "Posterior crus",
          "Footplate",
          "Anterior crus",
          "Head"
        ],
        "correctAnswer": "Anterior crus",
        "explanation": "Anterior crus: Anterior strut connecting head and footplate.",
        "targetLandmarkIds": [
          "anterior-crus"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "stapes-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Stapes, which landmark fits this description? Posterior strut connecting head and footplate.",
        "options": [
          "Head",
          "Anterior crus",
          "Footplate",
          "Posterior crus"
        ],
        "correctAnswer": "Posterior crus",
        "explanation": "Posterior crus: Posterior strut connecting head and footplate.",
        "targetLandmarkIds": [
          "posterior-crus"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "ear"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "stapes-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Stapes in the Incudostapedial joint?",
        "options": [
          "Incus",
          "Axis (C2)",
          "C3 cervical vertebra",
          "C4 cervical vertebra"
        ],
        "correctAnswer": "Incus",
        "explanation": "Stapes and Incus have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "incus"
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
      "id": "relation-incus",
      "type": "articulates-with",
      "sourceStructureId": "stapes",
      "targetStructureId": "incus",
      "targetStructureName": "Incus",
      "targetSystem": "osteology",
      "description": "Selected contact: Incudostapedial joint.",
      "landmarkIds": [],
      "referenceIds": [
        "ear"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-temporal",
      "type": "articulates-with",
      "sourceStructureId": "stapes",
      "targetStructureId": "temporal",
      "targetStructureName": "Temporal bone",
      "targetSystem": "osteology",
      "description": "Selected contact: Stapedial footplate at oval window.",
      "landmarkIds": [],
      "referenceIds": [
        "ear"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "geometry": {
    "instances": {
      "stapes-right": {
        "structureId": "stapes-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "stapes_r"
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
      "stapes-left": {
        "structureId": "stapes-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "stapes_l"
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
