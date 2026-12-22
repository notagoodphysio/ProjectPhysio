// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "hyoid",
    "name": "Hyoid bone",
    "boneType": "irregular",
    "division": "axial",
    "region": "Hyoid",
    "laterality": "midline",
    "paired": false,
    "instanceIds": [
      "hyoid"
    ]
  },
  "summary": "Provides a suspended attachment platform for muscles involved in tongue and laryngeal movement.",
  "generalAnatomy": {
    "overview": "Provides a suspended attachment platform for muscles involved in tongue and laryngeal movement.",
    "location": "Anterior neck above the larynx",
    "classification": "Irregular bone",
    "parts": [
      "Body",
      "Greater horn",
      "Lesser horn"
    ],
    "functions": [
      "Provides a suspended attachment platform for muscles involved in tongue and laryngeal movement."
    ],
    "referenceIds": [
      "hyoid",
      "neckmuscle",
      "skull"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Anterior neck above the larynx",
    "referenceIds": [
      "hyoid",
      "neckmuscle",
      "skull"
    ]
  },
  "landmarks": [
    {
      "id": "body",
      "name": "Body",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Hyoid bone",
      "description": "Central curved portion.",
      "anatomicalLocation": "Central curved portion.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-mylohyoid-1",
        "attachment-geniohyoid-2",
        "attachment-sternohyoid-3"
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
        "hyoid",
        "neckmuscle",
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "greater-horn",
      "name": "Greater horn",
      "latinName": "",
      "synonyms": [],
      "type": "process",
      "region": "Hyoid bone",
      "description": "Posterolateral extension.",
      "anatomicalLocation": "Posterolateral extension.",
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
        "hyoid",
        "neckmuscle",
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "lesser-horn",
      "name": "Lesser horn",
      "latinName": "",
      "synonyms": [],
      "type": "process",
      "region": "Hyoid bone",
      "description": "Small superior projection near the body–greater horn junction.",
      "anatomicalLocation": "Small superior projection near the body–greater horn junction.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-stylohyoid-ligament-4"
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
        "hyoid",
        "neckmuscle",
        "skull"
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
        "description": "Central curved portion.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "body"
        ],
        "attachmentIds": [
          "attachment-mylohyoid-1",
          "attachment-geniohyoid-2",
          "attachment-sternohyoid-3"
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
          "hyoid",
          "neckmuscle",
          "skull"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "borders": [],
    "articularSurfaces": []
  },
  "muscularAttachments": [
    {
      "id": "attachment-mylohyoid-1",
      "name": "Mylohyoid",
      "type": "muscle-insertion",
      "relatedStructureId": "",
      "relatedStructureName": "Mylohyoid",
      "boneRegion": "Body",
      "landmarkIds": [
        "body"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Part of its insertion attaches to the hyoid body.",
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
        "hyoid",
        "neckmuscle",
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "attachment-geniohyoid-2",
      "name": "Geniohyoid",
      "type": "muscle-insertion",
      "relatedStructureId": "",
      "relatedStructureName": "Geniohyoid",
      "boneRegion": "Body",
      "landmarkIds": [
        "body"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Inserts on the anterior hyoid body.",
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
        "hyoid",
        "neckmuscle",
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "attachment-sternohyoid-3",
      "name": "Sternohyoid",
      "type": "muscle-insertion",
      "relatedStructureId": "",
      "relatedStructureName": "Sternohyoid",
      "boneRegion": "Body",
      "landmarkIds": [
        "body"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Attaches to the body of the hyoid.",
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
        "hyoid",
        "neckmuscle",
        "skull"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "ligamentousAttachments": [
    {
      "id": "attachment-stylohyoid-ligament-4",
      "name": "Stylohyoid ligament",
      "type": "ligament",
      "relatedStructureId": "",
      "relatedStructureName": "Stylohyoid ligament",
      "boneRegion": "Lesser horn",
      "landmarkIds": [
        "lesser-horn"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Attaches at the lesser horn.",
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
        "hyoid",
        "neckmuscle",
        "skull"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "capsularAttachments": [],
  "otherAttachments": [],
  "articulations": [],
  "internalArchitecture": {
    "overview": "Bone contains cortical and trabecular tissue in proportions that vary by site and morphology. No specimen-specific section measurements are supplied.",
    "referenceIds": [
      "histology"
    ]
  },
  "biomechanics": {
    "overview": "Provides a suspended attachment platform for muscles involved in tongue and laryngeal movement.",
    "mechanicalFunctions": [
      "Provides a suspended attachment platform for muscles involved in tongue and laryngeal movement."
    ],
    "movementRelationships": [],
    "referenceIds": [
      "hyoid",
      "neckmuscle",
      "skull"
    ]
  },
  "clinicalAnatomy": {
    "overview": "The hyoid has no direct articulation with another bone; its suspended position is relevant to swallowing anatomy.",
    "referenceIds": [
      "hyoid",
      "neckmuscle",
      "skull"
    ]
  },
  "radiologicalAnatomy": {
    "identificationPoints": [
      "Body: Central curved portion. Visibility depends on modality and projection.",
      "Greater horn: Posterolateral extension. Visibility depends on modality and projection.",
      "Lesser horn: Small superior projection near the body–greater horn junction. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "hyoid",
      "neckmuscle",
      "skull"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Hyoid bone in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Provides a suspended attachment platform for muscles involved in tongue and laryngeal movement.",
      "Body: Central curved portion.",
      "Greater horn: Posterolateral extension.",
      "Lesser horn: Small superior projection near the body–greater horn junction."
    ],
    "identificationTasks": [
      "body",
      "greater-horn",
      "lesser-horn"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Hyoid bone.",
      "Identify the Body."
    ],
    "flashcards": [
      {
        "question": "Identify Body on Hyoid bone.",
        "answer": "Central curved portion.",
        "referenceIds": [
          "hyoid",
          "neckmuscle",
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Greater horn on Hyoid bone.",
        "answer": "Posterolateral extension.",
        "referenceIds": [
          "hyoid",
          "neckmuscle",
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Lesser horn on Hyoid bone.",
        "answer": "Small superior projection near the body–greater horn junction.",
        "referenceIds": [
          "hyoid",
          "neckmuscle",
          "skull"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "hyoid-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Anterior neck above the larynx?",
        "options": [
          "C3 cervical vertebra",
          "Hyoid bone",
          "Atlas (C1)",
          "Axis (C2)"
        ],
        "correctAnswer": "Hyoid bone",
        "explanation": "Hyoid bone: Provides a suspended attachment platform for muscles involved in tongue and laryngeal movement.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "hyoid",
          "neckmuscle",
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "hyoid-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Hyoid bone, which landmark fits this description? Central curved portion.",
        "options": [
          "Lesser horn",
          "Articular disc",
          "Body",
          "Greater horn"
        ],
        "correctAnswer": "Body",
        "explanation": "Body: Central curved portion.",
        "targetLandmarkIds": [
          "body"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "hyoid",
          "neckmuscle",
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "hyoid-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Hyoid bone, which landmark fits this description? Posterolateral extension.",
        "options": [
          "Body",
          "Lesser horn",
          "Articular disc",
          "Greater horn"
        ],
        "correctAnswer": "Greater horn",
        "explanation": "Greater horn: Posterolateral extension.",
        "targetLandmarkIds": [
          "greater-horn"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "hyoid",
          "neckmuscle",
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "hyoid-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Hyoid bone, which landmark fits this description? Small superior projection near the body–greater horn junction.",
        "options": [
          "Lesser horn",
          "Body",
          "Greater horn",
          "Articular disc"
        ],
        "correctAnswer": "Lesser horn",
        "explanation": "Lesser horn: Small superior projection near the body–greater horn junction.",
        "targetLandmarkIds": [
          "lesser-horn"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "hyoid",
          "neckmuscle",
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "hyoid-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone has no direct bony articulation?",
        "options": [
          "Humerus",
          "Hyoid bone",
          "Mandible",
          "Clavicle"
        ],
        "correctAnswer": "Hyoid bone",
        "explanation": "The hyoid has no direct articulation with another bone; its suspended position is relevant to swallowing anatomy.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "hyoid",
          "neckmuscle",
          "skull"
        ],
        "reviewStatus": "pending-review"
      }
    ]
  },
  "relationships": [],
  "geometry": {
    "instances": {
      "hyoid": {
        "structureId": "hyoid",
        "side": "midline",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "hyoid_bone"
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
      "id": "hyoid",
      "type": "online-reference",
      "title": "StatPearls: Anatomy, Head and Neck, Hyoid Bone",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://www.ncbi.nlm.nih.gov/books/NBK539726/",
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
