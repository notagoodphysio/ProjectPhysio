// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "rib-11",
    "name": "Rib 11",
    "boneType": "flat",
    "division": "axial",
    "region": "Thoracic cage",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "rib-11-right",
      "rib-11-left"
    ]
  },
  "summary": "Floating rib, without an anterior sternal connection. Participates in the thoracic cage.",
  "generalAnatomy": {
    "overview": "Floating rib, without an anterior sternal connection. Participates in the thoracic cage.",
    "location": "Thoracic wall at rib level 11",
    "classification": "Flat bone",
    "parts": [
      "Head of rib",
      "Shaft of rib",
      "Anterior end"
    ],
    "functions": [
      "Floating rib, without an anterior sternal connection. Participates in the thoracic cage."
    ],
    "referenceIds": [
      "cage",
      "rib"
    ]
  },
  "sideDetermination": {
    "overview": "Orient the head posteriorly, the curved shaft laterally and the sternal or free end anteriorly.",
    "identificationSteps": [
      "Orient the head posteriorly, the curved shaft laterally and the sternal or free end anteriorly."
    ],
    "referenceIds": [
      "cage",
      "rib"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Thoracic wall at rib level 11",
    "orientationNotes": "Orient the head posteriorly, the curved shaft laterally and the sternal or free end anteriorly.",
    "referenceIds": [
      "cage",
      "rib"
    ]
  },
  "landmarks": [
    {
      "id": "head-of-rib",
      "name": "Head of rib",
      "latinName": "",
      "synonyms": [],
      "type": "head",
      "region": "Rib 11",
      "description": "Single principal vertebral-body articular region.",
      "anatomicalLocation": "Single principal vertebral-body articular region.",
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
        "cage",
        "rib"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "shaft-of-rib",
      "name": "Shaft of rib",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Rib 11",
      "description": "Curved structural portion forming part of thoracic wall.",
      "anatomicalLocation": "Curved structural portion forming part of thoracic wall.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-external-intercostal-1"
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
        "cage",
        "rib"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "anterior-end",
      "name": "Anterior end",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Rib 11",
      "description": "Free anterior end without sternal attachment.",
      "anatomicalLocation": "Free anterior end without sternal attachment.",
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
        "cage",
        "rib"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "surfacesAndBorders": {
    "surfaces": [
      {
        "id": "surface-shaft-of-rib",
        "name": "Shaft of rib",
        "type": "surface",
        "description": "Curved structural portion forming part of thoracic wall.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "shaft-of-rib"
        ],
        "attachmentIds": [
          "attachment-external-intercostal-1"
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
          "cage",
          "rib"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "surface-anterior-end",
        "name": "Anterior end",
        "type": "surface",
        "description": "Free anterior end without sternal attachment.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "anterior-end"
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
          "cage",
          "rib"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "borders": [],
    "articularSurfaces": []
  },
  "muscularAttachments": [
    {
      "id": "attachment-external-intercostal-1",
      "name": "External intercostal",
      "type": "muscle-origin",
      "relatedStructureId": "",
      "relatedStructureName": "External intercostal",
      "boneRegion": "Shaft of rib",
      "landmarkIds": [
        "shaft-of-rib"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Inferior border of the rib contributes to attachment of external intercostal muscle in the space below.",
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
        "cage",
        "rib"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "ligamentousAttachments": [],
  "capsularAttachments": [],
  "otherAttachments": [],
  "articulations": [
    {
      "id": "joint-costovertebral-articulation-1",
      "jointId": "",
      "jointName": "Costovertebral articulation",
      "articulatingBoneIds": [
        "rib-11",
        "t11"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with T11 thoracic vertebra.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "cage",
        "rib"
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
    "overview": "Floating rib, without an anterior sternal connection. Participates in the thoracic cage.",
    "mechanicalFunctions": [
      "Floating rib, without an anterior sternal connection. Participates in the thoracic cage."
    ],
    "movementRelationships": [
      "Costovertebral articulation: Selected anatomical contact with T11 thoracic vertebra."
    ],
    "referenceIds": [
      "cage",
      "rib"
    ]
  },
  "clinicalAnatomy": {
    "overview": "Study rib contour, vertebral attachment and neighbouring soft tissue; the image does not establish fracture or respiratory diagnosis.",
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Costovertebral articulation",
        "description": "Anatomical relationship to T11 thoracic vertebra. ",
        "referenceIds": [
          "cage",
          "rib"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "referenceIds": [
      "cage",
      "rib"
    ]
  },
  "radiologicalAnatomy": {
    "identificationPoints": [
      "Head of rib: Single principal vertebral-body articular region. Visibility depends on modality and projection.",
      "Shaft of rib: Curved structural portion forming part of thoracic wall. Visibility depends on modality and projection.",
      "Anterior end: Free anterior end without sternal attachment. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "cage",
      "rib"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Rib 11 in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Floating rib, without an anterior sternal connection. Participates in the thoracic cage.",
      "Head of rib: Single principal vertebral-body articular region.",
      "Shaft of rib: Curved structural portion forming part of thoracic wall.",
      "Anterior end: Free anterior end without sternal attachment."
    ],
    "identificationTasks": [
      "head-of-rib",
      "shaft-of-rib",
      "anterior-end"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Rib 11.",
      "Identify the Head of rib."
    ],
    "flashcards": [
      {
        "question": "Identify Head of rib on Rib 11.",
        "answer": "Single principal vertebral-body articular region.",
        "referenceIds": [
          "cage",
          "rib"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Shaft of rib on Rib 11.",
        "answer": "Curved structural portion forming part of thoracic wall.",
        "referenceIds": [
          "cage",
          "rib"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Anterior end on Rib 11.",
        "answer": "Free anterior end without sternal attachment.",
        "referenceIds": [
          "cage",
          "rib"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "rib-11-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Thoracic wall at rib level 11?",
        "options": [
          "Rib 2",
          "Rib 3",
          "Rib 11",
          "Rib 1"
        ],
        "correctAnswer": "Rib 11",
        "explanation": "Rib 11: Floating rib, without an anterior sternal connection. Participates in the thoracic cage.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "cage",
          "rib"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "rib-11-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Rib 11, which landmark fits this description? Single principal vertebral-body articular region.",
        "options": [
          "Shaft of rib",
          "Anterior end",
          "Articular disc",
          "Head of rib"
        ],
        "correctAnswer": "Head of rib",
        "explanation": "Head of rib: Single principal vertebral-body articular region.",
        "targetLandmarkIds": [
          "head-of-rib"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "cage",
          "rib"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "rib-11-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Rib 11, which landmark fits this description? Curved structural portion forming part of thoracic wall.",
        "options": [
          "Shaft of rib",
          "Head of rib",
          "Anterior end",
          "Articular disc"
        ],
        "correctAnswer": "Shaft of rib",
        "explanation": "Shaft of rib: Curved structural portion forming part of thoracic wall.",
        "targetLandmarkIds": [
          "shaft-of-rib"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "cage",
          "rib"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "rib-11-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Rib 11, which landmark fits this description? Free anterior end without sternal attachment.",
        "options": [
          "Articular disc",
          "Anterior end",
          "Head of rib",
          "Shaft of rib"
        ],
        "correctAnswer": "Anterior end",
        "explanation": "Anterior end: Free anterior end without sternal attachment.",
        "targetLandmarkIds": [
          "anterior-end"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "cage",
          "rib"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "rib-11-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Rib 11 in the Costovertebral articulation?",
        "options": [
          "Trapezoid",
          "Capitate",
          "T11 thoracic vertebra",
          "Trapezium"
        ],
        "correctAnswer": "T11 thoracic vertebra",
        "explanation": "Rib 11 and T11 thoracic vertebra have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "t11"
        ],
        "referenceIds": [
          "cage",
          "rib"
        ],
        "reviewStatus": "pending-review"
      }
    ]
  },
  "relationships": [
    {
      "id": "relation-t11",
      "type": "articulates-with",
      "sourceStructureId": "rib-11",
      "targetStructureId": "t11",
      "targetStructureName": "T11 thoracic vertebra",
      "targetSystem": "osteology",
      "description": "Selected contact: Costovertebral articulation.",
      "landmarkIds": [],
      "referenceIds": [
        "cage",
        "rib"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "geometry": {
    "instances": {
      "rib-11-right": {
        "structureId": "rib-11-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "eleventh_rib_r"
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
      "rib-11-left": {
        "structureId": "rib-11-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "eleventh_rib_l"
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
      "id": "cage",
      "type": "online-reference",
      "title": "OpenStax: Anatomy and Physiology 2e, 7.4 The Thoracic Cage",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/7-4-the-thoracic-cage",
      "accessedAt": null,
      "notes": "Reference for review of original educational summary; record is not independently reviewed."
    },
    {
      "id": "rib",
      "type": "online-reference",
      "title": "StatPearls: Anatomy, Thorax, Ribs",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://www.ncbi.nlm.nih.gov/books/NBK538328/",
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
