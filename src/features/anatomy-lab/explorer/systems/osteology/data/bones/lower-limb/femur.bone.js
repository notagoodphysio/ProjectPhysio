
/* =========================================================
   NOTAGOODPHYSIO — ANATOMICAL INTELLIGENCE
   Osteology / Lower Limb / Femur

   Content Version: 0.1.0
   Academic Status: Pending Review
   Geometry Registration: Pending Review
========================================================= */

import {
  createBoneRecord,
  createLandmark,
  createSurface,
  createAttachment,
  createArticulation,
  createRelationship,
  createClinicalCondition,
  createAssessmentQuestion,
  createGeometryInstance,
  createReference,
  BONE_TYPES,
  SKELETAL_DIVISIONS,
  LATERALITY,
  LANDMARK_TYPES,
  ATTACHMENT_TYPES,
  RELATIONSHIP_TYPES,
  REVIEW_STATUS,
} from '../../boneSchema.js'

/* =========================================================
   ACADEMIC REFERENCE CATALOGUE

   Bibliographic sources for subsequent academic review.
   Edition-specific pages must be verified before publication.
========================================================= */

const references = [
  createReference({
    id: 'gray',
    title: "Gray's Anatomy: The Anatomical Basis of Clinical Practice",
    authors: ['Susan Standring (Editor)'],
    edition: '42nd',
    publisher: 'Elsevier',
    chapter: 'Lower limb',
    notes: 'Reference catalogue entry; detailed source verification pending.',
  }),

  createReference({
    id: 'moore',
    title: 'Clinically Oriented Anatomy',
    authors: ['Keith L. Moore', 'Arthur F. Dalley', 'Anne M. R. Agur'],
    publisher: 'Wolters Kluwer',
    chapter: 'Lower limb',
  }),

  createReference({
    id: 'bdc',
    title: "BD Chaurasia's Human Anatomy",
    chapter: 'Lower limb — Osteology',
    publisher: 'CBS Publishers & Distributors',
  }),

  createReference({
    id: 'netter',
    title: 'Atlas of Human Anatomy',
    authors: ['Frank H. Netter'],
    publisher: 'Elsevier',
  }),

  createReference({
    id: 'neumann',
    title: 'Kinesiology of the Musculoskeletal System',
    authors: ['Donald A. Neumann'],
    publisher: 'Elsevier',
  }),
]

/* =========================================================
   LANDMARK FACTORY
========================================================= */

function landmark(
  id,
  name,
  type,
  region,
  location,
  description,
  clinicalSignificance = ''
) {
  return createLandmark({
    id,
    name,
    type,
    region,
    anatomicalLocation: location,
    description,
    clinicalSignificance,
    referenceIds: ['gray', 'bdc'],
    reviewStatus: REVIEW_STATUS.PENDING,
  })
}

/* =========================================================
   PROXIMAL FEMUR LANDMARKS
========================================================= */

const proximalLandmarks = [
  landmark(
    'femoral-head',
    'Head of femur',
    LANDMARK_TYPES.HEAD,
    'Proximal end',
    'Medial to the femoral neck',
    'Approximately spherical articular structure that articulates with the acetabulum.',
    'Intracapsular fractures and vascular disruption may compromise femoral head viability.'
  ),

  landmark(
    'fovea-capitis',
    'Fovea capitis',
    LANDMARK_TYPES.FOSSA,
    'Proximal end',
    'On the femoral head',
    'Small non-articular depression providing attachment for the ligament of the head of the femur.'
  ),

  landmark(
    'femoral-neck',
    'Neck of femur',
    LANDMARK_TYPES.NECK,
    'Proximal end',
    'Between the femoral head and shaft',
    'Connects the femoral head to the proximal shaft and transmits loads between the hip joint and femoral shaft.',
    'A common site of intracapsular fracture.'
  ),

  landmark(
    'greater-trochanter',
    'Greater trochanter',
    LANDMARK_TYPES.TROCHANTER,
    'Proximal end',
    'Lateral aspect of the proximal femur',
    'Large projection providing attachment for several gluteal and short external rotator muscles.',
    'Important palpable landmark and attachment region for the hip abductors.'
  ),

  landmark(
    'lesser-trochanter',
    'Lesser trochanter',
    LANDMARK_TYPES.TROCHANTER,
    'Proximal end',
    'Posteromedial aspect of the proximal femur',
    'Projection providing insertion for the iliopsoas tendon.'
  ),

  landmark(
    'intertrochanteric-line',
    'Intertrochanteric line',
    LANDMARK_TYPES.LINE,
    'Proximal end',
    'Anteriorly between the trochanters',
    'Anterior ridge associated with hip capsular and iliofemoral ligament attachment.'
  ),

  landmark(
    'intertrochanteric-crest',
    'Intertrochanteric crest',
    LANDMARK_TYPES.CREST,
    'Proximal end',
    'Posteriorly between the trochanters',
    'Prominent posterior ridge connecting the greater and lesser trochanters.'
  ),

  landmark(
    'trochanteric-fossa',
    'Trochanteric fossa',
    LANDMARK_TYPES.FOSSA,
    'Proximal end',
    'Medial aspect of the greater trochanter',
    'Depression providing insertion for obturator externus.'
  ),

  landmark(
    'quadrate-tubercle',
    'Quadrate tubercle',
    LANDMARK_TYPES.TUBERCLE,
    'Proximal end',
    'On the intertrochanteric crest',
    'Attachment region for quadratus femoris.'
  ),
]

/* =========================================================
   FEMORAL SHAFT LANDMARKS
========================================================= */

const shaftLandmarks = [
  landmark(
    'femoral-shaft',
    'Shaft of femur',
    LANDMARK_TYPES.OTHER,
    'Shaft',
    'Between the proximal and distal ends',
    'Strong tubular region with an anterior convexity, adapted for load transmission.'
  ),

  landmark(
    'linea-aspera',
    'Linea aspera',
    LANDMARK_TYPES.LINE,
    'Shaft',
    'Posterior aspect of the femoral shaft',
    'Longitudinal rough ridge providing attachment for muscles and intermuscular septa.'
  ),

  landmark(
    'medial-lip-linea-aspera',
    'Medial lip of linea aspera',
    LANDMARK_TYPES.LINE,
    'Shaft',
    'Medial margin of the linea aspera',
    'Attachment region associated with vastus medialis and adjacent adductor attachments.'
  ),

  landmark(
    'lateral-lip-linea-aspera',
    'Lateral lip of linea aspera',
    LANDMARK_TYPES.LINE,
    'Shaft',
    'Lateral margin of the linea aspera',
    'Attachment region associated with vastus lateralis and the short head of biceps femoris.'
  ),

  landmark(
    'gluteal-tuberosity',
    'Gluteal tuberosity',
    LANDMARK_TYPES.TUBEROSITY,
    'Shaft',
    'Posterolateral proximal shaft',
    'Roughened region providing attachment for gluteus maximus.'
  ),

  landmark(
    'pectineal-line',
    'Pectineal line',
    LANDMARK_TYPES.LINE,
    'Shaft',
    'Posteromedial proximal shaft',
    'Provides insertion for pectineus.'
  ),

  landmark(
    'medial-supracondylar-line',
    'Medial supracondylar line',
    LANDMARK_TYPES.LINE,
    'Distal shaft',
    'Medial boundary of the popliteal surface',
    'Distal continuation of the medial lip of the linea aspera.'
  ),

  landmark(
    'lateral-supracondylar-line',
    'Lateral supracondylar line',
    LANDMARK_TYPES.LINE,
    'Distal shaft',
    'Lateral boundary of the popliteal surface',
    'Distal continuation of the lateral lip of the linea aspera.'
  ),

  landmark(
    'popliteal-surface',
    'Popliteal surface',
    LANDMARK_TYPES.SURFACE,
    'Distal shaft',
    'Posterior aspect of the distal femur',
    'Approximately triangular surface forming part of the floor of the popliteal fossa.'
  ),
]

/* =========================================================
   DISTAL FEMUR LANDMARKS
========================================================= */

const distalLandmarks = [
  landmark(
    'medial-condyle',
    'Medial femoral condyle',
    LANDMARK_TYPES.CONDYLE,
    'Distal end',
    'Medial aspect of the distal femur',
    'Articular prominence participating in the medial tibiofemoral compartment.'
  ),

  landmark(
    'lateral-condyle',
    'Lateral femoral condyle',
    LANDMARK_TYPES.CONDYLE,
    'Distal end',
    'Lateral aspect of the distal femur',
    'Articular prominence participating in the lateral tibiofemoral compartment.'
  ),

  landmark(
    'medial-epicondyle',
    'Medial epicondyle',
    LANDMARK_TYPES.EPICONDYLE,
    'Distal end',
    'Medial aspect above the medial condyle',
    'Non-articular prominence associated with the tibial collateral ligament attachment.'
  ),

  landmark(
    'lateral-epicondyle',
    'Lateral epicondyle',
    LANDMARK_TYPES.EPICONDYLE,
    'Distal end',
    'Lateral aspect above the lateral condyle',
    'Non-articular prominence associated with the fibular collateral ligament attachment.'
  ),

  landmark(
    'adductor-tubercle',
    'Adductor tubercle',
    LANDMARK_TYPES.TUBERCLE,
    'Distal end',
    'Superior to the medial epicondyle',
    'Provides insertion for the hamstring part of adductor magnus.'
  ),

  landmark(
    'intercondylar-fossa',
    'Intercondylar fossa',
    LANDMARK_TYPES.FOSSA,
    'Distal end',
    'Between the femoral condyles posteriorly',
    'Deep notch containing the femoral attachment regions of the cruciate ligaments.'
  ),

  landmark(
    'patellar-surface',
    'Patellar surface',
    LANDMARK_TYPES.SURFACE,
    'Distal end',
    'Anterior aspect between the condyles',
    'Trochlear articular surface accommodating the patella during knee movement.'
  ),

  landmark(
    'popliteal-groove',
    'Groove for popliteus',
    LANDMARK_TYPES.GROOVE,
    'Distal end',
    'Lateral aspect of the lateral condyle',
    'Groove associated with the tendon of popliteus.'
  ),
]

const landmarks = [
  ...proximalLandmarks,
  ...shaftLandmarks,
  ...distalLandmarks,
]

/* =========================================================
   MUSCULAR ATTACHMENTS
========================================================= */

function muscle(
  id,
  name,
  type,
  region,
  landmarkIds,
  description,
  functionDescription
) {
  return createAttachment({
    id,
    name,
    type,
    relatedStructureId: id,
    relatedStructureName: name,
    boneRegion: region,
    landmarkIds,
    attachmentDescription: description,
    functionalSignificance: functionDescription,
    referenceIds: ['gray', 'bdc', 'moore'],
    reviewStatus: REVIEW_STATUS.PENDING,
  })
}

const insertion = ATTACHMENT_TYPES.MUSCLE_INSERTION
const origin = ATTACHMENT_TYPES.MUSCLE_ORIGIN

const muscularAttachments = [
  muscle(
    'gluteus-medius',
    'Gluteus medius',
    insertion,
    'Proximal end',
    ['greater-trochanter'],
    'Lateral surface of the greater trochanter.',
    'Hip abduction and pelvic stability.'
  ),

  muscle(
    'gluteus-minimus',
    'Gluteus minimus',
    insertion,
    'Proximal end',
    ['greater-trochanter'],
    'Anterior facet of the greater trochanter.',
    'Hip abduction and medial rotation.'
  ),

  muscle(
    'gluteus-maximus',
    'Gluteus maximus',
    insertion,
    'Proximal shaft',
    ['gluteal-tuberosity'],
    'Deep fibres attach to the gluteal tuberosity; other fibres insert into the iliotibial tract.',
    'Hip extension and external rotation.'
  ),

  muscle(
    'piriformis',
    'Piriformis',
    insertion,
    'Proximal end',
    ['greater-trochanter'],
    'Superior border of the greater trochanter.',
    'Hip external rotation and stabilisation.'
  ),

  muscle(
    'obturator-internus',
    'Obturator internus',
    insertion,
    'Proximal end',
    ['greater-trochanter'],
    'Medial surface of the greater trochanter.',
    'Hip external rotation.'
  ),

  muscle(
    'obturator-externus',
    'Obturator externus',
    insertion,
    'Proximal end',
    ['trochanteric-fossa'],
    'Trochanteric fossa.',
    'Hip external rotation and joint stability.'
  ),

  muscle(
    'superior-gemellus',
    'Superior gemellus',
    insertion,
    'Proximal end',
    ['greater-trochanter'],
    'Via the obturator internus tendon.',
    'Hip external rotation.'
  ),

  muscle(
    'inferior-gemellus',
    'Inferior gemellus',
    insertion,
    'Proximal end',
    ['greater-trochanter'],
    'Via the obturator internus tendon.',
    'Hip external rotation.'
  ),

  muscle(
    'quadratus-femoris',
    'Quadratus femoris',
    insertion,
    'Proximal end',
    ['quadrate-tubercle', 'intertrochanteric-crest'],
    'Quadrate tubercle and adjacent area.',
    'Hip external rotation.'
  ),

  muscle(
    'iliopsoas',
    'Iliopsoas',
    insertion,
    'Proximal end',
    ['lesser-trochanter'],
    'Lesser trochanter and adjacent attachment area.',
    'Hip flexion.'
  ),

  muscle(
    'pectineus',
    'Pectineus',
    insertion,
    'Proximal shaft',
    ['pectineal-line'],
    'Pectineal line of the femur.',
    'Hip adduction and flexion.'
  ),

  muscle(
    'adductor-longus',
    'Adductor longus',
    insertion,
    'Shaft',
    ['linea-aspera'],
    'Middle third of the linea aspera.',
    'Hip adduction.'
  ),

  muscle(
    'adductor-brevis',
    'Adductor brevis',
    insertion,
    'Proximal shaft',
    ['pectineal-line', 'linea-aspera'],
    'Pectineal line and proximal linea aspera.',
    'Hip adduction.'
  ),

  muscle(
    'adductor-magnus',
    'Adductor magnus',
    insertion,
    'Shaft and distal end',
    [
      'gluteal-tuberosity',
      'linea-aspera',
      'medial-supracondylar-line',
      'adductor-tubercle',
    ],
    'Adductor part attaches along the posterior femur; hamstring part inserts at the adductor tubercle.',
    'Hip adduction and extension.'
  ),

  muscle(
    'vastus-lateralis',
    'Vastus lateralis',
    origin,
    'Proximal end and shaft',
    [
      'greater-trochanter',
      'gluteal-tuberosity',
      'lateral-lip-linea-aspera',
    ],
    'Greater trochanter and lateral posterior femoral attachment regions.',
    'Knee extension.'
  ),

  muscle(
    'vastus-medialis',
    'Vastus medialis',
    origin,
    'Proximal end and shaft',
    [
      'intertrochanteric-line',
      'medial-lip-linea-aspera',
      'medial-supracondylar-line',
    ],
    'Medial femoral attachment regions.',
    'Knee extension and contribution to patellar control.'
  ),

  muscle(
    'vastus-intermedius',
    'Vastus intermedius',
    origin,
    'Shaft',
    ['femoral-shaft'],
    'Anterior and lateral surfaces of the proximal two-thirds of the shaft.',
    'Knee extension.'
  ),

  muscle(
    'biceps-femoris-short-head',
    'Biceps femoris — short head',
    origin,
    'Shaft',
    ['lateral-lip-linea-aspera', 'lateral-supracondylar-line'],
    'Lateral lip of linea aspera and lateral supracondylar line.',
    'Knee flexion and external rotation of the flexed knee.'
  ),

  muscle(
    'gastrocnemius-medial-head',
    'Gastrocnemius — medial head',
    origin,
    'Distal end',
    ['medial-condyle'],
    'Posterior femoral region superior to the medial condyle.',
    'Ankle plantarflexion and assistance with knee flexion.'
  ),

  muscle(
    'gastrocnemius-lateral-head',
    'Gastrocnemius — lateral head',
    origin,
    'Distal end',
    ['lateral-condyle'],
    'Lateral condylar region of the femur.',
    'Ankle plantarflexion and assistance with knee flexion.'
  ),

  muscle(
    'plantaris',
    'Plantaris',
    origin,
    'Distal end',
    ['lateral-supracondylar-line'],
    'Inferior part of the lateral supracondylar line.',
    'Weak assistance with knee flexion and plantarflexion.'
  ),

  muscle(
    'popliteus',
    'Popliteus',
    origin,
    'Distal end',
    ['lateral-condyle', 'popliteal-groove'],
    'Lateral femoral condylar attachment region.',
    'Assists unlocking and stabilisation of the knee.'
  ),

  muscle(
    'articularis-genus',
    'Articularis genus',
    origin,
    'Distal shaft',
    ['femoral-shaft'],
    'Anterior surface of the distal femoral shaft.',
    'Retracts the suprapatellar synovial membrane during knee extension.'
  ),
]

/* =========================================================
   LIGAMENTOUS ATTACHMENTS
========================================================= */

function ligament(id, name, landmarkIds, description) {
  return createAttachment({
    id,
    name,
    type: ATTACHMENT_TYPES.LIGAMENT,
    relatedStructureId: id,
    relatedStructureName: name,
    landmarkIds,
    attachmentDescription: description,
    referenceIds: ['gray', 'moore'],
    reviewStatus: REVIEW_STATUS.PENDING,
  })
}

const ligamentousAttachments = [
  ligament(
    'ligament-head-femur',
    'Ligament of head of femur',
    ['fovea-capitis'],
    'Attaches to the fovea capitis.'
  ),

  ligament(
    'iliofemoral-ligament',
    'Iliofemoral ligament',
    ['intertrochanteric-line'],
    'Femoral attachment along the intertrochanteric line.'
  ),

  ligament(
    'pubofemoral-ligament',
    'Pubofemoral ligament',
    ['intertrochanteric-line'],
    'Blends with the inferior hip capsule and iliofemoral ligament near the inferior intertrochanteric region.'
  ),

  ligament(
    'ischiofemoral-ligament',
    'Ischiofemoral ligament',
    ['greater-trochanter', 'femoral-neck'],
    'Spiral fibres blend with the capsule near the proximal femur.'
  ),

  ligament(
    'anterior-cruciate-ligament',
    'Anterior cruciate ligament',
    ['lateral-condyle', 'intercondylar-fossa'],
    'Attaches to the medial surface of the lateral femoral condyle within the intercondylar notch.'
  ),

  ligament(
    'posterior-cruciate-ligament',
    'Posterior cruciate ligament',
    ['medial-condyle', 'intercondylar-fossa'],
    'Attaches to the lateral surface of the medial femoral condyle within the intercondylar notch.'
  ),

  ligament(
    'tibial-collateral-ligament',
    'Tibial collateral ligament',
    ['medial-epicondyle'],
    'Femoral attachment near the medial epicondyle.'
  ),

  ligament(
    'fibular-collateral-ligament',
    'Fibular collateral ligament',
    ['lateral-epicondyle'],
    'Femoral attachment near the lateral epicondyle.'
  ),
]

/* =========================================================
   CAPSULAR ATTACHMENTS
========================================================= */

const capsularAttachments = [
  createAttachment({
    id: 'hip-joint-capsule',
    name: 'Hip joint capsule',
    type: ATTACHMENT_TYPES.CAPSULE,
    relatedStructureId: 'hip-joint-capsule',
    relatedStructureName: 'Hip joint capsule',
    landmarkIds: [
      'intertrochanteric-line',
      'femoral-neck',
    ],
    attachmentDescription:
      'Anteriorly attaches along the intertrochanteric line; posteriorly attaches to the femoral neck medial to the intertrochanteric crest.',
    referenceIds: ['gray', 'moore'],
    reviewStatus: REVIEW_STATUS.PENDING,
  }),

  createAttachment({
    id: 'knee-joint-capsule',
    name: 'Knee joint capsule',
    type: ATTACHMENT_TYPES.CAPSULE,
    relatedStructureId: 'knee-joint-capsule',
    relatedStructureName: 'Knee joint capsule',
    landmarkIds: ['medial-condyle', 'lateral-condyle'],
    attachmentDescription:
      'Attaches around the distal femoral articular margins with regional modifications related to surrounding tendons and ligaments.',
    referenceIds: ['gray'],
    reviewStatus: REVIEW_STATUS.PENDING,
  }),
]

/* =========================================================
   SURFACES AND BORDERS
========================================================= */

const surfaces = [
  createSurface({
    id: 'anterior-shaft-surface',
    name: 'Anterior surface',
    description: 'Convex shaft surface providing muscular attachment.',
    referenceIds: ['bdc'],
  }),

  createSurface({
    id: 'medial-shaft-surface',
    name: 'Medial surface',
    description: 'Relatively smooth medial aspect of the shaft.',
    referenceIds: ['bdc'],
  }),

  createSurface({
    id: 'lateral-shaft-surface',
    name: 'Lateral surface',
    description: 'Lateral aspect of the shaft associated with quadriceps attachments.',
    referenceIds: ['bdc'],
  }),

  createSurface({
    id: 'posterior-popliteal-surface',
    name: 'Popliteal surface',
    landmarkIds: ['popliteal-surface'],
    description: 'Posterior triangular surface of the distal femur.',
    referenceIds: ['gray', 'bdc'],
  }),
]

const borders = [
  createSurface({
    id: 'medial-border',
    name: 'Medial border',
    type: 'border',
    description: 'Separates the anterior and medial shaft surfaces.',
  }),

  createSurface({
    id: 'lateral-border',
    name: 'Lateral border',
    type: 'border',
    description: 'Separates the anterior and lateral shaft surfaces.',
  }),

  createSurface({
    id: 'posterior-border',
    name: 'Posterior border',
    type: 'border',
    landmarkIds: ['linea-aspera'],
    description: 'Prominent posterior border represented by the linea aspera.',
  }),
]

const articularSurfaces = [
  createSurface({
    id: 'head-articular-surface',
    name: 'Articular surface of femoral head',
    isArticular: true,
    landmarkIds: ['femoral-head'],
    description: 'Articulates with the acetabulum.',
    referenceIds: ['gray'],
  }),

  createSurface({
    id: 'medial-condylar-surface',
    name: 'Medial condylar articular surface',
    isArticular: true,
    landmarkIds: ['medial-condyle'],
    description: 'Participates in the medial tibiofemoral articulation.',
  }),

  createSurface({
    id: 'lateral-condylar-surface',
    name: 'Lateral condylar articular surface',
    isArticular: true,
    landmarkIds: ['lateral-condyle'],
    description: 'Participates in the lateral tibiofemoral articulation.',
  }),

  createSurface({
    id: 'trochlear-articular-surface',
    name: 'Patellar articular surface',
    isArticular: true,
    landmarkIds: ['patellar-surface'],
    description: 'Articulates with the posterior articular surface of the patella.',
  }),
]

/* =========================================================
   ARTICULATIONS
========================================================= */

const articulations = [
  createArticulation({
    id: 'femur-hip-articulation',
    jointId: 'hip-joint',
    jointName: 'Hip joint',
    articulatingBoneIds: ['hip-bone'],
    articularSurfaceIds: ['head-articular-surface'],
    jointClassification: 'Synovial',
    jointType: 'Ball-and-socket',
    movements: [
      'Flexion',
      'Extension',
      'Abduction',
      'Adduction',
      'Medial rotation',
      'Lateral rotation',
      'Circumduction',
    ],
    biomechanics:
      'Transfers loads between the pelvis and lower limb while permitting multiplanar movement.',
    referenceIds: ['gray', 'neumann'],
  }),

  createArticulation({
    id: 'femur-tibiofemoral-articulation',
    jointId: 'tibiofemoral-joint',
    jointName: 'Tibiofemoral joint',
    articulatingBoneIds: ['tibia'],
    articularSurfaceIds: [
      'medial-condylar-surface',
      'lateral-condylar-surface',
    ],
    jointClassification: 'Synovial',
    jointType: 'Modified hinge',
    movements: [
      'Flexion',
      'Extension',
      'Limited axial rotation',
    ],
    biomechanics:
      'Combines rolling, gliding and rotational movements during knee motion.',
    referenceIds: ['gray', 'neumann'],
  }),

  createArticulation({
    id: 'femur-patellofemoral-articulation',
    jointId: 'patellofemoral-joint',
    jointName: 'Patellofemoral joint',
    articulatingBoneIds: ['patella'],
    articularSurfaceIds: ['trochlear-articular-surface'],
    jointClassification: 'Synovial',
    jointType: 'Gliding articulation',
    movements: [
      'Patellar translation',
      'Patellar tilt',
      'Patellar rotation',
    ],
    biomechanics:
      'Contributes to the knee extensor mechanism and transmits quadriceps-related forces.',
    referenceIds: ['neumann'],
  }),
]

/* =========================================================
   CLINICAL ANATOMY
========================================================= */

const clinicalConditions = [
  createClinicalCondition({
    id: 'femoral-neck-fracture',
    name: 'Femoral neck fracture',
    category: 'Fracture',
    description:
      'Fracture involving the femoral neck, commonly intracapsular.',
    affectedLandmarkIds: ['femoral-neck'],
    riskFactors: [
      'Osteoporosis',
      'Falls',
      'High-energy trauma',
    ],
    complications: [
      'Avascular necrosis',
      'Non-union',
      'Reduced mobility',
    ],
    physiotherapyRelevance:
      'Postoperative mobility, functional rehabilitation and weight-bearing progression according to the treating team.',
    precautions: [
      'Follow surgical and weight-bearing restrictions.',
      'Suspected acute fracture requires urgent medical assessment.',
    ],
    referenceIds: ['moore'],
  }),

  createClinicalCondition({
    id: 'intertrochanteric-fracture',
    name: 'Intertrochanteric fracture',
    category: 'Fracture',
    description:
      'Extracapsular fracture involving the region between the greater and lesser trochanters.',
    affectedLandmarkIds: [
      'greater-trochanter',
      'lesser-trochanter',
      'intertrochanteric-line',
    ],
    physiotherapyRelevance:
      'Restoration of safe mobility, strength and functional independence following medical or surgical management.',
    referenceIds: ['moore'],
  }),

  createClinicalCondition({
    id: 'femoral-shaft-fracture',
    name: 'Femoral shaft fracture',
    category: 'Fracture',
    description:
      'Fracture of the femoral diaphysis, potentially associated with substantial soft-tissue injury and blood loss.',
    affectedLandmarkIds: ['femoral-shaft'],
    complications: [
      'Haemorrhage',
      'Fat embolism syndrome',
      'Malunion',
      'Non-union',
    ],
    referenceIds: ['moore'],
  }),

  createClinicalCondition({
    id: 'distal-femur-fracture',
    name: 'Distal femur fracture',
    category: 'Fracture',
    description:
      'Fracture involving the supracondylar or condylar region, sometimes extending into the knee joint.',
    affectedLandmarkIds: [
      'medial-condyle',
      'lateral-condyle',
    ],
    physiotherapyRelevance:
      'Recovery of knee mobility and function within fixation and healing constraints.',
    referenceIds: ['moore'],
  }),

  createClinicalCondition({
    id: 'femoral-head-osteonecrosis',
    name: 'Osteonecrosis of femoral head',
    category: 'Vascular pathology',
    description:
      'Bone tissue injury and death associated with compromised blood supply to the femoral head.',
    affectedLandmarkIds: ['femoral-head'],
    complications: [
      'Subchondral collapse',
      'Secondary osteoarthritis',
    ],
    referenceIds: ['gray', 'moore'],
  }),

  createClinicalCondition({
    id: 'femoroacetabular-impingement',
    name: 'Femoroacetabular impingement syndrome',
    category: 'Hip disorder',
    description:
      'Motion-related hip disorder involving symptoms, clinical signs and imaging findings associated with femoral or acetabular morphology.',
    affectedLandmarkIds: ['femoral-head', 'femoral-neck'],
    physiotherapyRelevance:
      'Assessment of movement, strength and functional limitations, with individualised rehabilitation.',
    referenceIds: ['moore'],
  }),

  createClinicalCondition({
    id: 'greater-trochanteric-pain',
    name: 'Greater trochanteric pain syndrome',
    category: 'Peritrochanteric disorder',
    description:
      'Lateral hip pain associated with structures around the greater trochanter, commonly including gluteal tendons.',
    affectedLandmarkIds: ['greater-trochanter'],
    physiotherapyRelevance:
      'Load management and progressive rehabilitation of the hip musculature.',
    referenceIds: ['moore'],
  }),
]

/* =========================================================
   LEARNING AND ASSESSMENT
========================================================= */

const assessmentQuestions = [
  createAssessmentQuestion({
    id: 'femur-mcq-01',
    question: 'Which muscle inserts into the lesser trochanter?',
    options: [
      'Gluteus medius',
      'Iliopsoas',
      'Piriformis',
      'Obturator externus',
    ],
    correctAnswer: 'Iliopsoas',
    explanation:
      'The iliopsoas tendon inserts into the lesser trochanter.',
    targetLandmarkIds: ['lesser-trochanter'],
    referenceIds: ['bdc'],
  }),

  createAssessmentQuestion({
    id: 'femur-mcq-02',
    question: 'Which landmark provides attachment for the ligament of the head of the femur?',
    options: [
      'Linea aspera',
      'Fovea capitis',
      'Adductor tubercle',
      'Trochanteric fossa',
    ],
    correctAnswer: 'Fovea capitis',
    explanation:
      'The fovea capitis is a non-articular depression on the femoral head.',
    targetLandmarkIds: ['fovea-capitis'],
    referenceIds: ['gray'],
  }),

  createAssessmentQuestion({
    id: 'femur-mcq-03',
    question: 'Which structure inserts into the adductor tubercle?',
    options: [
      'Adductor longus',
      'Adductor brevis',
      'Hamstring part of adductor magnus',
      'Vastus intermedius',
    ],
    correctAnswer: 'Hamstring part of adductor magnus',
    explanation:
      'The hamstring part of adductor magnus has a distal tendinous insertion at the adductor tubercle.',
    targetLandmarkIds: ['adductor-tubercle'],
    referenceIds: ['bdc'],
  }),

  createAssessmentQuestion({
    id: 'femur-mcq-04',
    question: 'Where is the linea aspera located?',
    options: [
      'Anterior shaft',
      'Posterior shaft',
      'Femoral head',
      'Patellar surface',
    ],
    correctAnswer: 'Posterior shaft',
    explanation:
      'The linea aspera is the prominent roughened ridge on the posterior shaft.',
    targetLandmarkIds: ['linea-aspera'],
    referenceIds: ['bdc'],
  }),

  createAssessmentQuestion({
    id: 'femur-mcq-05',
    question: 'Which artery is particularly important for adult femoral head blood supply?',
    options: [
      'Anterior tibial artery',
      'Medial circumflex femoral artery',
      'Superior gluteal artery',
      'Inferior epigastric artery',
    ],
    correctAnswer: 'Medial circumflex femoral artery',
    explanation:
      'Retinacular branches derived predominantly from the medial circumflex femoral artery provide a major contribution.',
    referenceIds: ['gray', 'moore'],
  }),
]

/* =========================================================
   GEOMETRY INSTANCES

   Existing mesh identifiers are validated.
   Landmark coordinates remain unregistered.
========================================================= */

function geometryInstance(side, meshId) {
  return createGeometryInstance({
    structureId: `femur-${side}`,
    side,
    modelUrl: 'models/anatomy/osteology/skeleton.glb',
    meshIds: [meshId],
    source: 'MSK Map',
    licence: 'CC BY-SA 4.0',
    attribution:
      'MSK Map; adapted from Z-Anatomy and BodyParts3D / DBCLS.',
    coordinateSpace: 'mesh-local',
    units: 'metres',
    geometryReviewStatus: REVIEW_STATUS.PENDING,
    notes:
      'Mesh identifier validated. Anatomical morphology, orientation, scale and landmark registration require further review.',
  })
}

/* =========================================================
   MASTER FEMUR RECORD
========================================================= */

const femur = createBoneRecord({
  identity: {
    id: 'femur',
    name: 'Femur',
    latinName: 'Femur',
    synonyms: ['Thigh bone'],
    boneType: BONE_TYPES.LONG,
    division: SKELETAL_DIVISIONS.APPENDICULAR,
    region: 'Lower limb',
    laterality: LATERALITY.BILATERAL,
    paired: true,
    instanceIds: ['femur-right', 'femur-left'],
  },

  summary:
    'The femur is the longest bone of the human body. It forms the skeletal framework of the thigh and participates in the hip and knee joints.',

  generalAnatomy: {
    overview:
      'The femur is a long weight-bearing bone consisting of a proximal end, shaft and distal end.',
    location:
      'Extends from the hip joint to the knee joint.',
    classification:
      'Long bone of the appendicular skeleton.',
    parts: [
      'Proximal end: head, neck and trochanters.',
      'Shaft: elongated diaphysis with posterior linea aspera.',
      'Distal end: condyles, epicondyles and patellar surface.',
    ],
    functions: [
      'Weight transmission',
      'Locomotion',
      'Muscular attachment',
      'Hip and knee articulation',
      'Mechanical leverage',
      'Marrow-containing skeletal structure',
    ],
    anatomicalImportance:
      'Provides a major mechanical link between the pelvis and leg.',
  },

  sideDetermination: {
    overview:
      'Laterality is determined using the orientation of the head, shaft and distal articular surfaces.',
    identificationSteps: [
      'Hold the expanded condylar end inferiorly.',
      'Direct the femoral head medially.',
      'Position the linea aspera posteriorly.',
      'Ensure the patellar surface faces anteriorly.',
      'Identify the side from the medial direction of the femoral head.',
    ],
    distinguishingFeatures: [
      'Head projects medially.',
      'Greater trochanter lies laterally.',
      'Linea aspera lies posteriorly.',
      'Patellar surface lies anteriorly.',
    ],
  },

  orientation: {
    anatomicalPosition:
      'The femur extends inferiorly from the hip, with the shaft normally inclined medially towards the knee.',
    superior: 'Femoral head and proximal end.',
    inferior: 'Medial and lateral condyles.',
    anterior: 'Patellar surface and intertrochanteric line.',
    posterior: 'Linea aspera and intertrochanteric crest.',
    medial: 'Femoral head and medial condyle.',
    lateral: 'Greater trochanter and lateral condyle.',
    orientationNotes:
      'Anatomical orientation is distinct from arbitrary model or camera coordinate axes.',
  },

  landmarks,

  surfacesAndBorders: {
    surfaces,
    borders,
    articularSurfaces,
    additionalFeatures: [
      'Anterior shaft convexity',
      'Posterior linea aspera',
      'Distal popliteal surface',
    ],
  },

  muscularAttachments,
  ligamentousAttachments,
  capsularAttachments,
  articulations,

  bloodSupply: {
    overview:
      'The femur receives blood through nutrient, periosteal, metaphyseal and epiphyseal vascular systems.',
    arteries: [
      'Medial circumflex femoral artery',
      'Lateral circumflex femoral artery',
      'Perforating branches of profunda femoris',
      'Nutrient arteries',
      'Regional genicular arterial contributions',
    ],
    veins: [
      'Accompanying deep venous channels',
      'Profunda femoris venous drainage',
    ],
    nutrientForamina: [
      'Commonly located along or near the linea aspera.',
      'Number and position demonstrate anatomical variation.',
    ],
    clinicalSignificance:
      'Disruption of retinacular vessels in intracapsular femoral neck fractures may compromise femoral head blood supply.',
  },

  neurovascularRelationships: {
    overview:
      'Important neurovascular structures surround the femur at the hip, thigh and knee.',
    nerves: [
      'Femoral nerve and its branches anteriorly',
      'Sciatic nerve posteriorly',
      'Obturator nerve branches medially',
      'Tibial and common fibular nerves in the distal posterior region',
    ],
    vessels: [
      'Femoral artery and vein',
      'Profunda femoris vessels',
      'Circumflex femoral vessels',
      'Popliteal vessels',
    ],
    adjacentStructures: [
      'Femoral triangle',
      'Adductor canal',
      'Popliteal fossa',
    ],
    clinicalSignificance:
      'Displaced fractures and surgical procedures may endanger adjacent neurovascular structures.',
  },

  internalArchitecture: {
    overview:
      'The femur combines compact cortical bone with trabecular bone and marrow-containing spaces.',
    corticalBone:
      'Forms a strong outer shell, particularly prominent along the shaft.',
    trabecularBone:
      'Concentrated in the proximal and distal ends, with architecture influenced by loading.',
    medullaryCavity:
      'Central marrow-containing cavity within the diaphysis.',
    periosteum:
      'Vascular connective tissue covering non-articular external bone surfaces.',
    endosteum:
      'Thin cellular lining of internal bone surfaces.',
    regionalArchitecture: [
      'Femoral head and neck trabecular architecture',
      'Thick diaphyseal cortex',
      'Distal metaphyseal trabecular bone',
    ],
    sectionAssets: [],
  },

  ossification: {
    overview:
      'The femur develops predominantly through endochondral ossification.',
    ossificationType: 'Endochondral',
    primaryCentres: [
      'Primary ossification centre of the shaft during fetal development.',
    ],
    secondaryCentres: [
      'Distal femoral epiphysis',
      'Femoral head',
      'Greater trochanter',
      'Lesser trochanter',
    ],
    fusionEvents: [
      'Progressive epiphyseal fusion during adolescence and early adulthood.',
    ],
    developmentalNotes:
      'Appearance and fusion ages vary with sex, population and skeletal maturity. Exact age ranges require source-specific verification.',
    clinicalSignificance:
      'Growth plate injuries may affect subsequent skeletal development.',
  },

  morphometry: {
    overview:
      'Femoral morphology varies with age, sex, body size and population.',
    measurements: [
      {
        name: 'Femoral length',
        description: 'Distance between defined proximal and distal landmarks.',
      },
      {
        name: 'Femoral neck-shaft angle',
        approximateValue: 125,
        units: 'degrees',
        notes: 'Illustrative adult value, not a universal normal threshold.',
      },
      {
        name: 'Femoral anteversion',
        description: 'Angular relationship between femoral neck and distal condylar reference axes.',
      },
      {
        name: 'Femoral offset',
        description: 'Perpendicular distance from the femoral head centre to a defined shaft axis.',
      },
      {
        name: 'Bicondylar width',
        description: 'Width across the distal femoral condyles using specified landmarks.',
      },
    ],
    populationNotes:
      'Morphometric values must be interpreted using population-specific reference data.',
    measurementMethod:
      'Requires validated landmarks, calibrated scale and a defined measurement protocol.',
    limitations:
      'No measurements have been calculated from the current prototype mesh.',
  },

  variations: {
    overview:
      'Femoral shape and orientation demonstrate normal anatomical variability.',
    anatomicalVariants: [
      'Variation in neck-shaft angle',
      'Variation in femoral version',
      'Variation in femoral offset',
      'Third trochanter',
      'Variation in condylar morphology',
    ],
    developmentalVariants: [
      'Coxa vara morphology',
      'Coxa valga morphology',
      'Increased or decreased femoral version',
    ],
    populationConsiderations:
      'Morphological variation does not automatically indicate symptomatic pathology.',
  },

  biomechanics: {
    overview:
      'The femur experiences compression, bending, shear and torsion during standing and movement.',
    mechanicalFunctions: [
      'Transmission of hip joint forces',
      'Transmission of knee joint forces',
      'Muscular leverage',
      'Support during single-leg stance',
    ],
    axes: [
      {
        name: 'Mechanical axis',
        description:
          'Line connecting the femoral head centre and knee centre.',
      },
      {
        name: 'Anatomical axis',
        description:
          'Longitudinal reference axis of the femoral shaft.',
      },
      {
        name: 'Transepicondylar axis',
        description:
          'Distal femoral reference axis defined using epicondylar landmarks.',
      },
    ],
    angles: [
      'Neck-shaft angle',
      'Femoral version',
      'Anatomical-mechanical axis relationship',
    ],
    loadTransmission:
      'Loads pass between the hip and knee through the proximal femur, shaft and distal condyles.',
    movementRelationships: [
      'Hip movement relative to pelvis',
      'Knee movement relative to tibia',
      'Patellar movement relative to trochlea',
    ],
    functionalSignificance:
      'Femoral morphology influences muscle moment arms, lower-limb alignment and joint mechanics.',
    limitations:
      'The current model does not perform validated force or stress simulations.',
  },

  clinicalAnatomy: {
    overview:
      'Femoral disorders may affect weight bearing, gait, hip function and knee function.',
    conditions: clinicalConditions,
    fracturePatterns: [
      'Femoral head fracture',
      'Femoral neck fracture',
      'Intertrochanteric fracture',
      'Subtrochanteric fracture',
      'Diaphyseal fracture',
      'Supracondylar fracture',
      'Condylar fracture',
    ],
    surgicalRelationships: [
      'Hip arthroplasty',
      'Intramedullary fixation',
      'Femoral osteotomy',
      'Distal femoral fixation',
      'Knee arthroplasty',
    ],
    clinicalPrecautions: [
      'Suspected acute fracture requires urgent assessment.',
      'Postoperative rehabilitation must follow procedure-specific restrictions.',
      'Educational content does not replace individual clinical evaluation.',
    ],
  },

  radiologicalAnatomy: {
    overview:
      'Radiography, CT and MRI provide complementary information about femoral anatomy and pathology.',
    identificationPoints: [
      'Femoral head contour',
      'Femoral neck',
      'Greater and lesser trochanters',
      'Cortical continuity',
      'Medullary canal',
      'Distal condyles',
    ],
    commonImagingViews: [
      'AP pelvis',
      'AP hip',
      'Appropriate lateral hip projection',
      'AP femur',
      'Lateral femur',
      'AP knee',
      'Lateral knee',
      'Patellofemoral axial projection',
    ],
    imagingRecords: [],
  },

  physiotherapy: {
    overview:
      'Femoral anatomy is fundamental to lower-limb assessment, movement analysis and rehabilitation.',
    palpation: [
      'Greater trochanter',
      'Medial femoral epicondyle',
      'Lateral femoral epicondyle',
      'Adductor tubercle where clinically accessible',
    ],
    assessmentRelevance: [
      'Hip range of motion',
      'Knee range of motion',
      'Lower-limb alignment',
      'Hip abductor function',
      'Quadriceps function',
      'Gait assessment',
      'Functional mobility',
    ],
    movementRelevance: [
      'Walking',
      'Running',
      'Squatting',
      'Stair negotiation',
      'Single-leg stance',
      'Sit-to-stand',
    ],
    rehabilitationConsiderations: [
      'Progressive loading according to diagnosis and tissue healing.',
      'Restoration of appropriate joint mobility.',
      'Muscle strengthening.',
      'Balance and functional training.',
      'Gait retraining when indicated.',
    ],
    precautions: [
      'Respect weight-bearing restrictions.',
      'Consider fracture healing and fixation stability.',
      'Screen for relevant red flags.',
    ],
  },

  learning: {
    objectives: [
      'Identify the side of an isolated femur.',
      'Describe its proximal end, shaft and distal end.',
      'Identify major anatomical landmarks.',
      'Explain muscular and ligamentous attachments.',
      'Describe hip and knee articulations.',
      'Explain the clinical significance of femoral blood supply.',
      'Relate femoral anatomy to physiotherapy practice.',
    ],

    keyPoints: [
      'The femur is a long bone.',
      'The head articulates with the acetabulum.',
      'The linea aspera is posterior.',
      'Iliopsoas inserts into the lesser trochanter.',
      'The distal femur articulates with tibia and patella.',
    ],

    identificationTasks: [
      'femoral-head',
      'fovea-capitis',
      'greater-trochanter',
      'lesser-trochanter',
      'linea-aspera',
      'adductor-tubercle',
      'medial-condyle',
      'lateral-condyle',
      'intercondylar-fossa',
      'patellar-surface',
    ],

    vivaQuestions: [
      'How do you determine the side of a femur?',
      'Describe the proximal end of the femur.',
      'Name the attachments of the greater trochanter.',
      'Describe the linea aspera and its attachments.',
      'Explain the blood supply of the femoral head.',
      'What is the clinical significance of femoral neck fractures?',
      'Differentiate the anatomical and mechanical axes.',
    ],

    flashcards: [
      {
        question: 'Longest bone in the human body?',
        answer: 'Femur.',
      },
      {
        question: 'Insertion of iliopsoas?',
        answer: 'Lesser trochanter.',
      },
      {
        question: 'Posterior ridge of femoral shaft?',
        answer: 'Linea aspera.',
      },
      {
        question: 'Insertion of obturator externus?',
        answer: 'Trochanteric fossa.',
      },
      {
        question: 'Insertion of hamstring part of adductor magnus?',
        answer: 'Adductor tubercle.',
      },
    ],

    assessmentQuestions,
  },

  relationships: [
    createRelationship({
      id: 'femur-hip-bone-relationship',
      type: RELATIONSHIP_TYPES.ARTICULATES_WITH,
      sourceStructureId: 'femur',
      targetStructureId: 'hip-bone',
      targetStructureName: 'Hip bone',
      targetSystem: 'osteology',
      landmarkIds: ['femoral-head'],
      referenceIds: ['gray'],
    }),

    createRelationship({
      id: 'femur-tibia-relationship',
      type: RELATIONSHIP_TYPES.ARTICULATES_WITH,
      sourceStructureId: 'femur',
      targetStructureId: 'tibia',
      targetStructureName: 'Tibia',
      targetSystem: 'osteology',
      landmarkIds: ['medial-condyle', 'lateral-condyle'],
      referenceIds: ['gray'],
    }),

    createRelationship({
      id: 'femur-patella-relationship',
      type: RELATIONSHIP_TYPES.ARTICULATES_WITH,
      sourceStructureId: 'femur',
      targetStructureId: 'patella',
      targetStructureName: 'Patella',
      targetSystem: 'osteology',
      landmarkIds: ['patellar-surface'],
      referenceIds: ['gray'],
    }),
  ],

  geometry: {
    instances: {
      'femur-right': geometryInstance('right', 'femur_r'),
      'femur-left': geometryInstance('left', 'femur_l'),
    },

    sourceLibraries: [
      {
        name: 'MSK Map',
        role: 'Current prototype geometry',
        licence: 'CC BY-SA 4.0',
      },
      {
        name: 'Z-Anatomy',
        role: 'Source lineage and candidate enrichment geometry',
        licence: 'CC BY-SA 4.0',
      },
      {
        name: 'BodyParts3D',
        role: 'Source lineage and comparative geometry',
        licence: 'CC BY 4.0',
      },
    ],

    scaleVerified: false,
    orientationVerified: false,
    morphologyReviewed: false,
    registrationStatus: REVIEW_STATUS.PENDING,
  },

  references,

  metadata: {
    contentVersion: '0.1.0',
    language: 'en',
    reviewStatus: REVIEW_STATUS.PENDING,

    intendedUse: 'anatomical-education',

    limitations: [
      'Draft academic content awaiting source-by-source verification.',
      'Bibliographic references require edition and page-level confirmation.',
      'Landmark coordinates have not been registered.',
      'Attachment footprints have not been mapped.',
      'Radiological assets have not been integrated.',
      'Cross-system identifiers are provisional.',
      'Geometry has not undergone formal anatomical review.',
      'Not intended for independent clinical decision-making.',
    ],

    changeLog: [
      {
        version: '0.1.0',
        description:
          'Initial structured femur anatomical record.',
      },
    ],
  },
})

export default femur

/* =========================================================
   END OF FEMUR ANATOMICAL RECORD
========================================================= */
