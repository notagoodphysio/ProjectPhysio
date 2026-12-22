// NOTAGOODPHYSIO | Original academic foundation | Pending independent academic review.
import { createBoneRecord } from "../../boneSchema.js"

export default createBoneRecord({
  "identity": {
    "id": "vomer",
    "name": "Vomer",
    "boneType": "flat",
    "division": "axial",
    "region": "Facial bones",
    "laterality": "midline",
    "paired": false,
    "instanceIds": [
      "vomer"
    ]
  },
  "summary": "Separates the right and left nasal passages posteriorly and inferiorly.",
  "generalAnatomy": {
    "overview": "Separates the right and left nasal passages posteriorly and inferiorly.",
    "location": "Inferoposterior bony nasal septum",
    "classification": "Flat bone",
    "parts": [
      "Superior border",
      "Inferior border",
      "Posterior border"
    ],
    "functions": [
      "Separates the right and left nasal passages posteriorly and inferiorly."
    ],
    "referenceIds": [
      "skull"
    ]
  },
  "orientation": {
    "anatomicalPosition": "Inferoposterior bony nasal septum",
    "referenceIds": [
      "skull"
    ]
  },
  "landmarks": [
    {
      "id": "superior-border",
      "name": "Superior border",
      "latinName": "",
      "synonyms": [],
      "type": "border",
      "region": "Vomer",
      "description": "Upper edge at the sphenoid and ethmoid region.",
      "anatomicalLocation": "Upper edge at the sphenoid and ethmoid region.",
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
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "inferior-border",
      "name": "Inferior border",
      "latinName": "",
      "synonyms": [],
      "type": "border",
      "region": "Vomer",
      "description": "Lower edge resting on the nasal crests of the palate.",
      "anatomicalLocation": "Lower edge resting on the nasal crests of the palate.",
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
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "posterior-border",
      "name": "Posterior border",
      "latinName": "",
      "synonyms": [],
      "type": "border",
      "region": "Vomer",
      "description": "Free margin separating posterior nasal apertures.",
      "anatomicalLocation": "Free margin separating posterior nasal apertures.",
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
        "skull"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "surfacesAndBorders": {
    "surfaces": [],
    "borders": [
      {
        "id": "surface-superior-border",
        "name": "Superior border",
        "type": "border",
        "description": "Upper edge at the sphenoid and ethmoid region.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "superior-border"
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
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "surface-inferior-border",
        "name": "Inferior border",
        "type": "border",
        "description": "Lower edge resting on the nasal crests of the palate.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "inferior-border"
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
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "surface-posterior-border",
        "name": "Posterior border",
        "type": "border",
        "description": "Free margin separating posterior nasal apertures.",
        "anatomicalLocation": "",
        "isArticular": false,
        "landmarkIds": [
          "posterior-border"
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
          "skull"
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
      "id": "joint-vomer-sphenoid-junction-1",
      "jointId": "",
      "jointName": "Vomer-sphenoid junction",
      "articulatingBoneIds": [
        "vomer",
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
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-vomer-ethmoid-junction-2",
      "jointId": "",
      "jointName": "Vomer-ethmoid junction",
      "articulatingBoneIds": [
        "vomer",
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
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-inferior-septal-contact-3",
      "jointId": "",
      "jointName": "Inferior septal contact",
      "articulatingBoneIds": [
        "vomer",
        "maxilla"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "fibrous",
      "jointType": "suture",
      "description": "Selected anatomical contact with Maxilla.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "joint-inferior-septal-contact-4",
      "jointId": "",
      "jointName": "Inferior septal contact",
      "articulatingBoneIds": [
        "vomer",
        "palatine"
      ],
      "articularSurfaceIds": [],
      "jointClassification": "fibrous",
      "jointType": "suture",
      "description": "Selected anatomical contact with Palatine bone.",
      "movements": [],
      "supportingStructureIds": [],
      "biomechanics": "",
      "clinicalSignificance": "",
      "referenceIds": [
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
    "overview": "Separates the right and left nasal passages posteriorly and inferiorly.",
    "mechanicalFunctions": [
      "Separates the right and left nasal passages posteriorly and inferiorly."
    ],
    "movementRelationships": [
      "Vomer-sphenoid junction: Selected anatomical contact with Sphenoid bone.",
      "Vomer-ethmoid junction: Selected anatomical contact with Ethmoid bone.",
      "Inferior septal contact: Selected anatomical contact with Maxilla.",
      "Inferior septal contact: Selected anatomical contact with Palatine bone."
    ],
    "referenceIds": [
      "skull"
    ]
  },
  "clinicalAnatomy": {
    "anatomicalJointCorrelations": [
      {
        "id": "clinical-joint-1",
        "name": "Vomer-sphenoid junction",
        "description": "Anatomical relationship to Sphenoid bone. ",
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-2",
        "name": "Vomer-ethmoid junction",
        "description": "Anatomical relationship to Ethmoid bone. ",
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "clinical-joint-3",
        "name": "Inferior septal contact",
        "description": "Anatomical relationship to Maxilla. ",
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "referenceIds": [
      "skull"
    ]
  },
  "radiologicalAnatomy": {
    "identificationPoints": [
      "Superior border: Upper edge at the sphenoid and ethmoid region. Visibility depends on modality and projection.",
      "Inferior border: Lower edge resting on the nasal crests of the palate. Visibility depends on modality and projection.",
      "Posterior border: Free margin separating posterior nasal apertures. Visibility depends on modality and projection."
    ],
    "referenceIds": [
      "skull"
    ]
  },
  "learning": {
    "objectives": [
      "Identify Vomer in the anatomical position.",
      "Describe selected landmarks and anatomical connections."
    ],
    "keyPoints": [
      "Separates the right and left nasal passages posteriorly and inferiorly.",
      "Superior border: Upper edge at the sphenoid and ethmoid region.",
      "Inferior border: Lower edge resting on the nasal crests of the palate.",
      "Posterior border: Free margin separating posterior nasal apertures."
    ],
    "identificationTasks": [
      "superior-border",
      "inferior-border",
      "posterior-border"
    ],
    "vivaQuestions": [
      "Describe the location and principal function of Vomer.",
      "Identify the Superior border."
    ],
    "flashcards": [
      {
        "question": "Identify Superior border on Vomer.",
        "answer": "Upper edge at the sphenoid and ethmoid region.",
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Inferior border on Vomer.",
        "answer": "Lower edge resting on the nasal crests of the palate.",
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "question": "Identify Posterior border on Vomer.",
        "answer": "Free margin separating posterior nasal apertures.",
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      }
    ],
    "assessmentQuestions": [
      {
        "id": "vomer-mcq-1",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which bone is found in this location: Inferoposterior bony nasal septum?",
        "options": [
          "Vomer",
          "Maxilla",
          "Zygomatic bone",
          "Nasal bone"
        ],
        "correctAnswer": "Vomer",
        "explanation": "Vomer: Separates the right and left nasal passages posteriorly and inferiorly.",
        "targetLandmarkIds": [],
        "targetStructureIds": [],
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "vomer-mcq-2",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Vomer, which landmark fits this description? Upper edge at the sphenoid and ethmoid region.",
        "options": [
          "Articular disc",
          "Superior border",
          "Inferior border",
          "Posterior border"
        ],
        "correctAnswer": "Superior border",
        "explanation": "Superior border: Upper edge at the sphenoid and ethmoid region.",
        "targetLandmarkIds": [
          "superior-border"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "vomer-mcq-3",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Vomer, which landmark fits this description? Lower edge resting on the nasal crests of the palate.",
        "options": [
          "Posterior border",
          "Articular disc",
          "Inferior border",
          "Superior border"
        ],
        "correctAnswer": "Inferior border",
        "explanation": "Inferior border: Lower edge resting on the nasal crests of the palate.",
        "targetLandmarkIds": [
          "inferior-border"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "vomer-mcq-4",
        "type": "mcq",
        "difficulty": "basic",
        "question": "On Vomer, which landmark fits this description? Free margin separating posterior nasal apertures.",
        "options": [
          "Superior border",
          "Inferior border",
          "Articular disc",
          "Posterior border"
        ],
        "correctAnswer": "Posterior border",
        "explanation": "Posterior border: Free margin separating posterior nasal apertures.",
        "targetLandmarkIds": [
          "posterior-border"
        ],
        "targetStructureIds": [],
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      },
      {
        "id": "vomer-mcq-5",
        "type": "mcq",
        "difficulty": "basic",
        "question": "Which of these bones participates with Vomer in the Vomer-sphenoid junction?",
        "options": [
          "Sphenoid bone",
          "C3 cervical vertebra",
          "C4 cervical vertebra",
          "C5 cervical vertebra"
        ],
        "correctAnswer": "Sphenoid bone",
        "explanation": "Vomer and Sphenoid bone have this anatomical contact.",
        "targetLandmarkIds": [],
        "targetStructureIds": [
          "sphenoid"
        ],
        "referenceIds": [
          "skull"
        ],
        "reviewStatus": "pending-review"
      }
    ]
  },
  "relationships": [
    {
      "id": "relation-sphenoid",
      "type": "articulates-with",
      "sourceStructureId": "vomer",
      "targetStructureId": "sphenoid",
      "targetStructureName": "Sphenoid bone",
      "targetSystem": "osteology",
      "description": "Selected contact: Vomer-sphenoid junction.",
      "landmarkIds": [],
      "referenceIds": [
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-ethmoid",
      "type": "articulates-with",
      "sourceStructureId": "vomer",
      "targetStructureId": "ethmoid",
      "targetStructureName": "Ethmoid bone",
      "targetSystem": "osteology",
      "description": "Selected contact: Vomer-ethmoid junction.",
      "landmarkIds": [],
      "referenceIds": [
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-maxilla",
      "type": "articulates-with",
      "sourceStructureId": "vomer",
      "targetStructureId": "maxilla",
      "targetStructureName": "Maxilla",
      "targetSystem": "osteology",
      "description": "Selected contact: Inferior septal contact.",
      "landmarkIds": [],
      "referenceIds": [
        "skull"
      ],
      "reviewStatus": "pending-review"
    },
    {
      "id": "relation-palatine",
      "type": "articulates-with",
      "sourceStructureId": "vomer",
      "targetStructureId": "palatine",
      "targetStructureName": "Palatine bone",
      "targetSystem": "osteology",
      "description": "Selected contact: Inferior septal contact.",
      "landmarkIds": [],
      "referenceIds": [
        "skull"
      ],
      "reviewStatus": "pending-review"
    }
  ],
  "geometry": {
    "instances": {
      "vomer": {
        "structureId": "vomer",
        "side": "midline",
        "modelUrl": "models/anatomy/osteology/skeleton.glb",
        "meshIds": [
          "vomer"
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
