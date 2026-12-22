// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "mandible",
    "name": "Mandible",
    "boneType": "irregular",
    "division": "axial",
    "region": "Facial bones",
    "laterality": "midline",
    "paired": false,
    "instanceIds": [
      "mandible"
    ]
  },
  "summary": "Supports the lower teeth and moves at the temporomandibular joints.",
  "generalAnatomy": {
    "overview": "Supports the lower teeth and moves at the temporomandibular joints.",
    "location": "Lower jaw",
    "classification": "Irregular bone",
    "parts": [
      "Body of mandible",
      "Ramus",
      "Angle of mandible",
      "Condylar process",
      "Coronoid process",
      "Mental foramen",
      "Mandibular foramen"
    ],
    "functions": [
      "Supports the lower teeth and moves at the temporomandibular joints."
    ],
    "referenceIds": [
      "skull",
      "neckmuscle"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Lower jaw",
    "referenceIds": [
      "skull",
      "neckmuscle"
    ]
  },
  "landmarks": [
    {
      "id": "body-of-mandible",
      "name": "Body of mandible",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Mandible",
      "description": "Horizontal tooth-bearing portion.",
      "anatomicalLocation": "Horizontal tooth-bearing portion.",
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
      "id": "ramus",
      "name": "Ramus",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Mandible",
      "description": "Vertical posterior portion.",
      "anatomicalLocation": "Vertical posterior portion.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-masseter-2"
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
    },
    {
      "id": "angle-of-mandible",
      "name": "Angle of mandible",
      "latinName": "",
      "synonyms": [],
      "type": "other",
      "region": "Mandible",
      "description": "Junction of the body and ramus.",
      "anatomicalLocation": "Junction of the body and ramus.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-medial-pterygoid-3"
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
    },
    {
      "id": "condylar-process",
      "name": "Condylar process",
      "latinName": "",
      "synonyms": [],
      "type": "process",
      "region": "Mandible",
      "description": "Posterior superior ramal projection contacting the temporal bone.",
      "anatomicalLocation": "Posterior superior ramal projection contacting the temporal bone.",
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
      "id": "coronoid-process",
      "name": "Coronoid process",
      "latinName": "",
      "synonyms": [],
      "type": "process",
      "region": "Mandible",
      "description": "Anterior superior ramal projection.",
      "anatomicalLocation": "Anterior superior ramal projection.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-temporalis-1"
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
    },
    {
      "id": "mental-foramen",
      "name": "Mental foramen",
      "latinName": "",
      "synonyms": [],
      "type": "foramen",
      "region": "Mandible",
      "description": "External opening on the mandibular body.",
      "anatomicalLocation": "External opening on the mandibular body.",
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
      "id": "mandibular-foramen",
      "name": "Mandibular foramen",
      "latinName": "",
      "synonyms": [],
      "type": "foramen",
      "region": "Mandible",
      "description": "Medial ramal entrance to the mandibular canal.",
      "anatomicalLocation": "Medial ramal entrance to the mandibular canal.",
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
    }
  ],
  "surfacesAndBorders": {
    "surfaces": [
      {
        "id": "surface-body-of-mandible",
        "name": "Body of mandible",
        "type": "surface",
        "description": "Horizontal tooth-bearing portion.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "body-of-mandible"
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
        "id": "surface-ramus",
        "name": "Ramus",
        "type": "surface",
        "description": "Vertical posterior portion.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "ramus"
        ],
        "attachmentIds": [
          "attachment-masseter-2"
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
      "id": "attachment-temporalis-1",
      "name": "Temporalis",
      "type": "muscle-insertion",
      "relatedStructureId": "",
      "relatedStructureName": "Temporalis",
      "boneRegion": "Coronoid process",
      "landmarkIds": [
        "coronoid-process"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Distal attachment on the coronoid process and anterior ramus.",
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
    },
    {
      "id": "attachment-masseter-2",
      "name": "Masseter",
      "type": "muscle-insertion",
      "relatedStructureId": "",
      "relatedStructureName": "Masseter",
      "boneRegion": "Ramus",
      "landmarkIds": [
        "ramus"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Lateral ramus and angle.",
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
    },
    {
      "id": "attachment-medial-pterygoid-3",
      "name": "Medial pterygoid",
      "type": "muscle-insertion",
      "relatedStructureId": "",
      "relatedStructureName": "Medial pterygoid",
      "boneRegion": "Angle of mandible",
      "landmarkIds": [
        "angle-of-mandible"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Medial angle and ramus.",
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
      "id": "joint-temporomandibular-joint-1",
      "jointId": "",
      "jointName": "Temporomandibular joint",
      "articulatingBoneIds": [
        "mandible",
        "temporal"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "synovial",
      "description": "Rotation and translation of the mandibular condyle are coordinated through the articular disc.",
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
    "overview": "Supports the lower teeth and moves at the temporomandibular joints.",
    "mechanicalFunctions": [
      "Supports the lower teeth and moves at the temporomandibular joints."
    ],
    "movementRelationships": [
      "Temporomandibular joint: Rotation and translation of the mandibular condyle are coordinated through the articular disc."
    ],
    "referenceIds": [
      "skull",
      "neckmuscle"
    ]
  },
  "clinicalAnatomy": {
    "overview": "The mandibular and mental foramina are important landmarks for the inferior alveolar and mental neurovascular pathways.",
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Temporomandibular joint",
        "description": "Anatomical relationship to Temporal bone. Rotation and translation of the mandibular condyle are coordinated through the articular disc.",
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
      "Body of mandible: Horizontal tooth-bearing portion. Visibility depends on modality and projection.",
      "Ramus: Vertical posterior portion. Visibility depends on modality and projection.",
      "Angle of mandible: Junction of the body and ramus. Visibility depends on modality and projection.",
      "Condylar process: Posterior superior ramal projection contacting the temporal bone. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "skull",
      "neckmuscle"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Mandible in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Supports the lower teeth and moves at the temporomandibular joints.",
      "Body of mandible: Horizontal tooth-bearing portion.",
      "Ramus: Vertical posterior portion.",
      "Angle of mandible: Junction of the body and ramus."
    ],
    "identificationTasks": [
      "body-of-mandible",
      "ramus",
      "angle-of-mandible",
      "condylar-process",
      "coronoid-process",
      "mental-foramen",
      "mandibular-foramen"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Mandible.",
      "Identify the Body of mandible."
    ],
    "flashcards": [
      {
        "question": "Identify Body of mandible on Mandible.",
        "answer": "Horizontal tooth-bearing portion.",
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Ramus on Mandible.",
        "answer": "Vertical posterior portion.",
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Angle of mandible on Mandible.",
        "answer": "Junction of the body and ramus.",
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Condylar process on Mandible.",
        "answer": "Posterior superior ramal projection contacting the temporal bone.",
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Coronoid process on Mandible.",
        "answer": "Anterior superior ramal projection.",
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "mandible-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Lower jaw?",
        "options": [
          "Nasal bone",
          "Mandible",
          "Maxilla",
          "Zygomatic bone"
        ],
        "correctAnswer": "Mandible",
        "explanation": "Mandible: Supports the lower teeth and moves at the temporomandibular joints.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "mandible-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Mandible, which landmark fits this description? Horizontal tooth-bearing portion.",
        "options": [
          "Angle of mandible",
          "Condylar process",
          "Body of mandible",
          "Ramus"
        ],
        "correctAnswer": "Body of mandible",
        "explanation": "Body of mandible: Horizontal tooth-bearing portion.",
        "targetLandmarkIds": [
          "body-of-mandible"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "mandible-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Mandible, which landmark fits this description? Vertical posterior portion.",
        "options": [
          "Body of mandible",
          "Angle of mandible",
          "Condylar process",
          "Ramus"
        ],
        "correctAnswer": "Ramus",
        "explanation": "Ramus: Vertical posterior portion.",
        "targetLandmarkIds": [
          "ramus"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "mandible-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Mandible, which landmark fits this description? Junction of the body and ramus.",
        "options": [
          "Angle of mandible",
          "Body of mandible",
          "Ramus",
          "Condylar process"
        ],
        "correctAnswer": "Angle of mandible",
        "explanation": "Angle of mandible: Junction of the body and ramus.",
        "targetLandmarkIds": [
          "angle-of-mandible"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "mandible-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Mandible in the Temporomandibular joint?",
        "options": [
          "C6 cervical vertebra",
          "Temporal bone",
          "C4 cervical vertebra",
          "C5 cervical vertebra"
        ],
        "correctAnswer": "Temporal bone",
        "explanation": "Mandible and Temporal bone have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "temporal"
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
      "id": "relation-temporal",
      "type": "articulates-with",
      "sourceStructureId": "mandible",
      "targetStructureId": "temporal",
      "targetStructureName": "Temporal bone",
      "targetSystem": "osteology",
      "description": "Selected contact: Temporomandibular joint.",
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
      "mandible": {
        "structureId": "mandible",
        "side": "midline",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "mandible"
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
