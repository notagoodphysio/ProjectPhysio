// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "frontal",
    "name": "Frontal bone",
    "boneType": "flat",
    "division": "axial",
    "region": "Cranial bones",
    "laterality": "midline",
    "paired": false,
    "instanceIds": [
      "frontal"
    ]
  },
  "summary": "Forms the forehead and contributes to the orbital roof and anterior cranial fossa.",
  "generalAnatomy": {
    "overview": "Forms the forehead and contributes to the orbital roof and anterior cranial fossa.",
    "location": "Anterior cranium, forehead and superior orbit",
    "classification": "Flat bone",
    "parts": [
      "Supraorbital margin",
      "Supraorbital notch or foramen",
      "Glabella",
      "Orbital plate"
    ],
    "functions": [
      "Forms the forehead and contributes to the orbital roof and anterior cranial fossa."
    ],
    "referenceIds": [
      "skull",
      "neckmuscle"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Anterior cranium, forehead and superior orbit",
    "referenceIds": [
      "skull",
      "neckmuscle"
    ]
  },
  "landmarks": [
    {
      "id": "supraorbital-margin",
      "name": "Supraorbital margin",
      "latinName": "",
      "synonyms": [],
      "type": "border",
      "region": "Frontal bone",
      "description": "Superior rim of the bony orbit.",
      "anatomicalLocation": "Superior rim of the bony orbit.",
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
      "id": "supraorbital-notch-or-foramen",
      "name": "Supraorbital notch or foramen",
      "latinName": "",
      "synonyms": [],
      "type": "foramen",
      "region": "Frontal bone",
      "description": "Opening at the superior orbital rim for supraorbital neurovascular structures; morphology varies.",
      "anatomicalLocation": "Opening at the superior orbital rim for supraorbital neurovascular structures; morphology varies.",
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
      "id": "glabella",
      "name": "Glabella",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Frontal bone",
      "description": "Midline prominence between the superciliary arches.",
      "anatomicalLocation": "Midline prominence between the superciliary arches.",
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
      "id": "orbital-plate",
      "name": "Orbital plate",
      "latinName": "",
      "synonyms": [],
      "type": "surface",
      "region": "Frontal bone",
      "description": "Thin portion forming the superior orbital wall.",
      "anatomicalLocation": "Thin portion forming the superior orbital wall.",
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
        "id": "surface-glabella",
        "name": "Glabella",
        "type": "surface",
        "description": "Midline prominence between the superciliary arches.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "glabella"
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
        "id": "surface-orbital-plate",
        "name": "Orbital plate",
        "type": "surface",
        "description": "Thin portion forming the superior orbital wall.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "orbital-plate"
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
      }
    ],
    "borders": [
      {
        "id": "surface-supraorbital-margin",
        "name": "Supraorbital margin",
        "type": "border",
        "description": "Superior rim of the bony orbit.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "supraorbital-margin"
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
      }
    ],
    "articularSurfaces": []
  },
  "muscularAttachments": [],
  "ligamentousAttachments": [],
  "capsularAttachments": [],
  "otherAttachments": [],
  "articulations": [
    {
      "id": "joint-coronal-suture-1",
      "jointId": "",
      "jointName": "Coronal suture",
      "articulatingBoneIds": [
        "frontal",
        "parietal"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "fibrous",
      "jointType": "suture",
      "description": "Selected anatomical contact with Parietal bone.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-frontonasal-suture-2",
      "jointId": "",
      "jointName": "Frontonasal suture",
      "articulatingBoneIds": [
        "frontal",
        "nasal"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "fibrous",
      "jointType": "suture",
      "description": "Selected anatomical contact with Nasal bone.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-frontozygomatic-suture-3",
      "jointId": "",
      "jointName": "Frontozygomatic suture",
      "articulatingBoneIds": [
        "frontal",
        "zygomatic"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "fibrous",
      "jointType": "suture",
      "description": "Selected anatomical contact with Zygomatic bone.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-frontoethmoidal-suture-4",
      "jointId": "",
      "jointName": "Frontoethmoidal suture",
      "articulatingBoneIds": [
        "frontal",
        "ethmoid"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "fibrous",
      "jointType": "suture",
      "description": "Selected anatomical contact with Ethmoid bone.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-sphenofrontal-suture-5",
      "jointId": "",
      "jointName": "Sphenofrontal suture",
      "articulatingBoneIds": [
        "frontal",
        "sphenoid"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "fibrous",
      "jointType": "suture",
      "description": "Selected anatomical contact with Sphenoid bone.",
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
  "neurovascularRelationships": {
    "overview": "Supraorbital notch or foramen: Opening at the superior orbital rim for supraorbital neurovascular structures; morphology varies.",
    "referenceIds": [
      "skull",
      "neckmuscle"
    ]
  },
  "internalArchitecture": {
    "overview": "Bone contains cortical and trabecular tissue in proportions that vary by site and morphology. No specimen-specific section measurements are supplied.",
    "referenceIds": [
      "histology"
    ]
  },
  "biomechanics": {
    "overview": "Forms the forehead and contributes to the orbital roof and anterior cranial fossa.",
    "mechanicalFunctions": [
      "Forms the forehead and contributes to the orbital roof and anterior cranial fossa."
    ],
    "movementRelationships": [
      "Coronal suture: Selected anatomical contact with Parietal bone.",
      "Frontonasal suture: Selected anatomical contact with Nasal bone.",
      "Frontozygomatic suture: Selected anatomical contact with Zygomatic bone.",
      "Frontoethmoidal suture: Selected anatomical contact with Ethmoid bone.",
      "Sphenofrontal suture: Selected anatomical contact with Sphenoid bone."
    ],
    "referenceIds": [
      "skull",
      "neckmuscle"
    ]
  },
  "clinicalAnatomy": {
    "overview": "Orbital roof and frontal sinus relationships are important in craniofacial anatomy.",
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Coronal suture",
        "description": "Anatomical relationship to Parietal bone. ",
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-2",
        "name": "Frontonasal suture",
        "description": "Anatomical relationship to Nasal bone. ",
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-3",
        "name": "Frontozygomatic suture",
        "description": "Anatomical relationship to Zygomatic bone. ",
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "neurovascularCorrelations": [
      {
        "id": "clinical-supraorbital-notch-or-foramen",
        "name": "Supraorbital notch or foramen",
        "description": "Opening at the superior orbital rim for supraorbital neurovascular structures; morphology varies.",
        "affectedLandmarkIds": [
          "supraorbital-notch-or-foramen"
        ],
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
      "Supraorbital margin: Superior rim of the bony orbit. Visibility depends on modality and projection.",
      "Supraorbital notch or foramen: Opening at the superior orbital rim for supraorbital neurovascular structures; morphology varies. Visibility depends on modality and projection.",
      "Glabella: Midline prominence between the superciliary arches. Visibility depends on modality and projection.",
      "Orbital plate: Thin portion forming the superior orbital wall. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "skull",
      "neckmuscle"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Frontal bone in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Forms the forehead and contributes to the orbital roof and anterior cranial fossa.",
      "Supraorbital margin: Superior rim of the bony orbit.",
      "Supraorbital notch or foramen: Opening at the superior orbital rim for supraorbital neurovascular structures; morphology varies.",
      "Glabella: Midline prominence between the superciliary arches."
    ],
    "identificationTasks": [
      "supraorbital-margin",
      "supraorbital-notch-or-foramen",
      "glabella",
      "orbital-plate"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Frontal bone.",
      "Identify the Supraorbital margin."
    ],
    "flashcards": [
      {
        "question": "Identify Supraorbital margin on Frontal bone.",
        "answer": "Superior rim of the bony orbit.",
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Supraorbital notch or foramen on Frontal bone.",
        "answer": "Opening at the superior orbital rim for supraorbital neurovascular structures; morphology varies.",
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Glabella on Frontal bone.",
        "answer": "Midline prominence between the superciliary arches.",
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Orbital plate on Frontal bone.",
        "answer": "Thin portion forming the superior orbital wall.",
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "frontal-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Anterior cranium, forehead and superior orbit?",
        "options": [
          "Frontal bone",
          "Parietal bone",
          "Temporal bone",
          "Occipital bone"
        ],
        "correctAnswer": "Frontal bone",
        "explanation": "Frontal bone: Forms the forehead and contributes to the orbital roof and anterior cranial fossa.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "frontal-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Frontal bone, which landmark fits this description? Superior rim of the bony orbit.",
        "options": [
          "Orbital plate",
          "Supraorbital margin",
          "Supraorbital notch or foramen",
          "Glabella"
        ],
        "correctAnswer": "Supraorbital margin",
        "explanation": "Supraorbital margin: Superior rim of the bony orbit.",
        "targetLandmarkIds": [
          "supraorbital-margin"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "frontal-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Frontal bone, which landmark fits this description? Opening at the superior orbital rim for supraorbital neurovascular structures; morphology varies.",
        "options": [
          "Glabella",
          "Orbital plate",
          "Supraorbital notch or foramen",
          "Supraorbital margin"
        ],
        "correctAnswer": "Supraorbital notch or foramen",
        "explanation": "Supraorbital notch or foramen: Opening at the superior orbital rim for supraorbital neurovascular structures; morphology varies.",
        "targetLandmarkIds": [
          "supraorbital-notch-or-foramen"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "frontal-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Frontal bone, which landmark fits this description? Midline prominence between the superciliary arches.",
        "options": [
          "Supraorbital margin",
          "Supraorbital notch or foramen",
          "Orbital plate",
          "Glabella"
        ],
        "correctAnswer": "Glabella",
        "explanation": "Glabella: Midline prominence between the superciliary arches.",
        "targetLandmarkIds": [
          "glabella"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "skull",
          "neckmuscle"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "frontal-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Frontal bone in the Coronal suture?",
        "options": [
          "Parietal bone",
          "Maxilla",
          "Lacrimal bone",
          "Palatine bone"
        ],
        "correctAnswer": "Parietal bone",
        "explanation": "Frontal bone and Parietal bone have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "parietal"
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
      "id": "relation-parietal",
      "type": "articulates-with",
      "sourceStructureId": "frontal",
      "targetStructureId": "parietal",
      "targetStructureName": "Parietal bone",
      "targetSystem": "osteology",
      "description": "Selected contact: Coronal suture.",
      "landmarkIds": [],
      "referenceIds": [
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-nasal",
      "type": "articulates-with",
      "sourceStructureId": "frontal",
      "targetStructureId": "nasal",
      "targetStructureName": "Nasal bone",
      "targetSystem": "osteology",
      "description": "Selected contact: Frontonasal suture.",
      "landmarkIds": [],
      "referenceIds": [
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-zygomatic",
      "type": "articulates-with",
      "sourceStructureId": "frontal",
      "targetStructureId": "zygomatic",
      "targetStructureName": "Zygomatic bone",
      "targetSystem": "osteology",
      "description": "Selected contact: Frontozygomatic suture.",
      "landmarkIds": [],
      "referenceIds": [
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-ethmoid",
      "type": "articulates-with",
      "sourceStructureId": "frontal",
      "targetStructureId": "ethmoid",
      "targetStructureName": "Ethmoid bone",
      "targetSystem": "osteology",
      "description": "Selected contact: Frontoethmoidal suture.",
      "landmarkIds": [],
      "referenceIds": [
        "skull",
        "neckmuscle"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-sphenoid",
      "type": "articulates-with",
      "sourceStructureId": "frontal",
      "targetStructureId": "sphenoid",
      "targetStructureName": "Sphenoid bone",
      "targetSystem": "osteology",
      "description": "Selected contact: Sphenofrontal suture.",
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
      "frontal": {
        "structureId": "frontal",
        "side": "midline",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "frontal_bone"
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
