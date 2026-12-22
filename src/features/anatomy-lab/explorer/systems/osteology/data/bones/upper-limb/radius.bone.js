// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "radius",
    "name": "Radius",
    "boneType": "long",
    "division": "appendicular",
    "region": "Upper limb",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "radius-right",
      "radius-left"
    ]
  },
  "summary": "Rotates around the ulna and transmits loads from the wrist to the elbow.",
  "generalAnatomy": {
    "overview": "Rotates around the ulna and transmits loads from the wrist to the elbow.",
    "location": "Lateral forearm in anatomical position, on thumb side",
    "classification": "Long bone",
    "parts": [
      "Radial head",
      "Radial neck",
      "Radial tuberosity",
      "Interosseous border",
      "Ulnar notch",
      "Radial styloid process",
      "Dorsal tubercle",
      "Distal articular surface"
    ],
    "functions": [
      "Rotates around the ulna and transmits loads from the wrist to the elbow."
    ],
    "referenceIds": [
      "arm",
      "armmuscle"
    ]
  },
  "sideDetermination": {
    "overview": "Orient radial head proximally, styloid laterally and dorsal tubercle posteriorly.",
    "identificationSteps": [
      "Orient radial head proximally, styloid laterally and dorsal tubercle posteriorly."
    ],
    "referenceIds": [
      "arm",
      "armmuscle"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Lateral forearm in anatomical position, on thumb side",
    "orientationNotes": "Orient radial head proximally, styloid laterally and dorsal tubercle posteriorly.",
    "referenceIds": [
      "arm",
      "armmuscle"
    ]
  },
  "landmarks": [
    {
      "id": "radial-head",
      "name": "Radial head",
      "latinName": "",
      "synonyms": [],
      "type": "head",
      "region": "Radius",
      "description": "Disc-shaped proximal portion.",
      "anatomicalLocation": "Disc-shaped proximal portion.",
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
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "radial-neck",
      "name": "Radial neck",
      "latinName": "",
      "synonyms": [],
      "type": "neck",
      "region": "Radius",
      "description": "Narrow region immediately distal to head.",
      "anatomicalLocation": "Narrow region immediately distal to head.",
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
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "radial-tuberosity",
      "name": "Radial tuberosity",
      "latinName": "",
      "synonyms": [],
      "type": "tuberosity",
      "region": "Radius",
      "description": "Medial prominence below the neck.",
      "anatomicalLocation": "Medial prominence below the neck.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-biceps-brachii-1"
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
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "interosseous-border",
      "name": "Interosseous border",
      "latinName": "",
      "synonyms": [],
      "type": "border",
      "region": "Radius",
      "description": "Shaft margin facing the ulna.",
      "anatomicalLocation": "Shaft margin facing the ulna.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-interosseous-membrane-2"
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
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "ulnar-notch",
      "name": "Ulnar notch",
      "latinName": "",
      "synonyms": [],
      "type": "notch",
      "region": "Radius",
      "description": "Medial distal recess for ulnar head.",
      "anatomicalLocation": "Medial distal recess for ulnar head.",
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
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "radial-styloid-process",
      "name": "Radial styloid process",
      "latinName": "",
      "synonyms": [],
      "type": "process",
      "region": "Radius",
      "description": "Distal lateral projection.",
      "anatomicalLocation": "Distal lateral projection.",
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
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "dorsal-tubercle",
      "name": "Dorsal tubercle",
      "latinName": "",
      "synonyms": [],
      "type": "tubercle",
      "region": "Radius",
      "description": "Posterior distal prominence.",
      "anatomicalLocation": "Posterior distal prominence.",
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
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "distal-articular-surface",
      "name": "Distal articular surface",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Radius",
      "description": "Wrist surface facing proximal carpal row.",
      "anatomicalLocation": "Wrist surface facing proximal carpal row.",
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
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "surfacesAndBorders": {
    "surfaces": [
      {
        "id": "surface-distal-articular-surface",
        "name": "Distal articular surface",
        "type": "surface",
        "description": "Wrist surface facing proximal carpal row.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "distal-articular-surface"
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
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "borders": [
      {
        "id": "surface-interosseous-border",
        "name": "Interosseous border",
        "type": "border",
        "description": "Shaft margin facing the ulna.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "interosseous-border"
        ],
        "attachmentIds": [
          "attachment-interosseous-membrane-2"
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
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "articularSurfaces": []
  },
  "muscularAttachments": [
    {
      "id": "attachment-biceps-brachii-1",
      "name": "Biceps brachii",
      "type": "muscle-insertion",
      "relatedStructureId": "",
      "relatedStructureName": "Biceps brachii",
      "boneRegion": "Radial tuberosity",
      "landmarkIds": [
        "radial-tuberosity"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Distal tendon attaches to the tuberosity.",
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
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "ligamentousAttachments": [
    {
      "id": "attachment-interosseous-membrane-2",
      "name": "Interosseous membrane",
      "type": "ligament",
      "relatedStructureId": "",
      "relatedStructureName": "Interosseous membrane",
      "boneRegion": "Interosseous border",
      "landmarkIds": [
        "interosseous-border"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Connects radius and ulna along facing margins.",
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
      "id": "joint-humeroradial-joint-1",
      "jointId": "",
      "jointName": "Humeroradial joint",
      "articulatingBoneIds": [
        "radius",
        "humerus"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "synovial",
      "description": "Selected anatomical contact with Humerus.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-proximal-radioulnar-joint-2",
      "jointId": "",
      "jointName": "Proximal radioulnar joint",
      "articulatingBoneIds": [
        "radius",
        "ulna"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "pivot",
      "description": "Selected anatomical contact with Ulna.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-distal-radioulnar-joint-3",
      "jointId": "",
      "jointName": "Distal radioulnar joint",
      "articulatingBoneIds": [
        "radius",
        "ulna"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "pivot",
      "description": "Selected anatomical contact with Ulna.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-radiocarpal-joint-4",
      "jointId": "",
      "jointName": "Radiocarpal joint",
      "articulatingBoneIds": [
        "radius",
        "carpal-scaphoid"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "condyloid",
      "description": "Selected anatomical contact with Scaphoid.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-radiocarpal-joint-5",
      "jointId": "",
      "jointName": "Radiocarpal joint",
      "articulatingBoneIds": [
        "radius",
        "carpal-lunate"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "condyloid",
      "description": "Selected anatomical contact with Lunate.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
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
    "overview": "Rotates around the ulna and transmits loads from the wrist to the elbow.",
    "mechanicalFunctions": [
      "Rotates around the ulna and transmits loads from the wrist to the elbow."
    ],
    "movementRelationships": [
      "Humeroradial joint: Selected anatomical contact with Humerus.",
      "Proximal radioulnar joint: Selected anatomical contact with Ulna.",
      "Distal radioulnar joint: Selected anatomical contact with Ulna.",
      "Radiocarpal joint: Selected anatomical contact with Scaphoid.",
      "Radiocarpal joint: Selected anatomical contact with Lunate."
    ],
    "referenceIds": [
      "arm",
      "armmuscle"
    ]
  },
  "clinicalAnatomy": {
    "overview": "The radial head, interosseous border and distal wrist surface help distinguish forearm rotational and wrist relationships.",
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Humeroradial joint",
        "description": "Anatomical relationship to Humerus. ",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-2",
        "name": "Proximal radioulnar joint",
        "description": "Anatomical relationship to Ulna. ",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-3",
        "name": "Distal radioulnar joint",
        "description": "Anatomical relationship to Ulna. ",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "referenceIds": [
      "arm",
      "armmuscle"
    ]
  },
  "radiologicalAnatomy": {
    "identificationPoints": [
      "Radial head: Disc-shaped proximal portion. Visibility depends on modality and projection.",
      "Radial neck: Narrow region immediately distal to head. Visibility depends on modality and projection.",
      "Radial tuberosity: Medial prominence below the neck. Visibility depends on modality and projection.",
      "Interosseous border: Shaft margin facing the ulna. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "arm",
      "armmuscle"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Radius in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Rotates around the ulna and transmits loads from the wrist to the elbow.",
      "Radial head: Disc-shaped proximal portion.",
      "Radial neck: Narrow region immediately distal to head.",
      "Radial tuberosity: Medial prominence below the neck."
    ],
    "identificationTasks": [
      "radial-head",
      "radial-neck",
      "radial-tuberosity",
      "interosseous-border",
      "ulnar-notch",
      "radial-styloid-process",
      "dorsal-tubercle",
      "distal-articular-surface"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Radius.",
      "Identify the Radial head."
    ],
    "flashcards": [
      {
        "question": "Identify Radial head on Radius.",
        "answer": "Disc-shaped proximal portion.",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Radial neck on Radius.",
        "answer": "Narrow region immediately distal to head.",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Radial tuberosity on Radius.",
        "answer": "Medial prominence below the neck.",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Interosseous border on Radius.",
        "answer": "Shaft margin facing the ulna.",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Ulnar notch on Radius.",
        "answer": "Medial distal recess for ulnar head.",
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "radius-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Lateral forearm in anatomical position, on thumb side?",
        "options": [
          "Radius",
          "Humerus",
          "Ulna",
          "Lunate"
        ],
        "correctAnswer": "Radius",
        "explanation": "Radius: Rotates around the ulna and transmits loads from the wrist to the elbow.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "radius-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Radius, which landmark fits this description? Disc-shaped proximal portion.",
        "options": [
          "Interosseous border",
          "Radial head",
          "Radial neck",
          "Radial tuberosity"
        ],
        "correctAnswer": "Radial head",
        "explanation": "Radial head: Disc-shaped proximal portion.",
        "targetLandmarkIds": [
          "radial-head"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "radius-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Radius, which landmark fits this description? Narrow region immediately distal to head.",
        "options": [
          "Radial tuberosity",
          "Interosseous border",
          "Radial neck",
          "Radial head"
        ],
        "correctAnswer": "Radial neck",
        "explanation": "Radial neck: Narrow region immediately distal to head.",
        "targetLandmarkIds": [
          "radial-neck"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "radius-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Radius, which landmark fits this description? Medial prominence below the neck.",
        "options": [
          "Radial head",
          "Radial neck",
          "Interosseous border",
          "Radial tuberosity"
        ],
        "correctAnswer": "Radial tuberosity",
        "explanation": "Radial tuberosity: Medial prominence below the neck.",
        "targetLandmarkIds": [
          "radial-tuberosity"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "radius-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Radius in the Humeroradial joint?",
        "options": [
          "Humerus",
          "Triquetrum",
          "Pisiform",
          "Trapezium"
        ],
        "correctAnswer": "Humerus",
        "explanation": "Radius and Humerus have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "humerus"
        ],
        "referenceIds": [
          "arm",
          "armmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ]
  },
  "relationships": [
    {
      "id": "relation-humerus",
      "type": "articulates-with",
      "sourceStructureId": "radius",
      "targetStructureId": "humerus",
      "targetStructureName": "Humerus",
      "targetSystem": "osteology",
      "description": "Selected contact: Humeroradial joint.",
      "landmarkIds": [],
      "referenceIds": [
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-ulna",
      "type": "articulates-with",
      "sourceStructureId": "radius",
      "targetStructureId": "ulna",
      "targetStructureName": "Ulna",
      "targetSystem": "osteology",
      "description": "Selected contact: Proximal radioulnar joint; Distal radioulnar joint.",
      "landmarkIds": [],
      "referenceIds": [
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-carpal-scaphoid",
      "type": "articulates-with",
      "sourceStructureId": "radius",
      "targetStructureId": "carpal-scaphoid",
      "targetStructureName": "Scaphoid",
      "targetSystem": "osteology",
      "description": "Selected contact: Radiocarpal joint.",
      "landmarkIds": [],
      "referenceIds": [
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-carpal-lunate",
      "type": "articulates-with",
      "sourceStructureId": "radius",
      "targetStructureId": "carpal-lunate",
      "targetStructureName": "Lunate",
      "targetSystem": "osteology",
      "description": "Selected contact: Radiocarpal joint.",
      "landmarkIds": [],
      "referenceIds": [
        "arm",
        "armmuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "geometry": {
    "instances": {
      "radius-right": {
        "structureId": "radius-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "radius_r"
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
      "radius-left": {
        "structureId": "radius-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "radius_l"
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
