// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "tarsal-lateral-cuneiform",
    "name": "Lateral cuneiform",
    "boneType": "short",
    "division": "appendicular",
    "region": "Tarsus",
    "laterality": "bilateral",
    "paired": true,
    "instanceIds": [
      "tarsal-lateral-cuneiform-right",
      "tarsal-lateral-cuneiform-left"
    ]
  },
  "summary": "Wedge-shaped tarsal supporting the midfoot and 3 metatarsal ray.",
  "generalAnatomy": {
    "overview": "Wedge-shaped tarsal supporting the midfoot and 3 metatarsal ray.",
    "location": "Midfoot, between navicular and metatarsal 3",
    "classification": "Short bone",
    "parts": [
      "Proximal facet",
      "Distal facet",
      "Wedge-shaped body"
    ],
    "functions": [
      "Wedge-shaped tarsal supporting the midfoot and 3 metatarsal ray."
    ],
    "referenceIds": [
      "leg",
      "foot",
      "legmuscle",
      "ttumuscle"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Midfoot, between navicular and metatarsal 3",
    "referenceIds": [
      "leg",
      "foot",
      "legmuscle",
      "ttumuscle"
    ]
  },
  "landmarks": [
    {
      "id": "proximal-facet",
      "name": "Proximal facet",
      "latinName": "",
      "synonyms": [],
      "type": "facet",
      "region": "Lateral cuneiform",
      "description": "Region facing navicular.",
      "anatomicalLocation": "Region facing navicular.",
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
      "id": "distal-facet",
      "name": "Distal facet",
      "latinName": "",
      "synonyms": [],
      "type": "facet",
      "region": "Lateral cuneiform",
      "description": "Principal region facing metatarsal 3.",
      "anatomicalLocation": "Principal region facing metatarsal 3.",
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
      "id": "wedge-shaped-body",
      "name": "Wedge-shaped body",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Lateral cuneiform",
      "description": "Compact wedge contributing to the midfoot arch.",
      "anatomicalLocation": "Compact wedge contributing to the midfoot arch.",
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
        "id": "surface-wedge-shaped-body",
        "name": "Wedge-shaped body",
        "type": "surface",
        "description": "Compact wedge contributing to the midfoot arch.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "wedge-shaped-body"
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
        "id": "surface-proximal-facet",
        "name": "Proximal facet",
        "type": "facet",
        "description": "Region facing navicular.",
        "anatomicalLocation": "",
        "isArticular": true,
        "landmarkIds": [
          "proximal-facet"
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
      },
      {
        "id": "surface-distal-facet",
        "name": "Distal facet",
        "type": "facet",
        "description": "Principal region facing metatarsal 3.",
        "anatomicalLocation": "",
        "isArticular": true,
        "landmarkIds": [
          "distal-facet"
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
  "muscularAttachments": [],
  "ligamentousAttachments": [],
  "capsularAttachments": [],
  "otherAttachments": [],
  "articulations": [
    {
      "id": "joint-naviculocuneiform-joint-1",
      "jointId": "",
      "jointName": "Naviculocuneiform joint",
      "articulatingBoneIds": [
        "tarsal-lateral-cuneiform",
        "tarsal-navicular"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Navicular.",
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
      "id": "joint-tarsometatarsal-joint-2",
      "jointId": "",
      "jointName": "Tarsometatarsal joint",
      "articulatingBoneIds": [
        "tarsal-lateral-cuneiform",
        "metatarsal-3"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Metatarsal 3.",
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
      "id": "joint-intertarsal-joint-3",
      "jointId": "",
      "jointName": "Intertarsal joint",
      "articulatingBoneIds": [
        "tarsal-lateral-cuneiform",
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
      "id": "joint-intertarsal-joint-4",
      "jointId": "",
      "jointName": "Intertarsal joint",
      "articulatingBoneIds": [
        "tarsal-lateral-cuneiform",
        "tarsal-cuboid"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "synovial",
      "jointType": "plane",
      "description": "Selected anatomical contact with Cuboid.",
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
    "overview": "Wedge-shaped tarsal supporting the midfoot and 3 metatarsal ray.",
    "mechanicalFunctions": [
      "Wedge-shaped tarsal supporting the midfoot and 3 metatarsal ray."
    ],
    "movementRelationships": [
      "Naviculocuneiform joint: Selected anatomical contact with Navicular.",
      "Tarsometatarsal joint: Selected anatomical contact with Metatarsal 3.",
      "Intertarsal joint: Selected anatomical contact with Intermediate cuneiform.",
      "Intertarsal joint: Selected anatomical contact with Cuboid."
    ],
    "referenceIds": [
      "leg",
      "foot",
      "legmuscle",
      "ttumuscle"
    ]
  },
  "clinicalAnatomy": {
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Naviculocuneiform joint",
        "description": "Anatomical relationship to Navicular. ",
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
        "name": "Tarsometatarsal joint",
        "description": "Anatomical relationship to Metatarsal 3. ",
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
        "name": "Intertarsal joint",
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
      "Proximal facet: Region facing navicular. Visibility depends on modality and projection.",
      "Distal facet: Principal region facing metatarsal 3. Visibility depends on modality and projection.",
      "Wedge-shaped body: Compact wedge contributing to the midfoot arch. Visibility depends on modality and projection."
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
      "Identify Lateral cuneiform in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Wedge-shaped tarsal supporting the midfoot and 3 metatarsal ray.",
      "Proximal facet: Region facing navicular.",
      "Distal facet: Principal region facing metatarsal 3.",
      "Wedge-shaped body: Compact wedge contributing to the midfoot arch."
    ],
    "identificationTasks": [
      "proximal-facet",
      "distal-facet",
      "wedge-shaped-body"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Lateral cuneiform.",
      "Identify the Proximal facet."
    ],
    "flashcards": [
      {
        "question": "Identify Proximal facet on Lateral cuneiform.",
        "answer": "Region facing navicular.",
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Distal facet on Lateral cuneiform.",
        "answer": "Principal region facing metatarsal 3.",
        "referenceIds": [
          "leg",
          "foot",
          "legmuscle",
          "ttumuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Wedge-shaped body on Lateral cuneiform.",
        "answer": "Compact wedge contributing to the midfoot arch.",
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
        "id": "tarsal-lateral-cuneiform-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Midfoot, between navicular and metatarsal 3?",
        "options": [
          "Calcaneus",
          "Navicular",
          "Lateral cuneiform",
          "Talus"
        ],
        "correctAnswer": "Lateral cuneiform",
        "explanation": "Lateral cuneiform: Wedge-shaped tarsal supporting the midfoot and 3 metatarsal ray.",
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
        "id": "tarsal-lateral-cuneiform-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Lateral cuneiform, which landmark fits this description? Region facing navicular.",
        "options": [
          "Distal facet",
          "Wedge-shaped body",
          "Articular disc",
          "Proximal facet"
        ],
        "correctAnswer": "Proximal facet",
        "explanation": "Proximal facet: Region facing navicular.",
        "targetLandmarkIds": [
          "proximal-facet"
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
        "id": "tarsal-lateral-cuneiform-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Lateral cuneiform, which landmark fits this description? Principal region facing metatarsal 3.",
        "options": [
          "Distal facet",
          "Proximal facet",
          "Wedge-shaped body",
          "Articular disc"
        ],
        "correctAnswer": "Distal facet",
        "explanation": "Distal facet: Principal region facing metatarsal 3.",
        "targetLandmarkIds": [
          "distal-facet"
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
        "id": "tarsal-lateral-cuneiform-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Lateral cuneiform, which landmark fits this description? Compact wedge contributing to the midfoot arch.",
        "options": [
          "Articular disc",
          "Wedge-shaped body",
          "Proximal facet",
          "Distal facet"
        ],
        "correctAnswer": "Wedge-shaped body",
        "explanation": "Wedge-shaped body: Compact wedge contributing to the midfoot arch.",
        "targetLandmarkIds": [
          "wedge-shaped-body"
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
        "id": "tarsal-lateral-cuneiform-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Lateral cuneiform in the Naviculocuneiform joint?",
        "options": [
          "Proximal phalanx of great toe",
          "Distal phalanx of great toe",
          "Navicular",
          "Metatarsal 5"
        ],
        "correctAnswer": "Navicular",
        "explanation": "Lateral cuneiform and Navicular have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "tarsal-navicular"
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
      "id": "relation-tarsal-navicular",
      "type": "articulates-with",
      "sourceStructureId": "tarsal-lateral-cuneiform",
      "targetStructureId": "tarsal-navicular",
      "targetStructureName": "Navicular",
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
      "id": "relation-metatarsal-3",
      "type": "articulates-with",
      "sourceStructureId": "tarsal-lateral-cuneiform",
      "targetStructureId": "metatarsal-3",
      "targetStructureName": "Metatarsal 3",
      "targetSystem": "osteology",
      "description": "Selected contact: Tarsometatarsal joint.",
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
      "sourceStructureId": "tarsal-lateral-cuneiform",
      "targetStructureId": "tarsal-intermediate-cuneiform",
      "targetStructureName": "Intermediate cuneiform",
      "targetSystem": "osteology",
      "description": "Selected contact: Intertarsal joint.",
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
      "id": "relation-tarsal-cuboid",
      "type": "articulates-with",
      "sourceStructureId": "tarsal-lateral-cuneiform",
      "targetStructureId": "tarsal-cuboid",
      "targetStructureName": "Cuboid",
      "targetSystem": "osteology",
      "description": "Selected contact: Intertarsal joint.",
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
      "tarsal-lateral-cuneiform-right": {
        "structureId": "tarsal-lateral-cuneiform-right",
        "side": "right",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "lateral_cuneiform_bone_r"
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
      "tarsal-lateral-cuneiform-left": {
        "structureId": "tarsal-lateral-cuneiform-left",
        "side": "left",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "lateral_cuneiform_bone_l"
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
