// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "clavicle",
    "name": "Clavicle",
    "boneType": "long",
    "division": "appendicular",
    "region": "Pectoral girdle",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "clavicle-right",
      "clavicle-left"
    ]
  },
  "summary": "Supports the shoulder girdle away from the thorax and transmits upper-limb loads to the axial skeleton.",
  "generalAnatomy": {
    "overview": "Supports the shoulder girdle away from the thorax and transmits upper-limb loads to the axial skeleton.",
    "location": "Anterior pectoral girdle between sternum and acromion",
    "classification": "Long bone",
    "parts": [
      "Sternal end",
      "Acromial end",
      "Shaft",
      "Conoid tubercle"
    ],
    "functions": [
      "Supports the shoulder girdle away from the thorax and transmits upper-limb loads to the axial skeleton."
    ],
    "referenceIds": [
      "shoulder",
      "arm",
      "armmuscle"
    ]
  },
  "sideDetermination": {
    "overview": "Place the bulky sternal end medially, flattened acromial end laterally and conoid tubercle inferiorly.",
    "identificationSteps": [
      "Place the bulky sternal end medially, flattened acromial end laterally and conoid tubercle inferiorly."
    ],
    "referenceIds": [
      "shoulder",
      "arm",
      "armmuscle"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Anterior pectoral girdle between sternum and acromion",
    "orientationNotes": "Place the bulky sternal end medially, flattened acromial end laterally and conoid tubercle inferiorly.",
    "referenceIds": [
      "shoulder",
      "arm",
      "armmuscle"
    ]
  },
  "landmarks": [
    {
      "id": "sternal-end",
      "name": "Sternal end",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Clavicle",
      "description": "Expanded medial end meeting the manubrium.",
      "anatomicalLocation": "Expanded medial end meeting the manubrium.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-sternocleidomastoid-1"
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
        "shoulder",
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "acromial-end",
      "name": "Acromial end",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Clavicle",
      "description": "Flattened lateral end meeting the acromion.",
      "anatomicalLocation": "Flattened lateral end meeting the acromion.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-deltoid-3",
        "attachment-trapezius-4"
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
        "shoulder",
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "shaft",
      "name": "Shaft",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Clavicle",
      "description": "Curved central portion.",
      "anatomicalLocation": "Curved central portion.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-pectoralis-major-2"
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
        "shoulder",
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "conoid-tubercle",
      "name": "Conoid tubercle",
      "latinName": "",
      "synonyms": [],
      "type": "tubercle",
      "region": "Clavicle",
      "description": "Inferior prominence near the lateral end.",
      "anatomicalLocation": "Inferior prominence near the lateral end.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-conoid-ligament-5"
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
        "shoulder",
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "surfacesAndBorders": {
    "surfaces": [
      {
        "id": "surface-sternal-end",
        "name": "Sternal end",
        "type": "surface",
        "description": "Expanded medial end meeting the manubrium.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "sternal-end"
        ],
        "attachmentIds": [
          "attachment-sternocleidomastoid-1"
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
          "shoulder",
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "surface-acromial-end",
        "name": "Acromial end",
        "type": "surface",
        "description": "Flattened lateral end meeting the acromion.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "acromial-end"
        ],
        "attachmentIds": [
          "attachment-deltoid-3",
          "attachment-trapezius-4"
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
          "shoulder",
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "surface-shaft",
        "name": "Shaft",
        "type": "surface",
        "description": "Curved central portion.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "shaft"
        ],
        "attachmentIds": [
          "attachment-pectoralis-major-2"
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
          "shoulder",
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "borders": [],
    "articularSurfaces": []
  },
  "muscularAttachments": [
    {
      "id": "attachment-sternocleidomastoid-1",
      "name": "Sternocleidomastoid",
      "type": "muscle-origin",
      "relatedStructureId": "",
      "relatedStructureName": "Sternocleidomastoid",
      "boneRegion": "Sternal end",
      "landmarkIds": [
        "sternal-end"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Clavicular head arises from the superior medial region.",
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
        "shoulder",
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "attachment-pectoralis-major-2",
      "name": "Pectoralis major",
      "type": "muscle-origin",
      "relatedStructureId": "",
      "relatedStructureName": "Pectoralis major",
      "boneRegion": "Shaft",
      "landmarkIds": [
        "shaft"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Clavicular head arises from the anterior medial part.",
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
        "shoulder",
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "attachment-deltoid-3",
      "name": "Deltoid",
      "type": "muscle-origin",
      "relatedStructureId": "",
      "relatedStructureName": "Deltoid",
      "boneRegion": "Acromial end",
      "landmarkIds": [
        "acromial-end"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Clavicular fibres arise from the lateral third.",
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
        "shoulder",
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "attachment-trapezius-4",
      "name": "Trapezius",
      "type": "muscle-insertion",
      "relatedStructureId": "",
      "relatedStructureName": "Trapezius",
      "boneRegion": "Acromial end",
      "landmarkIds": [
        "acromial-end"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Upper fibres attach near the lateral third.",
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
        "shoulder",
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "ligamentousAttachments": [
    {
      "id": "attachment-conoid-ligament-5",
      "name": "Conoid ligament",
      "type": "ligament",
      "relatedStructureId": "",
      "relatedStructureName": "Conoid ligament",
      "boneRegion": "Conoid tubercle",
      "landmarkIds": [
        "conoid-tubercle"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Part of the coracoclavicular ligament.",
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
        "shoulder",
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "capsularAttachments": [],
  "otherAttachments": [],
  "articulations": [
    {
      "id": "joint-sternoclavicular-joint-1",
      "jointId": "",
      "jointName": "Sternoclavicular joint",
      "articulatingBoneIds": [
        "clavicle",
        "sternum"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "saddle",
      "description": "Selected anatomical contact with Sternum.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "shoulder",
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-acromioclavicular-joint-2",
      "jointId": "",
      "jointName": "Acromioclavicular joint",
      "articulatingBoneIds": [
        "clavicle",
        "scapula"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Scapula.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "shoulder",
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "internalArchitecture": {
    "overview": "General long-bone organisation: a cortical shaft surrounding a medullary space, with trabecular bone prominent toward the ends. Regional thickness and internal structure vary.",
    "corticalBone": "Supports the shaft and outer bone surface.",
    "trabecularBone": "Typically prominent near the ends.",
    "referenceIds": [
      "histology"
    ]
  },
  "biomechanics": {
    "overview": "Supports the shoulder girdle away from the thorax and transmits upper-limb loads to the axial skeleton.",
    "mechanicalFunctions": [
      "Supports the shoulder girdle away from the thorax and transmits upper-limb loads to the axial skeleton."
    ],
    "movementRelationships": [
      "Sternoclavicular joint: Selected anatomical contact with Sternum.",
      "Acromioclavicular joint: Selected anatomical contact with Scapula."
    ],
    "referenceIds": [
      "shoulder",
      "arm",
      "armmuscle"
    ]
  },
  "clinicalAnatomy": {
    "overview": "The sternoclavicular and acromioclavicular ends identify the two joints of the clavicular strut.",
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Sternoclavicular joint",
        "description": "Anatomical relationship to Sternum. ",
        "referenceIds": [
          "shoulder",
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-2",
        "name": "Acromioclavicular joint",
        "description": "Anatomical relationship to Scapula. ",
        "referenceIds": [
          "shoulder",
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "referenceIds": [
      "shoulder",
      "arm",
      "armmuscle"
    ]
  },
  "radiologicalAnatomy": {
    "identificationPoints": [
      "Sternal end: Expanded medial end meeting the manubrium. Visibility depends on modality and projection.",
      "Acromial end: Flattened lateral end meeting the acromion. Visibility depends on modality and projection.",
      "Shaft: Curved central portion. Visibility depends on modality and projection.",
      "Conoid tubercle: Inferior prominence near the lateral end. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "shoulder",
      "arm",
      "armmuscle"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Clavicle in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Supports the shoulder girdle away from the thorax and transmits upper-limb loads to the axial skeleton.",
      "Sternal end: Expanded medial end meeting the manubrium.",
      "Acromial end: Flattened lateral end meeting the acromion.",
      "Shaft: Curved central portion."
    ],
    "identificationTasks": [
      "sternal-end",
      "acromial-end",
      "shaft",
      "conoid-tubercle"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Clavicle.",
      "Identify the Sternal end."
    ],
    "flashcards": [
      {
        "question": "Identify Sternal end on Clavicle.",
        "answer": "Expanded medial end meeting the manubrium.",
        "referenceIds": [
          "shoulder",
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Acromial end on Clavicle.",
        "answer": "Flattened lateral end meeting the acromion.",
        "referenceIds": [
          "shoulder",
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Shaft on Clavicle.",
        "answer": "Curved central portion.",
        "referenceIds": [
          "shoulder",
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Conoid tubercle on Clavicle.",
        "answer": "Inferior prominence near the lateral end.",
        "referenceIds": [
          "shoulder",
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "clavicle-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Anterior pectoral girdle between sternum and acromion?",
        "options": [
          "Radius",
          "Clavicle",
          "Scapula",
          "Humerus"
        ],
        "correctAnswer": "Clavicle",
        "explanation": "Clavicle: Supports the shoulder girdle away from the thorax and transmits upper-limb loads to the axial skeleton.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "shoulder",
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clavicle-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Clavicle, which landmark fits this description? Expanded medial end meeting the manubrium.",
        "options": [
          "Shaft",
          "Conoid tubercle",
          "Sternal end",
          "Acromial end"
        ],
        "correctAnswer": "Sternal end",
        "explanation": "Sternal end: Expanded medial end meeting the manubrium.",
        "targetLandmarkIds": [
          "sternal-end"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "shoulder",
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clavicle-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Clavicle, which landmark fits this description? Flattened lateral end meeting the acromion.",
        "options": [
          "Sternal end",
          "Shaft",
          "Conoid tubercle",
          "Acromial end"
        ],
        "correctAnswer": "Acromial end",
        "explanation": "Acromial end: Flattened lateral end meeting the acromion.",
        "targetLandmarkIds": [
          "acromial-end"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "shoulder",
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clavicle-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Clavicle, which landmark fits this description? Curved central portion.",
        "options": [
          "Shaft",
          "Sternal end",
          "Acromial end",
          "Conoid tubercle"
        ],
        "correctAnswer": "Shaft",
        "explanation": "Shaft: Curved central portion.",
        "targetLandmarkIds": [
          "shaft"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "shoulder",
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clavicle-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Clavicle in the Sternoclavicular joint?",
        "options": [
          "Ulna",
          "Sternum",
          "Humerus",
          "Radius"
        ],
        "correctAnswer": "Sternum",
        "explanation": "Clavicle and Sternum have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "sternum"
        ],
        "referenceIds": [
          "shoulder",
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ]
  },
  "relationships": [
    {
      "id": "relation-sternum",
      "type": "articulates-with",
      "sourceStructureId": "clavicle",
      "targetStructureId": "sternum",
      "targetStructureName": "Sternum",
      "targetSystem": "osteology",
      "description": "Selected contact: Sternoclavicular joint.",
      "landmarkIds": [],
      "referenceIds": [
        "shoulder",
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-scapula",
      "type": "articulates-with",
      "sourceStructureId": "clavicle",
      "targetStructureId": "scapula",
      "targetStructureName": "Scapula",
      "targetSystem": "osteology",
      "description": "Selected contact: Acromioclavicular joint.",
      "landmarkIds": [],
      "referenceIds": [
        "shoulder",
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "geometry": {
    "instances": {
      "clavicle-right": {
        "structureId": "clavicle-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "clavicle_r"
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
      "clavicle-left": {
        "structureId": "clavicle-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "clavicle_l"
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
      "id": "shoulder",
      "type": "online-reference",
      "title": "OpenStax: Anatomy and Physiology 2e, 8.1 The Pectoral Girdle",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/8-1-the-pectoral-girdle",
      "accessedAt": null,
      "notes": "Reference for review of original educational summary; record is not independently reviewed."
    },
    {
      "id": "arm",
      "type": "online-reference",
      "title": "OpenStax: Anatomy and Physiology 2e, 8.2 Bones of the Upper Limb",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/8-2-bones-of-the-upper-limb",
      "accessedAt": null,
      "notes": "Reference for review of original educational summary; record is not independently reviewed."
    },
    {
      "id": "armmuscle",
      "type": "online-reference",
      "title": "OpenStax: Anatomy and Physiology 2e, 11.5 Muscles of the Pectoral Girdle and Upper Limbs",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs",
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
