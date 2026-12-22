/* =========================================================
   NOTAGOODPHYSIO - ANATOMICAL INTELLIGENCE
   Osteology / Lower Limb / Tibia
   Content version 0.1.0 | Academic and geometry review pending

   One academic record serves both tibiae. It contains only
   descriptive anatomy, not pre-registered 3D coordinates.
========================================================= */
import {
  createBoneRecord, createLandmark, createSurface, createAttachment,
  createArticulation, createRelationship, createClinicalCondition,
  createAssessmentQuestion, createGeometryInstance, createReference,
  BONE_TYPES, SKELETAL_DIVISIONS, LATERALITY, LANDMARK_TYPES,
  ATTACHMENT_TYPES, RELATIONSHIP_TYPES, REVIEW_STATUS,
} from '../../boneSchema.js'

const PENDING = REVIEW_STATUS.PENDING
const L = LANDMARK_TYPES
const A = ATTACHMENT_TYPES

// Publicly accessible references consulted for this draft.
// URLs are source references, not permission to reuse their illustrations.
const referenceSpecs = [
  ['openstax-leg', 'Anatomy and Physiology 2e: Bones of the Lower Limb', ['OpenStax'], 'https://openstax.org/books/anatomy-and-physiology-2e/pages/8-4-bones-of-the-lower-limb'],
  ['openstax-bone', 'Anatomy and Physiology 2e: Bone Structure', ['OpenStax'], 'https://openstax.org/books/anatomy-and-physiology-2e/pages/6-3-bone-structure'],
  ['tma-tibia', 'The Tibia', ['Oliver Jones', 'TeachMeAnatomy'], 'https://teachmeanatomy.info/lower-limb/bones/tibia/'],
  ['stat-tibia', 'Anatomy, Bony Pelvis and Lower Limb: Tibia', ['StatPearls'], 'https://www.ncbi.nlm.nih.gov/books/NBK526053/'],
  ['stat-leg', 'Anatomy, Bony Pelvis and Lower Limb: Leg Bones', ['StatPearls'], 'https://www.ncbi.nlm.nih.gov/books/NBK537024/'],
  ['stat-knee', 'Anatomy, Bony Pelvis and Lower Limb, Knee', ['StatPearls'], 'https://www.ncbi.nlm.nih.gov/books/NBK500017/'],
  ['stat-ankle', 'Anatomy, Bony Pelvis and Lower Limb: Foot and Ankle', ['StatPearls'], 'https://www.ncbi.nlm.nih.gov/books/NBK546698/'],
  ['ttu-muscles', 'Anatomy Tables: Muscles of the Lower Limb', ['Texas Tech University Health Sciences Center El Paso'], 'https://anatomy.ttuhscep.edu/anatomytables/muscles_lowerlimb.html'],
  ['ttu-thigh', 'Anatomy Tables: Anterior and Medial Thigh', ['Texas Tech University Health Sciences Center El Paso'], 'https://anatomy.ttuhscep.edu/musculoskeletal_system/thigh_tables.html'],
  ['ttu-posterior', 'Anatomy Tables: Hip and Posterior Thigh and Leg', ['Texas Tech University Health Sciences Center El Paso'], 'https://anatomy.ttuhscep.edu/musculoskeletal_system/gluteal_tables.html'],
  ['torsion-review', 'Tibial Torsion and Patellofemoral Pain and Instability in the Adult Population: Current Concept Review', [], 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7930175/'],
  ['aaos-shaft', 'Tibial (Shinbone) Shaft Fractures', ['American Academy of Orthopaedic Surgeons'], 'https://www.orthoinfo.org/bodypart/kneelower-leg/tibia-shinbone-shaft-fractures/'],
  ['aaos-plateau', 'Fractures of the Proximal Tibia (Shinbone)', ['American Academy of Orthopaedic Surgeons'], 'https://www.orthoinfo.org/bodypart/kneelower-leg/fractures-of-the-proximal-tibia-shinbone'],
  ['aaos-pilon', 'Pilon Fractures of the Ankle', ['American Academy of Orthopaedic Surgeons'], 'https://www.orthoinfo.org/bodypart/foot-ankle/pilon-fractures-of-the-ankle'],
  ['aaos-osd', 'Osgood-Schlatter Disease (Knee Pain)', ['American Academy of Orthopaedic Surgeons'], 'https://www.orthoinfo.org/bodypart/kneelower-leg/osgood-schlatter-disease-knee-pain/'],
  ['aaos-mtss', 'Shin Splints', ['American Academy of Orthopaedic Surgeons'], 'https://www.orthoinfo.org/bodypart/kneelower-leg/shin-splints/'],
]
const references = referenceSpecs.map(([id, title, authors, url]) =>
  createReference({ id, title, authors, url, type: 'online-reference',
    notes: 'Consulted for this educational draft; formal academic review remains pending.' })
)

const proximal = 'Proximal end'
const shaft = 'Shaft'
const distal = 'Distal end'

function landmark(id, name, type, region, anatomicalLocation, description, referenceIds, extra = {}) {
  return createLandmark({
    id, name, type, region, anatomicalLocation, description,
    referenceIds, reviewStatus: PENDING, ...extra,
  })
}

const landmarkRecords = [
  landmark('medial-condyle', 'Medial tibial condyle', L.CONDYLE, proximal,
    'Medial expansion of the proximal tibia', 'Supports the medial part of the femorotibial articulation.',
    ['openstax-leg', 'tma-tibia']),
  landmark('lateral-condyle', 'Lateral tibial condyle', L.CONDYLE, proximal,
    'Lateral expansion of the proximal tibia', 'Supports the lateral knee compartment; the fibular head articulates with its posterolateral aspect.',
    ['openstax-leg', 'tma-tibia']),
  landmark('intercondylar-eminence', 'Intercondylar eminence', L.SPINE, proximal,
    'Between the medial and lateral plateau surfaces', 'Elevated central region containing medial and lateral intercondylar tubercles.',
    ['openstax-leg', 'tma-tibia']),
  landmark('medial-intercondylar-tubercle', 'Medial intercondylar tubercle', L.TUBERCLE, proximal,
    'Medial projection of the intercondylar eminence', 'Part of the central bony ridge separating the two tibial articular surfaces.',
    ['tma-tibia']),
  landmark('lateral-intercondylar-tubercle', 'Lateral intercondylar tubercle', L.TUBERCLE, proximal,
    'Lateral projection of the intercondylar eminence', 'The lateral component of the elevated intercondylar region.',
    ['tma-tibia']),
  landmark('anterior-intercondylar-area', 'Anterior intercondylar area', L.SURFACE, proximal,
    'Central plateau anterior to the eminence', 'Includes the tibial attachment region of the anterior cruciate ligament.',
    ['stat-knee']),
  landmark('posterior-intercondylar-area', 'Posterior intercondylar area', L.SURFACE, proximal,
    'Central plateau posterior to the eminence', 'Includes the tibial attachment region of the posterior cruciate ligament.',
    ['stat-knee']),
  landmark('tibial-tuberosity', 'Tibial tuberosity', L.TUBEROSITY, proximal,
    'Anterior prominence below the plateau', 'Terminal bony attachment of the patellar ligament, through which quadriceps force reaches the tibia.',
    ['openstax-leg', 'aaos-osd'], {
      palpation: 'Palpable prominence just inferior to the patella.',
      clinicalSignificance: 'Site involved in Osgood-Schlatter disease.',
    }),
  landmark('gerdy-tubercle', "Gerdy's tubercle", L.TUBERCLE, proximal,
    'Anterolateral region of the proximal tibia', 'Distal attachment region of the iliotibial tract.',
    ['stat-tibia']),
  landmark('fibular-articular-facet', 'Facet for the fibular head', L.FACET, proximal,
    'Posterolateral aspect of the lateral condyle', 'Participates in the superior tibiofibular articulation.',
    ['openstax-leg', 'tma-tibia']),
  landmark('anterior-border', 'Anterior border (tibial crest)', L.BORDER, shaft,
    'Anterior edge of the shaft', 'Superficial ridge extending inferiorly from the tibial tuberosity.',
    ['openstax-leg'], { palpation: 'The shin crest is superficial and readily identifiable.' }),
  landmark('medial-border', 'Medial border', L.BORDER, shaft,
    'Medial margin of the shaft', 'Separates the medial and posterior shaft surfaces.',
    ['tma-tibia']),
  landmark('interosseous-border', 'Interosseous border', L.BORDER, shaft,
    'Lateral margin facing the fibula', 'Attachment margin of the interosseous membrane of the leg.',
    ['openstax-leg', 'tma-tibia']),
  landmark('soleal-line', 'Soleal line', L.LINE, shaft,
    'Oblique ridge across the upper posterior shaft', 'An attachment area for soleus and a landmark defining adjacent posterior muscle regions.',
    ['openstax-leg', 'ttu-posterior']),
  landmark('nutrient-foramen', 'Nutrient foramen', L.FORAMEN, shaft,
    'Usually on the posterior shaft below the soleal line', 'Entry for the main nutrient vessel; exact position is variable.',
    ['stat-tibia', 'stat-leg']),
  landmark('medial-malleolus', 'Medial malleolus', L.PROCESS, distal,
    'Inferomedial projection at the ankle', 'Forms the medial wall of the ankle mortise and provides a ligament attachment region.',
    ['openstax-leg', 'stat-ankle'], { palpation: 'The bony prominence on the medial ankle.' }),
  landmark('fibular-notch', 'Fibular notch', L.NOTCH, distal,
    'Lateral surface at the distal end', 'Accommodates the lower end of the fibula at the distal tibiofibular articulation.',
    ['openstax-leg', 'stat-ankle']),
  landmark('tibial-plafond', 'Tibial plafond', L.SURFACE, distal,
    'Inferior articular surface of the distal tibia', 'Roof of the ankle mortise, facing the superior surface of the talus.',
    ['stat-ankle', 'aaos-pilon']),
]

function attachment(id, name, type, relatedStructureId, region, landmarkIds, surfaceIds,
  attachmentDescription, functionalSignificance, referenceIds) {
  return createAttachment({
    id, name, type, relatedStructureId, relatedStructureName: name,
    boneRegion: region, landmarkIds, surfaceIds,
    attachmentDescription, functionalSignificance, referenceIds,
    reviewStatus: PENDING,
  })
}

const muscularAttachments = [
  attachment('sartorius-insertion', 'Sartorius', A.MUSCLE_INSERTION, 'sartorius', proximal, [], ['medial-shaft-surface'],
    'Part of the pes anserinus on the upper anteromedial tibia.', 'Contributes to knee flexion and medial rotation of the flexed leg.', ['ttu-thigh', 'ttu-muscles']),
  attachment('gracilis-insertion', 'Gracilis', A.MUSCLE_INSERTION, 'gracilis', proximal, [], ['medial-shaft-surface'],
    'Pes anserinus on the upper medial tibia.', 'Connects the medial thigh to the medial knee region.', ['ttu-thigh', 'ttu-muscles']),
  attachment('semitendinosus-insertion', 'Semitendinosus', A.MUSCLE_INSERTION, 'semitendinosus', proximal, [], ['medial-shaft-surface'],
    'Pes anserinus on the proximal medial tibia.', 'Transmits hamstring force across the knee.', ['ttu-thigh', 'ttu-muscles']),
  attachment('semimembranosus-insertion', 'Semimembranosus', A.MUSCLE_INSERTION, 'semimembranosus', proximal, ['medial-condyle'], [],
    'Main distal attachment on the posteromedial aspect of the medial tibial condyle.', 'Contributes to knee flexion and medial rotation.', ['stat-tibia', 'ttu-muscles']),
  attachment('popliteus-insertion', 'Popliteus', A.MUSCLE_INSERTION, 'popliteus', proximal, [], ['posterior-shaft-surface'],
    'Proximal posterior tibia superior to the soleal line.', 'Participates in unlocking the extended knee.', ['ttu-posterior']),
  attachment('tibialis-anterior-origin', 'Tibialis anterior', A.MUSCLE_ORIGIN, 'tibialis-anterior', shaft, ['lateral-condyle'], ['lateral-shaft-surface'],
    'Lateral tibial condyle and upper lateral shaft, with associated connective tissue attachments.', 'Transfers dorsiflexion and inversion muscle forces.', ['ttu-muscles']),
  attachment('extensor-digitorum-longus-origin', 'Extensor digitorum longus', A.MUSCLE_ORIGIN, 'extensor-digitorum-longus', proximal, ['lateral-condyle'], [],
    'Tibial contribution arises from the lateral condyle; additional origin is on the fibula and interosseous membrane.', 'Contributes to toe extension.', ['ttu-muscles']),
  attachment('soleus-origin', 'Soleus', A.MUSCLE_ORIGIN, 'soleus', shaft, ['soleal-line', 'medial-border'], ['posterior-shaft-surface'],
    'Tibial origin includes the soleal line and adjacent medial border.', 'Connects the posterior leg muscle to the tibial shaft for plantarflexion.', ['stat-tibia', 'ttu-muscles']),
  attachment('tibialis-posterior-origin', 'Tibialis posterior', A.MUSCLE_ORIGIN, 'tibialis-posterior', shaft, [], ['posterior-shaft-surface'],
    'Posterolateral part of the posterior tibial surface, with origin also from the fibula and membrane.', 'Contributes to plantarflexion and inversion.', ['ttu-posterior']),
  attachment('flexor-digitorum-longus-origin', 'Flexor digitorum longus', A.MUSCLE_ORIGIN, 'flexor-digitorum-longus', shaft, [], ['posterior-shaft-surface'],
    'Medial part of the posterior tibia below the soleal line.', 'Transmits force to the lesser toes.', ['ttu-posterior']),
]

const ligamentousAttachments = [
  attachment('patellar-ligament', 'Patellar ligament (patellar tendon)', A.LIGAMENT, 'patellar-ligament', proximal, ['tibial-tuberosity'], [],
    'Connects the distal patella to the tibial tuberosity.', 'Completes the knee extensor mechanism.', ['openstax-leg', 'aaos-osd']),
  attachment('acl-tibial-attachment', 'Anterior cruciate ligament', A.LIGAMENT, 'anterior-cruciate-ligament', proximal, ['anterior-intercondylar-area'], [],
    'Attaches in the anterior intercondylar region.', 'Helps resist forward displacement of the tibia relative to the femur.', ['stat-knee']),
  attachment('pcl-tibial-attachment', 'Posterior cruciate ligament', A.LIGAMENT, 'posterior-cruciate-ligament', proximal, ['posterior-intercondylar-area'], [],
    'Attaches in the posterior intercondylar region.', 'Helps resist backward displacement of the tibia relative to the femur.', ['stat-knee']),
  attachment('mcl-tibial-attachment', 'Medial collateral ligament', A.LIGAMENT, 'medial-collateral-ligament', proximal, ['medial-condyle'], ['medial-shaft-surface'],
    'Tibial attachments are on the medial side of the proximal tibia; superficial and deep layers differ in extent.', 'Contributes to medial knee stability.', ['stat-knee']),
  attachment('deltoid-ligament', 'Deltoid ligament complex', A.LIGAMENT, 'deltoid-ligament', distal, ['medial-malleolus'], [],
    'Proximal attachment is at the medial malleolus.', 'Supports the medial aspect of the ankle.', ['stat-ankle']),
  attachment('aitfl', 'Anterior inferior tibiofibular ligament', A.LIGAMENT, 'anterior-inferior-tibiofibular-ligament', distal, ['fibular-notch'], [],
    'Connects the anterior distal tibial region to the fibula.', 'Contributes to syndesmotic stability.', ['stat-ankle']),
  attachment('pitfl', 'Posterior inferior tibiofibular ligament', A.LIGAMENT, 'posterior-inferior-tibiofibular-ligament', distal, ['fibular-notch'], [],
    'Connects the posterior distal tibial region to the fibula.', 'Contributes to syndesmotic stability.', ['stat-ankle']),
]

const capsularAttachments = [
  attachment('knee-capsule', 'Tibial attachment of knee capsule', A.CAPSULE, 'knee-joint-capsule', proximal, ['medial-condyle', 'lateral-condyle'], [],
    'Capsular attachment around the peripheral upper tibial articular region; no precise footprint registered.', 'Encloses and supports the knee articulation.', ['stat-knee']),
  attachment('ankle-capsule', 'Tibial attachment of ankle capsule', A.CAPSULE, 'ankle-joint-capsule', distal, ['tibial-plafond'], [],
    'Capsular attachment around the distal tibial articular margins; precise footprint awaits review.', 'Encloses the ankle articulation.', ['stat-ankle']),
]

const otherAttachments = [
  attachment('interosseous-membrane', 'Interosseous membrane of leg', A.FASCIA, 'leg-interosseous-membrane', shaft, ['interosseous-border'], [],
    'Spans between the opposing interosseous borders of the tibia and fibula.', 'Connects the leg bones and provides muscular attachment areas.', ['openstax-leg', 'stat-ankle']),
  attachment('iliotibial-tract', 'Iliotibial tract', A.FASCIA, 'iliotibial-tract', proximal, ['gerdy-tubercle'], [],
    'Fascial insertion at the anterolateral proximal tibia.', 'Links lateral thigh fascia to the proximal tibia.', ['stat-tibia']),
]

const allAttachments = [...muscularAttachments, ...ligamentousAttachments, ...capsularAttachments, ...otherAttachments]
// Bidirectional links for the existing attachment and landmark interfaces.
const landmarks = landmarkRecords.map(item => ({
  ...item,
  attachmentIds: allAttachments.filter(a => a.landmarkIds.includes(item.id)).map(a => a.id),
}))

function surface(id, name, type, anatomicalLocation, description, isArticular, landmarkIds, referenceIds) {
  return createSurface({
    id, name, type, anatomicalLocation, description, isArticular, landmarkIds,
    attachmentIds: allAttachments.filter(a => a.surfaceIds.includes(id)).map(a => a.id),
    referenceIds, reviewStatus: PENDING,
  })
}

const surfaces = [
  surface('medial-shaft-surface', 'Medial surface', 'surface', 'Medial shaft', 'Internal-facing surface with an extensive subcutaneous portion and proximal soft-tissue attachments.', false, ['anterior-border', 'medial-border'], ['openstax-leg', 'ttu-thigh']),
  surface('lateral-shaft-surface', 'Lateral surface', 'surface', 'Lateral shaft', 'Surface facing the anterior leg compartment between the anterior and interosseous borders.', false, ['anterior-border', 'interosseous-border'], ['openstax-leg', 'ttu-muscles']),
  surface('posterior-shaft-surface', 'Posterior surface', 'surface', 'Posterior shaft', 'Surface containing the soleal ridge and posterior muscle attachment regions.', false, ['soleal-line', 'medial-border', 'interosseous-border'], ['openstax-leg', 'ttu-posterior']),
]
const borders = [
  surface('anterior-shaft-edge', 'Anterior border', 'border', 'Anterior shaft', 'Prominent superficial tibial crest.', false, ['anterior-border'], ['openstax-leg']),
  surface('medial-shaft-edge', 'Medial border', 'border', 'Medial shaft', 'Margin between the medial and posterior surfaces.', false, ['medial-border'], ['tma-tibia']),
  surface('interosseous-shaft-edge', 'Interosseous border', 'border', 'Lateral shaft', 'Margin for attachment of the membrane between the leg bones.', false, ['interosseous-border'], ['openstax-leg']),
]
const articularSurfaces = [
  surface('medial-plateau-surface', 'Medial tibial plateau', 'articular-surface', 'Superior medial condyle', 'Medial femorotibial contact surface.', true, ['medial-condyle'], ['openstax-leg']),
  surface('lateral-plateau-surface', 'Lateral tibial plateau', 'articular-surface', 'Superior lateral condyle', 'Lateral femorotibial contact surface.', true, ['lateral-condyle'], ['openstax-leg']),
  surface('proximal-fibular-facet', 'Proximal fibular articular facet', 'articular-surface', 'Proximal lateral tibia', 'Surface facing the fibular head.', true, ['fibular-articular-facet'], ['openstax-leg']),
  surface('distal-talar-surface', 'Inferior talar articular surface', 'articular-surface', 'Distal tibia', 'Weight-transmitting distal surface facing the talar dome.', true, ['tibial-plafond'], ['stat-ankle']),
  surface('malleolar-talar-facet', 'Medial malleolar articular facet', 'articular-surface', 'Lateral face of medial malleolus', 'Articular surface facing the medial talus.', true, ['medial-malleolus'], ['openstax-leg', 'stat-ankle']),
]

function joint(id, jointName, articulatingBoneIds, articularSurfaceIds, jointClassification, jointType, description, movements, supportingStructureIds, referenceIds) {
  return createArticulation({
    id, jointId: id, jointName, articulatingBoneIds, articularSurfaceIds,
    jointClassification, jointType, description, movements, supportingStructureIds,
    referenceIds, reviewStatus: PENDING,
  })
}

const articulations = [
  joint('tibiofemoral-joint', 'Tibiofemoral joint', ['femur', 'tibia'], ['medial-plateau-surface', 'lateral-plateau-surface'],
    'Synovial', 'Modified hinge', 'The femoral condyles meet the tibial plateau, with menisci contributing to congruence.', ['Flexion', 'Extension', 'Associated rotation'], ['anterior-cruciate-ligament', 'posterior-cruciate-ligament', 'medial-collateral-ligament'], ['stat-knee', 'openstax-leg']),
  joint('proximal-tibiofibular-joint', 'Proximal tibiofibular joint', ['tibia', 'fibula'], ['proximal-fibular-facet'],
    'Synovial', 'Plane', 'Small articulation between the lateral proximal tibia and fibular head.', ['Small gliding movements'], [], ['openstax-leg', 'tma-tibia']),
  joint('distal-tibiofibular-joint', 'Distal tibiofibular syndesmosis', ['tibia', 'fibula'], [],
    'Fibrous', 'Syndesmosis', 'Ligamentous connection at the fibular notch supporting the ankle mortise.', ['Limited coupled movement'], ['anterior-inferior-tibiofibular-ligament', 'posterior-inferior-tibiofibular-ligament'], ['stat-ankle']),
  joint('talocrural-joint', 'Talocrural (ankle) joint', ['tibia', 'fibula', 'talus'], ['distal-talar-surface', 'malleolar-talar-facet'],
    'Synovial', 'Hinge', 'The distal leg bones form a mortise around the superior talus.', ['Dorsiflexion', 'Plantarflexion'], ['deltoid-ligament'], ['stat-ankle']),
]

function condition(id, name, category, description, affectedRegions, affectedLandmarkIds, referenceIds, extra = {}) {
  return createClinicalCondition({ id, name, category, description, affectedRegions, affectedLandmarkIds,
    referenceIds, reviewStatus: PENDING, ...extra })
}

const conditions = [
  condition('tibial-plateau-fracture', 'Tibial plateau fracture', 'Trauma', 'A break involving the proximal load-bearing tibial region may disrupt the knee articular surface.', [proximal], ['medial-condyle', 'lateral-condyle'], ['aaos-plateau'], {
    commonPresentation: ['Knee-region pain and swelling after injury.'],
    complications: ['Articular incongruence', 'Associated soft-tissue injury'],
    physiotherapyRelevance: 'Consider the articular injury and clinician-defined loading restrictions.',
  }),
  condition('tibial-shaft-fracture', 'Tibial shaft fracture', 'Trauma', 'Fracture of the tibial diaphysis; the fibula and surrounding soft tissue can also be injured.', [shaft], ['anterior-border'], ['aaos-shaft'], {
    commonPresentation: ['Pain and difficulty bearing weight after trauma.'],
    complications: ['Compartment syndrome', 'Delayed union or nonunion'],
    physiotherapyRelevance: 'Fixation and healing status determine rehabilitation constraints.',
  }),
  condition('pilon-fracture', 'Pilon (plafond) fracture', 'Trauma', 'Fracture involving the distal tibial weight-bearing articular surface.', [distal], ['tibial-plafond'], ['aaos-pilon'], {
    complications: ['Ankle joint surface injury', 'Post-traumatic arthritis'],
  }),
  condition('osgood-schlatter', 'Osgood-Schlatter disease', 'Developmental / traction-related',
    'Activity-associated irritation of the developing tibial tubercle at the attachment of the patellar ligament.', [proximal], ['tibial-tuberosity'], ['aaos-osd'], {
    commonPresentation: ['Localized pain and tenderness at the tibial tubercle in growing adolescents.'],
    physiotherapyRelevance: 'Relate symptoms to the extensor mechanism and growth, not to an assumed diagnosis.',
  }),
  condition('medial-tibial-stress-syndrome', 'Medial tibial stress syndrome', 'Load-related',
    'Exercise-related pain along the medial tibial region associated with repetitive loading.', [shaft], ['medial-border'], ['aaos-mtss'], {
    commonPresentation: ['Medial shin discomfort associated with activity.'],
    physiotherapyRelevance: 'Clinical evaluation should distinguish load-related symptoms from a focal bone stress injury.',
  }),
]

function mcq(n, question, options, correctAnswer, explanation, targetLandmarkIds, referenceIds, difficulty = 'basic') {
  return createAssessmentQuestion({
    id: 'tibia-mcq-' + String(n).padStart(2, '0'), question, options,
    correctAnswer, explanation, targetLandmarkIds, referenceIds, difficulty,
    reviewStatus: PENDING,
  })
}

const assessmentQuestions = [
  mcq(1, 'Which bone is the principal weight-transmitting bone of the leg?', ['Fibula', 'Tibia', 'Patella', 'Talus'], 'Tibia', 'The tibia provides the major bony pathway from the knee to the ankle.', [], ['openstax-leg']),
  mcq(2, 'Which tibial landmark receives the patellar ligament?', ['Soleal line', 'Medial malleolus', 'Tibial tuberosity', 'Fibular notch'], 'Tibial tuberosity', 'The patellar ligament joins the patella to the anterior tibial tuberosity.', ['tibial-tuberosity'], ['openstax-leg', 'aaos-osd']),
  mcq(3, 'The soleal line is located on which aspect of the tibia?', ['Anterior shaft', 'Posterior shaft', 'Inferior articular surface', 'Medial malleolar tip'], 'Posterior shaft', 'The soleal line crosses the upper posterior shaft obliquely.', ['soleal-line'], ['openstax-leg']),
  mcq(4, 'Which landmark forms the medial ankle prominence?', ['Lateral tibial condyle', 'Intercondylar eminence', 'Gerdy tubercle', 'Medial malleolus'], 'Medial malleolus', 'This distal projection forms the medial side of the ankle mortise.', ['medial-malleolus'], ['openstax-leg', 'stat-ankle']),
  mcq(5, 'Where does the anterior cruciate ligament attach on the tibia?', ['Anterior intercondylar area', 'Fibular notch', 'Medial malleolus', 'Posterior intercondylar area'], 'Anterior intercondylar area', 'The ACL has its tibial footprint in the anterior intercondylar region.', ['anterior-intercondylar-area'], ['stat-knee']),
  mcq(6, 'Which distal tibial feature accommodates the fibula?', ['Tibial tuberosity', 'Soleal line', 'Fibular notch', 'Nutrient foramen'], 'Fibular notch', 'The lateral distal notch receives the distal fibula at the syndesmosis.', ['fibular-notch'], ['openstax-leg', 'stat-ankle']),
  mcq(7, 'Which muscle arises partly from the upper lateral surface of the tibia?', ['Flexor hallucis longus', 'Tibialis anterior', 'Gastrocnemius', 'Biceps femoris'], 'Tibialis anterior', 'Part of the tibialis anterior origin lies on the lateral tibial condyle and proximal lateral shaft.', ['lateral-condyle'], ['ttu-muscles']),
  mcq(8, 'Which bone contacts the inferior tibial plafond?', ['Calcaneus', 'Navicular', 'Patella', 'Talus'], 'Talus', 'The talar dome articulates with the distal tibial surface at the ankle.', ['tibial-plafond'], ['stat-ankle']),
  mcq(9, 'Osgood-Schlatter disease primarily involves which structure?', ['Tibial tuberosity', 'Medial malleolus', 'Posterior intercondylar region', 'Fibular notch'], 'Tibial tuberosity', 'It involves traction at the developing tibial tubercle.', ['tibial-tuberosity'], ['aaos-osd'], 'intermediate'),
  mcq(10, 'Which muscle inserts on the posterior proximal tibia above the soleal line?', ['Soleus', 'Tibialis posterior', 'Popliteus', 'Tibialis anterior'], 'Popliteus', 'The popliteus inserts on the posterior upper tibia superior to the soleal line.', [], ['ttu-posterior'], 'intermediate'),
  mcq(11, 'The interosseous membrane attaches to which edge of the tibia?', ['Anterior border', 'Interosseous border', 'Medial malleolus', 'Tibial plateau'], 'Interosseous border', 'The lateral interosseous edge faces the fibula and anchors the membrane.', ['interosseous-border'], ['openstax-leg']),
  mcq(12, 'A pilon fracture involves which articular region?', ['Medial tibial condyle', 'Tibial tuberosity', 'Proximal fibular facet', 'Distal tibial plafond'], 'Distal tibial plafond', 'The term describes a fracture involving the distal tibial surface of the ankle joint.', ['tibial-plafond'], ['aaos-pilon'], 'intermediate'),
]

function geometryInstance(side, meshId) {
  return createGeometryInstance({
    structureId: 'tibia-' + side, side, meshIds: [meshId],
    modelUrl: 'models/anatomy/osteology/skeleton.glb',
    source: 'MSK Map', licence: 'CC BY-SA 4.0',
    attribution: 'Existing project geometry: MSK Map; adapted from Z-Anatomy and BodyParts3D / DBCLS.',
    coordinateSpace: 'mesh-local',
    units: null,
    geometryReviewStatus: PENDING,
    notes: 'Mesh ID checked against skeletalMapping.js. Model scale, orientation and morphology require review. No landmark or attachment positions recorded.',
  })
}
function relation(id, targetStructureId, targetStructureName, landmarkIds, referenceIds) {
  return createRelationship({
    id, type: RELATIONSHIP_TYPES.ARTICULATES_WITH, sourceStructureId: 'tibia', targetStructureId,
    targetStructureName, targetSystem: 'osteology', landmarkIds, referenceIds, reviewStatus: PENDING,
  })
}

const tibia = createBoneRecord({
  identity: {
    id: 'tibia', name: 'Tibia', latinName: 'Tibia', synonyms: ['Shinbone'],
    boneType: BONE_TYPES.LONG, division: SKELETAL_DIVISIONS.APPENDICULAR,
    region: 'Lower limb', laterality: LATERALITY.BILATERAL, paired: true,
    instanceIds: ['tibia-right', 'tibia-left'],
  },
  summary: 'The tibia is the larger, medial long bone of the leg. Its upper end contributes to the knee, and its lower end helps form the ankle mortise.',
  generalAnatomy: {
    overview: 'An expanded upper end, triangular shaft and expanded lower end connect the knee to the ankle.',
    location: 'Leg, medial to the fibula and between the femur and talus.',
    classification: 'Long bone of the appendicular skeleton.',
    parts: ['Proximal epiphysis and metaphysis', 'Diaphysis', 'Distal metaphysis and epiphysis'],
    functions: ['Transmits load along the leg', 'Forms articular surfaces', 'Provides attachment areas for muscles and connective tissue'],
    anatomicalImportance: 'A key osseous link between the knee and ankle during standing and locomotion.',
    referenceIds: ['openstax-leg', 'tma-tibia'],
  },
  sideDetermination: {
    overview: 'Orient an isolated tibia by identifying its expanded plateau, anterior crest and ankle projection.',
    identificationSteps: [
      'Place the broad, paired condylar end superiorly.',
      'Face the tuberosity and sharp shin crest anteriorly.',
      'Identify the medial malleolus pointing toward the body midline.',
      'Confirm that the proximal fibular facet and distal fibular notch face laterally.',
    ],
    distinguishingFeatures: ['Medial malleolus is medial', 'Soleal line is posterior', 'Fibular notch is lateral'],
    referenceIds: ['openstax-leg', 'tma-tibia'],
  },
  orientation: {
    anatomicalPosition: 'Upright leg, with the anterior crest facing forward.',
    superior: 'Medial and lateral condyles', inferior: 'Distal ankle articular end',
    anterior: 'Tuberosity and crest', posterior: 'Soleal line',
    medial: 'Medial malleolus and subcutaneous medial surface', lateral: 'Fibular notch and interosseous border',
    orientationNotes: 'Anatomical terms refer to the body, not the screen or current camera direction.',
    referenceIds: ['openstax-leg', 'tma-tibia'],
  },
  landmarks,
  surfacesAndBorders: { surfaces, borders, articularSurfaces, additionalFeatures: ['Shaft cross-section is broadly triangular; geometry varies along its length.'] },
  muscularAttachments, ligamentousAttachments, capsularAttachments, otherAttachments, articulations,
  bloodSupply: {
    overview: 'Blood reaches the shaft through nutrient and periosteal vessels, with additional supply around the ends.',
    arteries: ['Nutrient branch of posterior tibial artery', 'Periosteal contributions from anterior tibial artery', 'Metaphyseal and epiphyseal branches'],
    nutrientForamina: ['Posterior shaft, usually distal to the soleal line; individual position varies.'],
    clinicalSignificance: 'Vascular integrity is relevant to bone healing.',
    referenceIds: ['stat-tibia', 'stat-leg'],
  },
  neurovascularRelationships: {
    overview: 'Major vessels and nerves lie in the soft tissues around the tibia, rather than running superficially along the shin crest.',
    nerves: ['Tibial nerve in posterior compartment', 'Deep fibular nerve in anterior compartment'],
    vessels: ['Anterior tibial vessels in anterior compartment', 'Posterior tibial vessels behind the tibial shaft'],
    adjacentStructures: ['Interosseous membrane', 'Anterior and deep posterior leg compartments'],
    clinicalSignificance: 'Injury and swelling around the leg may affect neighboring neurovascular structures.',
    referenceIds: ['stat-tibia', 'stat-leg', 'aaos-shaft'],
  },
  internalArchitecture: {
    overview: 'Long-bone arrangement with compact cortex around a central marrow space and trabecular-rich ends.',
    corticalBone: 'Dense peripheral shell, especially prominent along the diaphysis.',
    trabecularBone: 'Cancellous framework concentrated at the expanded ends.',
    medullaryCavity: 'Longitudinal marrow space within the shaft.',
    periosteum: 'Outer connective tissue covering outside articular surfaces.',
    endosteum: 'Tissue lining internal bone surfaces.',
    regionalArchitecture: [
      { name: 'Proximal end', description: 'Subchondral support and trabecular network beneath the plateau.' },
      { name: 'Shaft', description: 'Predominantly cortical tube surrounding the medullary cavity.' },
      { name: 'Distal end', description: 'Expanded metaphyseal and epiphyseal structure around the ankle surface.' },
    ],
    sectionAssets: [],
    referenceIds: ['openstax-bone'],
  },
  ossification: {
    overview: 'Ossification follows the endochondral pathway of long bones.',
    ossificationType: 'Endochondral',
    primaryCentres: ['Diaphyseal centre during prenatal development.'],
    secondaryCentres: ['Proximal epiphyseal centre', 'Distal epiphyseal centre'],
    developmentalNotes: 'The proximal and distal physes close during skeletal maturation. Timing varies; no individual age prediction is made here.',
    clinicalSignificance: 'The developing tubercle and growth plates are relevant to pediatric injury patterns.',
    referenceIds: ['stat-tibia', 'stat-leg', 'aaos-osd'],
  },
  morphometry: {
    overview: 'Useful descriptors include tibial length, mechanical alignment, posterior plateau slope and tibial torsion.',
    measurements: [
      { name: 'Tibial length', method: 'Define proximal and distal landmarks using a validated measurement method.' },
      { name: 'Tibial torsion', method: 'Compare proximal and distal orientation in a defined transverse-plane convention.' },
    ],
    populationNotes: 'Individual geometry and developmental stage affect measurements.',
    limitations: 'No numerical patient reference ranges, calibrated distances or angles are provided; prototype mesh scale is unverified.',
    referenceIds: ['torsion-review'],
  },
  variations: {
    overview: 'Tibial rotational alignment changes with growth and varies among individuals.',
    anatomicalVariants: ['Variation in tibial torsion and associated orientation of the ankle relative to the knee.'],
    populationConsiderations: 'Do not infer a disorder or a population-specific normal threshold from the reference model.',
    referenceIds: ['torsion-review'],
  },
  biomechanics: {
    overview: 'The tibia acts as a major load-bearing link within the lower extremity.',
    mechanicalFunctions: ['Axial load transfer between knee and ankle', 'Bending resistance through the shaft cortex', 'Transmission of muscle and ligament forces', 'Resistance to torsional loading'],
    axes: ['Longitudinal shaft axis', 'Knee-to-ankle mechanical alignment (conceptual)'],
    loadTransmission: 'Load passes between the femorotibial contact surfaces and the ankle mortise, with the fibula and surrounding tissues contributing to the system.',
    movementRelationships: ['Knee flexion and extension', 'Coupled tibiofemoral rotation', 'Ankle dorsiflexion and plantarflexion'],
    functionalSignificance: 'Alignment, cross-sectional geometry and joint contact areas affect the direction and distribution of loads.',
    limitations: 'Conceptual educational information, not a mechanical simulation or a quantitative measurement of the mesh.',
    referenceIds: ['openstax-leg', 'openstax-bone', 'stat-knee', 'stat-ankle', 'torsion-review'],
  },
  clinicalAnatomy: {
    overview: 'Tibial anatomy helps students localize injuries to the plateau, shaft, tubercle and distal ankle region.',
    conditions,
    fracturePatterns: [
      { name: 'Proximal articular fracture', description: 'Involves the plateau region.', affectedLandmarkIds: ['medial-condyle', 'lateral-condyle'], referenceIds: ['aaos-plateau'] },
      { name: 'Diaphyseal fracture', description: 'Involves the shaft; pattern may be transverse, oblique, spiral or comminuted.', affectedRegions: [shaft], referenceIds: ['aaos-shaft'] },
      { name: 'Distal articular fracture', description: 'Involves the plafond at the ankle.', affectedLandmarkIds: ['tibial-plafond'], referenceIds: ['aaos-pilon'] },
    ],
    clinicalPrecautions: ['This draft is for anatomy education, not diagnosis, treatment selection or rehabilitation prescribing.'],
  },
  radiologicalAnatomy: {
    overview: 'Projectional images describe bone outline and alignment; cross-sectional modalities show additional structural detail.',
    identificationPoints: ['Medial and lateral plateau', 'Intercondylar region', 'Anterior tubercle and shaft cortex', 'Medial malleolus', 'Distal plafond and fibular notch'],
    commonImagingViews: ['AP and lateral tibia/fibula radiographs', 'AP and lateral knee views', 'Ankle AP, lateral and mortise views'],
    imagingRecords: [],
    referenceIds: ['aaos-shaft', 'aaos-plateau', 'aaos-pilon', 'stat-ankle'],
  },
  physiotherapy: {
    overview: 'The tibia connects anatomy teaching on the knee, ankle, gait and lower-limb alignment.',
    palpation: ['Tibial tuberosity', 'Anterior crest', 'Medial shaft surface', 'Medial malleolus'],
    assessmentRelevance: ['Identify surface landmarks', 'Relate knee and ankle range of motion to the two articulations', 'Describe alignment and loading relationships'],
    movementRelevance: ['Standing', 'Walking', 'Stair ascent and descent', 'Squatting'],
    rehabilitationConsiderations: ['Relate anatomy to the documented injury and the individual clinical plan.'],
    precautions: ['No exercise dosage, weight-bearing prescription or diagnostic threshold is provided.'],
    referenceIds: ['openstax-leg', 'stat-knee', 'stat-ankle', 'aaos-shaft'],
  },
  learning: {
    objectives: ['Determine the side of an isolated tibia.', 'Identify the principal proximal, shaft and distal landmarks.', 'Distinguish knee, ankle and tibiofibular relationships.', 'Connect major attachment sites to movement and clinical anatomy.'],
    keyPoints: ['Tibia lies medial to fibula.', 'Tuberosity faces anteriorly.', 'Soleal line is on the posterior shaft.', 'The medial malleolus lies distally.', 'The plafond meets the talus.'],
    identificationTasks: ['medial-condyle', 'lateral-condyle', 'intercondylar-eminence', 'tibial-tuberosity', 'gerdy-tubercle', 'anterior-border', 'interosseous-border', 'soleal-line', 'medial-malleolus', 'fibular-notch', 'tibial-plafond'],
    vivaQuestions: [
      'How do you orient and side a tibia?',
      'What are the main shaft surfaces and borders?',
      'What attaches to the tibial tuberosity?',
      'Compare the proximal and distal tibiofibular joints.',
      'Where are the tibial attachments of the cruciate ligaments?',
      'How does the tibia participate in the ankle mortise?',
      'Why does the location of a plateau fracture matter to knee anatomy?',
      'What is the relationship between the soleal line and popliteus?',
    ],
    flashcards: [
      { question: 'Main medial bone of the leg?', answer: 'Tibia.' },
      { question: 'Patellar ligament attachment on tibia?', answer: 'Tibial tuberosity.' },
      { question: 'Which tibial surface bears the soleal line?', answer: 'Posterior surface.' },
      { question: 'Iliotibial tract attachment?', answer: "Gerdy's tubercle." },
      { question: 'Which bone articulates with the plafond?', answer: 'Talus.' },
      { question: 'What forms the medial ankle prominence?', answer: 'Medial malleolus.' },
      { question: 'Which tibial region anchors the ACL?', answer: 'Anterior intercondylar area.' },
      { question: 'Which margin anchors the interosseous membrane?', answer: 'Interosseous border.' },
      { question: 'Name the three pes anserinus muscles.', answer: 'Sartorius, gracilis and semitendinosus.' },
      { question: 'Popliteus insertion relative to soleal line?', answer: 'Posterior proximal tibia above the soleal line.' },
    ],
    assessmentQuestions,
  },
  relationships: [
    relation('tibia-femur-relationship', 'femur', 'Femur', ['medial-condyle', 'lateral-condyle'], ['openstax-leg']),
    relation('tibia-fibula-relationship', 'fibula', 'Fibula', ['fibular-articular-facet', 'fibular-notch'], ['openstax-leg', 'stat-ankle']),
    relation('tibia-talus-relationship', 'talus', 'Talus', ['medial-malleolus', 'tibial-plafond'], ['stat-ankle']),
  ],
  geometry: {
    instances: {
      'tibia-right': geometryInstance('right', 'tibia_r'),
      'tibia-left': geometryInstance('left', 'tibia_l'),
    },
    sourceLibraries: [{ name: 'MSK Map', role: 'Existing project prototype geometry', licence: 'CC BY-SA 4.0' }],
    scaleVerified: false, orientationVerified: false, morphologyReviewed: false,
    registrationStatus: PENDING,
  },
  references,
  metadata: {
    contentVersion: '0.1.0', language: 'en', reviewStatus: PENDING,
    author: 'NOTAGOODPHYSIO (AI-assisted draft)',
    intendedUse: 'anatomical-education',
    limitations: [
      'References consulted for this initial draft. No independent academic reviewer has approved it.',
      'Non-exhaustive first-release attachment and landmark catalogues; no precise footprints, points or cross-sectional assets.',
      'Mesh IDs match the existing mapping; morphology, scale and orientation are not verified.',
      'Radiological descriptions only; actual imaging assets and DICOM data are not yet integrated for the tibia.',
      'Cross-system muscle, ligament and joint IDs are provisional until those registries are integrated.',
    ],
    changeLog: [{ version: '0.1.0', description: 'First shared, referenced tibial academic record for both anatomical instances.' }],
  },
})

export default tibia
