// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "tarsal-navicular",
    "name": "Navicular",
    "boneType": "short",
    "division": "appendicular",
    "region": "Tarsus",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "tarsal-navicular-right",
      "tarsal-navicular-left"
    ]
  },
  "summary": "Participates in medial longitudinal arch and midfoot articulation.",
  "generalAnatomy": {
    "overview": "Participates in medial longitudinal arch and midfoot articulation.",
    "location": "Medial midfoot between talar head and cuneiforms",
    "classification": "Short bone",
    "parts": [
      "Navicular tuberosity",
      "Proximal articular surface",
      "Distal facets"
    ],
    "functions": [
      "Participates in medial longitudinal arch and midfoot articulation."
    ],
    "referenceIds": [
      "leg",
      "foot",
      "legmuscle",
      "ttumuscle"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Medial midfoot between talar head and cuneiforms",
    "referenceIds": [
      "leg",
      "foot",
      "legmuscle",
      "ttumuscle"
    ]
  },
  "landmarks": [
    {
      "id": "navicular-tuberosity",
      "name": "Navicular tuberosity",
      "latinName": "",
      "synonyms": [],
      "type": "tuberosity",
      "region": "Navicular",
      "description": "Medial projection related to tibialis posterior.",
      "anatomicalLocation": "Medial projection related to tibialis posterior.",
      "identification": "",
      "function": "",
      "clinicalSignificance": "",
      "palpation": "",
      "relatedStructureIds": [],
      "attachmentIds": [
        "attachment-tibialis-posterior-1"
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
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "proximal-articular-surface",
      "name": "Proximal articular surface",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Navicular",
      "description": "Concavity facing talar head.",
      "anatomicalLocation": "Concavity facing talar head.",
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
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "distal-facets",
      "name": "Distal facets",
      "latinName": "",
      "synonyms": [],
      "type": "facet",
      "region": "Navicular",
      "description": "Regions facing the cuneiforms.",
      "anatomicalLocation": "Regions facing the cuneiforms.",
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
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "surfacesAndBorders": {
    "surfaces": [
      {
        "id": "surface-proximal-articular-surface",
        "name": "Proximal articular surface",
        "type": "surface",
        "description": "Concavity facing talar head.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "proximal-articular-surface"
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
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "borders": [],
    "articularSurfaces": [
      {
        "id": "surface-distal-facets",
        "name": "Distal facets",
        "type": "facet",
        "description": "Regions facing the cuneiforms.",
        "anatomicalLocation": "",
        "isArticular": true,
        "landmarkIds": [
          "distal-facets"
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
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ]
  },
  "muscularAttachments": [
    {
      "id": "attachment-tibialis-posterior-1",
      "name": "Tibialis posterior",
      "type": "muscle-insertion",
      "relatedStructureId": "",
      "relatedStructureName": "Tibialis posterior",
      "boneRegion": "Navicular tuberosity",
      "landmarkIds": [
        "navicular-tuberosity"
      ],
      "surfaceIds": [],
      "attachmentDescription": "Major attachment of the tendon.",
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
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "ligamentousAttachments": [],
  "capsularAttachments": [],
  "otherAttachments": [],
  "articulations": [
    {
      "id": "joint-talonavicular-joint-1",
      "jointId": "",
      "jointName": "Talonavicular joint",
      "articulatingBoneIds": [
        "tarsal-navicular",
        "tarsal-talus"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "synovial",
      "description": "Selected anatomical contact with Talus.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-naviculocuneiform-joint-2",
      "jointId": "",
      "jointName": "Naviculocuneiform joint",
      "articulatingBoneIds": [
        "tarsal-navicular",
        "tarsal-medial-cuneiform"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Medial cuneiform.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-naviculocuneiform-joint-3",
      "jointId": "",
      "jointName": "Naviculocuneiform joint",
      "articulatingBoneIds": [
        "tarsal-navicular",
        "tarsal-intermediate-cuneiform"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Intermediate cuneiform.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-naviculocuneiform-joint-4",
      "jointId": "",
      "jointName": "Naviculocuneiform joint",
      "articulatingBoneIds": [
        "tarsal-navicular",
        "tarsal-lateral-cuneiform"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Lateral cuneiform.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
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
    "overview": "Participates in medial longitudinal arch and midfoot articulation.",
    "mechanicalFunctions": [
      "Participates in medial longitudinal arch and midfoot articulation."
    ],
    "movementRelationships": [
      "Talonavicular joint: Selected anatomical contact with Talus.",
      "Naviculocuneiform joint: Selected anatomical contact with Medial cuneiform.",
      "Naviculocuneiform joint: Selected anatomical contact with Intermediate cuneiform.",
      "Naviculocuneiform joint: Selected anatomical contact with Lateral cuneiform."
    ],
    "referenceIds": [
      "leg",
      "foot",
      "legmuscle",
      "ttumuscle"
    ]
  },
  "clinicalAnatomy": {
    "overview": "The navicular tuberosity marks an important medial midfoot tendon relationship.",
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Talonavicular joint",
        "description": "Anatomical relationship to Talus. ",
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-2",
        "name": "Naviculocuneiform joint",
        "description": "Anatomical relationship to Medial cuneiform. ",
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-3",
        "name": "Naviculocuneiform joint",
        "description": "Anatomical relationship to Intermediate cuneiform. ",
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "referenceIds": [
      "leg",
      "foot",
      "legmuscle",
      "ttumuscle"
    ]
  },
  "radiologicalAnatomy": {
    "identificationPoints": [
      "Navicular tuberosity: Medial projection related to tibialis posterior. Visibility depends on modality and projection.",
      "Proximal articular surface: Concavity facing talar head. Visibility depends on modality and projection.",
      "Distal facets: Regions facing the cuneiforms. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "leg",
      "foot",
      "legmuscle",
      "ttumuscle"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Navicular in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Participates in medial longitudinal arch and midfoot articulation.",
      "Navicular tuberosity: Medial projection related to tibialis posterior.",
      "Proximal articular surface: Concavity facing talar head.",
      "Distal facets: Regions facing the cuneiforms."
    ],
    "identificationTasks": [
      "navicular-tuberosity",
      "proximal-articular-surface",
      "distal-facets"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Navicular.",
      "Identify the Navicular tuberosity."
    ],
    "flashcards": [
      {
        "question": "Identify Navicular tuberosity on Navicular.",
        "answer": "Medial projection related to tibialis posterior.",
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Proximal articular surface on Navicular.",
        "answer": "Concavity facing talar head.",
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Distal facets on Navicular.",
        "answer": "Regions facing the cuneiforms.",
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "tarsal-navicular-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Medial midfoot between talar head and cuneiforms?",
        "options": [
          "Calcaneus",
          "Cuboid",
          "Navicular",
          "Talus"
        ],
        "correctAnswer": "Navicular",
        "explanation": "Navicular: Participates in medial longitudinal arch and midfoot articulation.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "tarsal-navicular-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Navicular, which landmark fits this description? Medial projection related to tibialis posterior.",
        "options": [
          "Proximal articular surface",
          "Distal facets",
          "Articular disc",
          "Navicular tuberosity"
        ],
        "correctAnswer": "Navicular tuberosity",
        "explanation": "Navicular tuberosity: Medial projection related to tibialis posterior.",
        "targetLandmarkIds": [
          "navicular-tuberosity"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "tarsal-navicular-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Navicular, which landmark fits this description? Concavity facing talar head.",
        "options": [
          "Proximal articular surface",
          "Navicular tuberosity",
          "Distal facets",
          "Articular disc"
        ],
        "correctAnswer": "Proximal articular surface",
        "explanation": "Proximal articular surface: Concavity facing talar head.",
        "targetLandmarkIds": [
          "proximal-articular-surface"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "tarsal-navicular-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Navicular, which landmark fits this description? Regions facing the cuneiforms.",
        "options": [
          "Articular disc",
          "Distal facets",
          "Navicular tuberosity",
          "Proximal articular surface"
        ],
        "correctAnswer": "Distal facets",
        "explanation": "Distal facets: Regions facing the cuneiforms.",
        "targetLandmarkIds": [
          "distal-facets"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "tarsal-navicular-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Navicular in the Talonavicular joint?",
        "options": [
          "Metatarsal 2",
          "Metatarsal 3",
          "Talus",
          "Metatarsal 1"
        ],
        "correctAnswer": "Talus",
        "explanation": "Navicular and Talus have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "tarsal-talus"
        ],
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ]
  },
  "relationships": [
    {
      "id": "relation-tarsal-talus",
      "type": "articulates-with",
      "sourceStructureId": "tarsal-navicular",
      "targetStructureId": "tarsal-talus",
      "targetStructureName": "Talus",
      "targetSystem": "osteology",
      "description": "Selected contact: Talonavicular joint.",
      "landmarkIds": [],
      "referenceIds": [
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-tarsal-medial-cuneiform",
      "type": "articulates-with",
      "sourceStructureId": "tarsal-navicular",
      "targetStructureId": "tarsal-medial-cuneiform",
      "targetStructureName": "Medial cuneiform",
      "targetSystem": "osteology",
      "description": "Selected contact: Naviculocuneiform joint.",
      "landmarkIds": [],
      "referenceIds": [
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-tarsal-intermediate-cuneiform",
      "type": "articulates-with",
      "sourceStructureId": "tarsal-navicular",
      "targetStructureId": "tarsal-intermediate-cuneiform",
      "targetStructureName": "Intermediate cuneiform",
      "targetSystem": "osteology",
      "description": "Selected contact: Naviculocuneiform joint.",
      "landmarkIds": [],
      "referenceIds": [
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-tarsal-lateral-cuneiform",
      "type": "articulates-with",
      "sourceStructureId": "tarsal-navicular",
      "targetStructureId": "tarsal-lateral-cuneiform",
      "targetStructureName": "Lateral cuneiform",
      "targetSystem": "osteology",
      "description": "Selected contact: Naviculocuneiform joint.",
      "landmarkIds": [],
      "referenceIds": [
        "leg",
        "foot",
        "legmuscle",
        "ttumuscle"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "geometry": {
    "instances": {
      "tarsal-navicular-right": {
        "structureId": "tarsal-navicular-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "navicular_bone_r"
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
      "tarsal-navicular-left": {
        "structureId": "tarsal-navicular-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "navicular_bone_l"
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
      "id": "leg",
      "type": "online-reference",
      "title": "OpenStax: Anatomy and Physiology 2e, 8.4 Bones of the Lower Limb",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/8-4-bones-of-the-lower-limb",
      "accessedAt": null,
      "notes": "Reference for review of original educational summary; record is not independently reviewed."
    },
    {
      "id": "foot",
      "type": "online-reference",
      "title": "StatPearls: Anatomy, Bony Pelvis and Lower Limb, Foot and Ankle",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://www.ncbi.nlm.nih.gov/books/NBK546698/",
      "accessedAt": null,
      "notes": "Reference for review of original educational summary; record is not independently reviewed."
    },
    {
      "id": "legmuscle",
      "type": "online-reference",
      "title": "OpenStax: Anatomy and Physiology 2e, 11.6 Appendicular Muscles of the Pelvic Girdle and Lower Limbs",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs",
      "accessedAt": null,
      "notes": "Reference for review of original educational summary; record is not independently reviewed."
    },
    {
      "id": "ttumuscle",
      "type": "online-reference",
      "title": "Texas Tech University Health Sciences Center El Paso: Muscles of the Lower Limb",
      "authors": [],
      "edition": "",
      "year": null,
      "publisher": "",
      "chapter": "",
      "pages": "",
      "doi": "",
      "isbn": "",
      "url": "https://anatomy.ttuhscep.edu/anatomytables/muscles_lowerlimb.html",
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
