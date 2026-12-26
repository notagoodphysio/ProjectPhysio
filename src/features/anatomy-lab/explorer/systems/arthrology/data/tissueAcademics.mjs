import {REGION_REFS} from './references.mjs'
export const baseName=r=>r.nodeName.replace(/_[lr]$/,'')
const table=Object.create(null)
// Each line is a source label, anatomical attachment/relationship, and teaching function.
// These describe named anatomy; they do not certify mesh attachment footprints.
function add(region,lines,refs=REGION_REFS[region]){
 for(const line of lines.trim().split('\n')){
  const [id,attachments,role]=line.split('|'); if(!id||!attachments||!role)throw Error('Invalid anatomy entry '+line)
  table[id]={region,attachments,role,refs,specific:true}
 }
}
add('head',`
lateral_temporomandibular_ligament|Articular tubercle/root of zygomatic process to posterolateral mandibular neck|Reinforces lateral capsule and checks excessive mandibular posterior displacement.
sphenomandibular_ligament|Spine of sphenoid to lingula of mandible|Accessory passive restraint of mandibular movement.
stylomandibular_ligament|Styloid process to posterior mandibular angle|Accessory restraint, particularly against excessive protrusion.
stylohyoid_ligament|Styloid process to lesser horn of hyoid|Suspensory connection of the hyoid apparatus; not a TMJ ligament.
`)
add('spine',`
anterior_longitudinal_ligament|Anterior vertebral bodies and discs along the spine|Resists excessive extension.
posterior_longitudinal_ligament|Posterior vertebral bodies and discs, inside vertebral canal|Helps restrain flexion and posterior disc displacement; narrower in lumbar spine.
ligamenta_flava|Adjacent vertebral laminae|Elastic posterior wall of vertebral canal; resists flexion and assists recoil.
interspinous_ligaments|Between adjacent spinous processes|Restrict excessive segmental flexion.
supraspinous_ligament|Tips of spinous processes, principally C7 to sacrum|Posterior tension restraint in flexion; continuous superiorly with nuchal ligament.
nuchal_ligament|Occiput and cervical spinous processes|Supports head and limits cervical flexion.
intertransverse_ligaments|Adjacent transverse processes|Restrain contralateral lateral flexion and support segmental stability.
intercornual_ligament|Sacral and coccygeal cornua|Reinforces sacrococcygeal region.
`)
add('thorax',`
costotransverse_ligament|Rib neck and adjacent vertebral transverse process|Supports costotransverse articulation during breathing.
radiate_ligament_of_head_of_rib|Rib head to adjacent vertebral bodies and intervening disc where present|Strengthens anterior rib-head joint capsule.
intra_articular_ligament_of_head_of_rib|Rib-head crest to intervertebral disc in typical two-facet joints|Divides rib-head joint cavity and contributes to stability.
external_intercostal_membrane|Anterior continuation of external intercostal muscle between costal cartilages|Supports intercostal space; membrane, not a discrete articular ligament.
internal_intercostal_membrane|Posterior continuation of internal intercostal muscle between ribs|Supports posterior intercostal space.
cricopharyngeal_ligament|Cricoid/pharyngeal connective tissue region|Source label represents laryngopharyngeal connective tissue; exact attachments require further terminology review.
median_cricothyroid_ligament|Anterior cricoid arch and thyroid cartilage|Reinforces cricothyroid membrane anteriorly.
median_thyrohyoid_ligament|Hyoid body and superior thyroid cartilage margin|Central thickening of thyrohyoid membrane.
lateral_thyrohyoid_ligament|Greater horn of hyoid and superior horn of thyroid cartilage|Lateral thickening of thyrohyoid membrane.
`)
add('shoulder',`
acromioclavicular_ligament|Lateral clavicle to acromion across AC capsule|Resists horizontal displacement at the AC joint.
anterior_sternoclavicular_ligament|Anterior medial clavicle to anterior manubrium|Reinforces anterior SC capsule.
posterior_sternoclavicular_ligament|Posterior medial clavicle to posterior manubrium|Reinforces posterior SC capsule.
interclavicular_ligament|Superior medial clavicles across jugular notch of manubrium|Limits excessive clavicular depression.
costoclavicular_ligament|First rib/first costal cartilage to inferior medial clavicle|Strongly restrains elevation and excessive SC motion.
conoid_ligament|Coracoid base to conoid tubercle of clavicle|Medial component of coracoclavicular complex; restrains separation and rotation.
trapezoid_ligament|Superior coracoid to trapezoid line of clavicle|Lateral coracoclavicular component; stabilizes AC relationship.
coracoacromial_ligament|Coracoid process to acromion|Forms coracoacromial arch over humeral head; not an AC joint capsule ligament.
coracohumeral_ligament|Coracoid base to tubercular region of humerus, blends with capsule|Supports rotator interval and helps limit inferior translation/external rotation.
superior_glenohumeral_ligament|Superior glenoid/labral region to superior lesser-tubercle region of humerus|Contributes to stability in adduction and rotator interval.
middle_glenohumeral_ligament|Anterior glenoid/labrum to anterior proximal humerus|Anterior capsular reinforcement; anatomy is variable.
inferior_glenohumeral_ligament|Inferior glenoid/labrum to inferior humeral neck capsule|Anterior/posterior bands and axillary pouch provide position-dependent stability.
superior_transverse_scapular_ligament|Margins of suprascapular notch|Bridges notch; suprascapular nerve typically courses beneath.
inferior_transverse_scapular_ligament|Spinoglenoid notch region|May form roof of distal suprascapular nerve passage.
transverse_humeral_ligament|Greater/lesser tubercles across intertubercular groove|Part of soft tissue roof near long head of biceps; anatomy and pulley contribution vary.
`)
add('elbow',`
annular_ligament_of_radius|Anterior and posterior edges of radial notch of ulna, encircling radial head|Retains radial head while permitting forearm rotation.
radial_collateral_ligament|Lateral epicondyle to annular ligament/lateral ligament complex|Reinforces lateral elbow against varus stress.
ulnar_collateral_ligament|Medial epicondyle to medial coronoid and olecranon regions|Resists valgus stress, especially anterior bundle.
quadrate_ligament|Inferior radial notch of ulna to radial neck|Supports proximal radioulnar joint rotation limits.
quadrangular_membrane|Source-labelled adjacent connective tissue membrane; precise regional homology not established|Do not equate with quadrate ligament without anatomy review.
interosseous_membrane_of_forearm|Interosseous borders of radius and ulna|Transfers forearm loads and contributes to longitudinal stability.
`)
add('wrist',`
dorsal_radio_ulnar_ligament|Dorsal distal radius/sigmoid notch to ulnar foveal/styloid region via TFCC|Contributes to distal radioulnar joint stability during rotation.
palmar_radio_ulnar_ligament|Volar distal radius/sigmoid notch to ulnar foveal/styloid region via TFCC|Contributes to distal radioulnar joint stability during rotation.
dorsal_radiocarpal_ligament|Dorsal distal radius to dorsal carpal row, particularly triquetrum|Supports dorsal wrist and constrains carpal translation.
radial_collateral_ligament_of_wrist_joint|Radial styloid region to radial carpal region|Supports radial wrist; can be confluent rather than discrete.
ulnar_collateral_ligament_of_wrist_joint|Ulnar styloid region to ulnar carpal region|Supports ulnar wrist; distinguish from elbow collateral ligament.
dorsal_ulnocarpal_ligament|Dorsal ulnar-sided capsule/TFCC region to carpus|Supports ulnar side; exact component identity requires source review.
radioscaphocapitate_ligament|Volar distal radius across scaphoid toward capitate|Extrinsic wrist ligament contributing to carpal stability.
radiocapitate_ligament|Volar radial–capitate region as named by source|Distinguish from overlapping radioscaphocapitate fibers before treating as independent.
ulnocapitate_ligament|Ulnar foveal/TFCC region toward capitate|Volar ulnocarpal stabilization.
ulnolunate_ligament|Volar TFCC/ulnar region to lunate|Volar ulnocarpal stability.
ulnotriquetral_ligament|Volar TFCC/ulnar region to triquetrum|Volar ulnocarpal stability.
scapholunate_interosseous_ligament|Adjacent scaphoid and lunate surfaces|Links scaphoid/lunate; important intrinsic wrist stabilizer.
lunotriquetral_interosseous_ligament|Adjacent lunate and triquetrum surfaces|Maintains coordinated proximal carpal row motion.
dorsal_scaphotriquetral_ligament|Dorsal scaphoid/triquetrum region|Part of dorsal intercarpal restraint; nomenclature may overlap broader bundles.
palmar_scaphotriquetral_ligament|Volar scaphoid to triquetrum across midcarpal region|Volar carpal restraint.
palmar_lunotriquetral_ligament|Volar lunate to triquetrum|Volar contribution to lunotriquetral stability.
pisohamate_ligament|Pisiform to hook of hamate|Distal continuation of FCU-related support; adjacent to ulnar neurovascular structures.
pisometacarpal_ligament|Pisiform to base of fifth metacarpal|Transmits FCU-related force to fifth ray.
pisotriquetral_ligament|Pisiform to triquetrum|Stabilizes pisotriquetral articulation.
capitohamate_interosseous_ligament|Capitate to hamate|Restrains separation of distal carpal row.
palmar_capitohamate_ligament|Palmar capitate to hamate|Supports distal carpal row on volar side.
palmar_trapezoideocapitate_ligament|Palmar trapezoid to capitate|Volar distal-row stability.
trapeziotrapezoidal_interosseous_ligament|Trapezium to trapezoid|Links adjacent radial distal-row bones.
trapezoideocapitate_interosseous_ligament|Trapezoid to capitate|Preserves distal-row integrity.
scaphotrapeziotrapezoidal_ligament|Scaphoid to trapezium/trapezoid region|Supports radial midcarpal/STT articulation.
radiate_carpal_ligament|Volar capitate-centered radiating carpal connections|Grouped stabilizing fibers; not a single validated attachment footprint.
triquetrocapitate_ligament|Triquetrum to capitate|Links proximal and distal rows.
triquetrohamate_ligament|Triquetrum to hamate|Ulnar midcarpal restraint.
dorsal_intercarpal_ligaments|Dorsal surfaces of adjacent carpal bones|Group stabilizing carpal row motion.
dorsal_carpometacarpal_ligaments|Dorsal distal carpal bones to metacarpal bases|Reinforce CMC joints; individual ray footprints are not separable in this grouped model.
palmar_carpometacarpal_ligaments|Palmar distal carpal bones to metacarpal bases|Support CMC stability.
dorsal_metacarpal_ligaments|Dorsal adjacent metacarpal bases|Maintain metacarpal alignment.
palmar_metacarpal_ligaments|Palmar adjacent metacarpal bases|Maintain metacarpal alignment.
interosseous_metacarpal_ligaments|Between adjacent metacarpal bases|Maintain intermetacarpal stability.
deep_transverse_metacarpal_ligament|Adjacent volar plates of metacarpophalangeal joints 2–5|Limits excessive separation of metacarpal heads.
collateral_metacarpophalangeal_ligaments|Metacarpal heads to adjacent proximal phalangeal bases/capsular plates|Resist side-to-side MCP stress; grouped mesh.
collateral_interphalangeal_ligaments_of_hand|Sides of adjacent phalanges across IP joints|Resist valgus/varus deviation; individual digits not independently segmented.
palmar_interphalangeal_ligaments|Palmar capsule/volar plates at IP joints|Restrict hyperextension; exact components grouped.
`,['wrist','wristlig','wristus','synovial'])
add('hip',`
anterior_sacro_iliac_ligament|Anterior sacral and iliac margins of SI articulation|Reinforces ventral SI capsule.
posterior_sacro_iliac_ligament|Posterior ilium to sacral crests/tubercles|Resists excessive SI rotation and displacement.
interosseous_sacro_iliac_ligament|Sacral and iliac tuberosities behind auricular surface|Strong posterior syndesmotic attachment transferring load.
iliolumbar_ligament|L5 transverse process (variable L4 component) to iliac crest|Stabilizes lumbosacral–pelvic junction.
sacrospinous_ligament|Lateral sacrum/coccyx to ischial spine|Contributes to SI stability and defines sciatic foramina.
sacrotuberous_ligament|Posterior ilium/sacrum/coccyx to ischial tuberosity|Resists sacral nutation and defines sciatic foramina.
superior_pubic_ligament|Superior pubic bodies across symphysis|Supports superior anterior pelvic ring.
inferior_pubic_ligament|Inferior pubic rami across pubic arch|Reinforces inferior symphyseal margin.
obturator_membrane|Margins of obturator foramen except canal|Closes most foramen; not a synovial joint ligament.
descending_part_of_iliofemoral_ligament|AIIS/acetabular rim toward inferior intertrochanteric line|Part of Y-shaped ligament resisting hip extension.
transverse_part_of_iliofemoral_ligament|AIIS/acetabular rim toward superior intertrochanteric line|Part of strong anterior capsular restraint.
pubofemoral_ligament|Pubic acetabular/obturator crest region to inferior capsule and femoral attachment|Helps restrict excessive abduction and extension.
ischiofemoral_ligament|Posterior acetabular rim to femoral neck/capsular region|Spiral posterior restraint limiting extension and internal rotation.
ligament_of_head_of_femur|Acetabular notch/transverse ligament to fovea capitis|Intracapsular, extrasynovial ligament carrying a small vessel branch; contributes to stability.
transverse_acetabular_ligament|Bridges acetabular notch, continuous with labrum|Completes inferior rim over notch.
`)
add('knee',`
anterior_cruciate_ligament|Anterior intercondylar tibia to posteromedial surface of lateral femoral condyle|Primary restraint to anterior tibial translation; contributes to rotational stability.
posterior_cruciate_ligament|Posterior intercondylar tibia to lateral surface of medial femoral condyle|Primary restraint to posterior tibial translation.
superficial_part_of_tibial_collateral_ligament|Medial femoral epicondylar region to medial proximal tibia|Principal medial valgus restraint.
deep_part_of_tibial_collateral_ligament|Medial femur to medial meniscus and medial tibia|Deep capsular meniscofemoral/meniscotibial restraint.
fibular_collateral_ligament|Lateral femoral epicondylar region to fibular head|Varus restraint; distinct from lateral meniscus.
arcuate_popliteal_ligament|Fibular head region arching over popliteus toward posterior capsule|Variable posterolateral capsular reinforcement.
oblique_popliteal_ligament|Expansion of semimembranosus tendon across posterior capsule|Posterior capsular reinforcement against hyperextension.
popliteofibular_ligament|Popliteus musculotendinous region to fibular styloid/head|Posterolateral restraint to rotation and varus.
transverse_ligament_of_knee|Anterior horns of medial and lateral menisci|Links anterior meniscal margins; variable.
anterior_meniscotibial_ligament_lateral_meniscus|Anterior peripheral lateral meniscus to adjacent tibial plateau|Meniscotibial anchoring; do not equate with a separately validated root.
anterior_meniscotibial_ligament_medial_meniscus|Anterior peripheral medial meniscus to adjacent tibial plateau|Meniscotibial anchoring.
posterior_meniscotibial_ligament_lateral_meniscus|Posterior peripheral lateral meniscus to adjacent tibial plateau|Anchors meniscal margin; distinct from posterior root terminology.
posterior_meniscotibial_ligament_medial_meniscus|Posterior peripheral medial meniscus to adjacent tibial plateau|Anchors medial meniscal margin.
meniscopatellar_ligament|Meniscal/anterior capsular margins toward patellar region|Part of anterior meniscocapsular attachments; exact source bundle needs review.
anterior_ligament_of_fibular_head|Anterior proximal tibial condyle to fibular head|Reinforces proximal tibiofibular joint.
posterior_ligament_of_fibular_head|Posterior proximal tibia to fibular head|Reinforces proximal tibiofibular joint.
interosseous_membrane_of_leg|Interosseous borders of tibia and fibula|Maintains relationship and transfers load between leg bones.
`)
add('ankle',`
anterior_tibiofibular_ligament|Anterolateral distal tibia to distal fibula|Anterior syndesmotic restraint.
posterior_tibiofibular_ligament|Posterior distal tibia to distal fibula|Posterior syndesmotic restraint.
transverse_tibiofibular_ligament|Deep posterior distal tibia to posterior fibula|Deep posterior syndesmotic support at mortise.
anterior_talofibular_ligament|Anterior lateral malleolus to lateral talar neck|Resists anterior talar displacement and inversion, especially plantarflexed.
calcaneofibular_ligament|Lateral malleolus to lateral calcaneus|Resists inversion, spanning ankle and subtalar regions.
posterior_talofibular_ligament|Malleolar fossa of fibula to posterolateral talus|Strong posterior lateral restraint.
posterior_tibiotalar_ligament|Posterior medial malleolus to medial/posterior talus|Posterior/deltoid component resisting valgus and rotation.
tibiocalcaneal_ligament|Medial malleolus to sustentaculum tali|Superficial deltoid component restraining eversion.
tibionavicular_ligament|Medial malleolus to navicular region|Anterior superficial deltoid component.
talocalcaneal_interosseous_ligament|Opposing talar and calcaneal sulci in tarsal canal|Major interosseous subtalar restraint.
anterior_talocalcaneal_ligament|Anterior talocalcaneal region|Supports anterior peritalar complex; precise bundle identity may overlap cervical ligament nomenclature.
lateral_talocalcaneal_ligament|Lateral talus to lateral calcaneus|Supports lateral subtalar stability.
medial_talocalcaneal_ligament|Medial talus to medial calcaneal/sustentacular region|Supports medial subtalar stability.
posterior_talocalcaneal_ligament|Posterior talus to posterior calcaneus|Supports posterior subtalar region.
talonavicular_ligament|Dorsal talar neck to navicular|Stabilizes talonavicular articulation.
calcaneonavicular_ligament|Anterior calcaneus to navicular region (source name may denote bifurcate limb)|Supports transverse tarsal complex; do not confuse with plantar spring ligament.
calcaneocuboid_ligament|Calcaneus to cuboid at lateral transverse tarsal region|Capsuloligamentous support; bundle identity needs review.
plantar_calcaneonavicular_ligament|Sustentaculum tali/anterior calcaneus to plantar-medial navicular|Spring ligament complex supports talar head and medial arch.
plantar_calcaneocuboid_ligament|Plantar calcaneus to plantar cuboid|Short plantar ligament supports lateral longitudinal arch.
long_plantar_ligament|Plantar calcaneus to cuboid and metatarsal base region|Supports lateral arch and forms roof over fibularis longus groove.
`)
add('foot',`
cuneocuboid_interosseous_ligament|Adjacent lateral cuneiform and cuboid|Maintains lateral midfoot stability.
cuneometatarsal_interosseous_ligaments|Cuneiforms to metatarsal bases|Grouped interosseous TMT stabilizers; individual Lisfranc bundle identity must be checked.
dorsal_cuneonavicular_ligaments|Dorsal navicular to cuneiforms|Support naviculocuneiform joints.
dorsal_intercuneiform_ligaments|Dorsal adjacent cuneiform surfaces|Support transverse midfoot architecture.
intercuneiform_interosseous_ligaments|Between adjacent cuneiforms|Strong stabilizing connections of midfoot.
plantar_cuneonavicular_ligaments|Plantar navicular to cuneiforms|Support longitudinal arches.
plantar_intercuneiform_ligaments|Plantar adjacent cuneiform surfaces|Reinforce transverse arch.
plantar_cuneocuboid_ligament|Plantar lateral cuneiform to cuboid|Supports midfoot lateral-medial linkage.
dorsal_tarsometatarsal_ligaments|Dorsal cuneiforms/cuboid to metatarsal bases|Grouped Lisfranc-region support.
plantar_tarsometatarsal_ligaments|Plantar tarsal and metatarsal base surfaces|Grouped plantar stability of TMT joints.
dorsal_metatarsal_ligaments|Adjacent dorsal metatarsal bases|Maintain forefoot alignment.
plantar_metatarsal_ligaments|Adjacent plantar metatarsal bases|Maintain forefoot alignment.
metatarsal_interosseous_ligaments|Adjacent metatarsal bases|Restrain separation and translation.
deep_transverse_metatarsal_ligament|Between plantar plates of neighboring MTP joints at heads|Restrains excessive splay of metatarsal heads.
intersesamoid_ligament|Between hallux medial and lateral sesamoids|Part of plantar first MTP complex.
plantar_metatarsophalangeal_ligaments|Plantar MTP capsule/plates between metatarsal heads and proximal phalanges|Restrain hyperextension under load.
collateral_metatarsophalangeal_ligaments|Sides of metatarsal heads and proximal phalangeal bases|Resist side-to-side deviation.
collateral_interphalangeal_ligaments_of_foot|Sides of adjacent toe phalanges across IP joints|Local lateral stability; grouped series.
plantar_interphalangeal_ligaments|Plantar capsule/plate between adjacent toe phalanges|Restrain hyperextension.
`)
add('shoulder',`
glenoid_labrum|Fibrocartilaginous rim of scapular glenoid|Deepens socket; attachment for capsule and part of biceps origin.
articular_disc_of_acromioclavicular_joint|Intra-articular fibrocartilage, variable completeness|Can contribute to load distribution in AC joint.
articular_disc_of_sternoclavicular_joint|Fibrocartilaginous disc within SC joint, attached to clavicle/first costal cartilage and capsule|Separates joint spaces and transmits load.
`)
add('head',`
articular_disc_of_temporomandibular_joint|Biconcave fibrous disc between mandibular condyle and temporal joint surface|Divides TMJ compartments; coordinates rotation and translation.
`)
add('wrist',`
articular_disc_of_distal_radio_ulnar_joint|Triangular fibrocartilage disc between distal ulna and carpus, attached to distal radius and ulnar region|Part of TFCC; load transfer and distal radioulnar stability.
`)
add('hip',`
acetabular_labrum|Fibrocartilaginous rim of acetabulum|Deepens socket; contributes to fluid seal and stability.
interpubic_disc|Fibrocartilage between pubic symphyseal surfaces|Distributes compressive/shear load.
frenula_capsulae|Capsular folds along femoral neck|Capsular reflections; source label does not identify individual vessel locations.
zona_orbicularis|Circular fibers of hip capsule surrounding femoral neck|Encircles neck and resists distractive displacement.
pubic_symphysis|Medial pubic bodies united by interpubic disc|Anterior pelvic ring connection.
`)
add('knee',`
medial_meniscus|C-shaped fibrocartilage on medial tibial plateau and attachments at anterior/posterior roots|Increases congruence and distributes load; more firmly connected to capsule and deep MCL.
lateral_meniscus|More circular fibrocartilage on lateral tibial plateau, anterior/posterior roots|Distributes tibiofemoral load, permits movement with femoral condyle; popliteus hiatus interrupts capsular attachments.
infrapatellar_fat_pad|Intracapsular extrasynovial adipose tissue posterior to patellar ligament|Accommodates joint movement and fills anterior space; can be symptomatic.
patellar_ligament|Inferior patellar apex to tibial tuberosity|Transmits quadriceps force to tibia.
`)
add('ankle',`
calcaneal_tendon|Gastrocnemius/soleus tendon to posterior calcaneus|Transmits plantarflexion force; commonly called Achilles tendon.
`)
add('spine',`
sacrococcygeal_symphysis|Sacral apex and coccyx base|Small variable movement; fusion may occur.
`)
const CAPSULES={
 acromioclavicular:'clavicular and acromial articular margins',elbow:'humerus, radius and ulna around elbow complex',glenohumeral:'glenoid rim/labrum and humeral anatomic neck',hip:'acetabular rim and femoral neck',knee:'distal femur and proximal tibia around knee',radiocarpal:'distal radius/articular disc region and proximal carpal row',sternoclavicular:'medial clavicle, manubrium and first costal cartilage',superior_tibiofibular:'fibular head and proximal lateral tibia',temporomandibular:'temporal articular margin and mandibular neck',interphalangeal_joint_of_great_toe:'proximal and distal phalanx of hallux',distal_interphalangeal:'middle and distal phalanges',proximal_interphalangeal:'proximal and middle phalanges',metacarpophalangeal:'metacarpal heads and proximal phalangeal bases',metatarsophalangeal:'metatarsal heads and proximal phalangeal bases'
}
const BONES={femur:'Hip, tibiofemoral and patellofemoral contact regions',tibia:'Tibiofemoral, proximal/distal tibiofibular and talocrural relationships',fibula:'Proximal tibiofibular, distal syndesmosis and talocrural relationships',patella:'Patellofemoral articulation and extensor mechanism',humerus:'Glenohumeral, humeroulnar and humeroradial relationships',radius:'Humeroradial, proximal/distal radioulnar and radiocarpal relationships',ulna:'Humeroulnar and radioulnar articulations; TFCC separates ulna from carpus',scapula:'Glenohumeral and AC joints; functional scapulothoracic interface',clavicle:'Sternoclavicular and acromioclavicular articulations',hip_bone:'Hip, sacroiliac and pubic symphyseal relationships',sacrum:'Lumbosacral, sacroiliac and sacrococcygeal relationships',talus:'Talocrural, posterior subtalar and talocalcaneonavicular relationships',calcaneus:'Subtalar and calcaneocuboid relationships',mandible:'TMJ and dentoalveolar sockets'}
const bursae={
 anserine:'Between pes anserinus tendons and medial proximal tibial/MCL region',bicipitoradial:'Between distal biceps tendon and radial tuberosity',iliopectineal:'Deep to iliopsoas tendon anterior to hip capsule',subacromial:'Between acromial/deltoid roof and rotator cuff',subdeltoid:'Deep to deltoid adjacent to rotator cuff; often communicates with subacromial bursa',deep_infrapatellar:'Between patellar ligament and proximal tibia',subcutaneous_infrapatellar:'Superficial to patellar ligament',subcutaneous_prepatellar:'Superficial to patella',suprapatellar:'Between quadriceps tendon and distal anterior femur; often continuous with knee joint cavity',subtendinous_calcaneal:'Retrocalcaneal space between Achilles tendon and calcaneus',subcutaneous_calcaneal:'Between skin and posterior Achilles/calcaneal region',semimembranosus:'Semimembranosus tendon region at posteromedial knee',sciatic_bursa_of_gluteus_maximus_muscle:'Between gluteus maximus and ischial tuberosity',trochanteric_bursa_of_gluteus_maximus_muscle:'Between gluteus maximus/IT tract and greater trochanter',trochanteric_bursa_of_gluteus_medius_muscle:'Deep to gluteus medius tendon near greater trochanter',trochanteric_bursa_of_gluteus_minimus_muscle:'Deep to gluteus minimus tendon at anterior greater trochanter'
}

Object.assign(BONES,{
 sesamoid_bones_of_foot:'Hallux plantar sesamoids articulate with grooves on first metatarsal head; other sesamoids vary.',
 intermediate_cuneiform_bone:'Navicular, medial/lateral cuneiforms and second metatarsal base.',
 lateral_cuneiform_bone:'Navicular, intermediate cuneiform, cuboid and principally third metatarsal base.',
 medial_cuneiform_bone:'Navicular, intermediate cuneiform and first/second metatarsal base region.',
 cuboid_bone:'Calcaneocuboid, lateral cuneiform and fourth/fifth TMT relationships; navicular contact variable.',
 navicular_bone:'Talonavicular, naviculocuneiform and sometimes cubonavicular contact.',
 coccyx:'Sacrococcygeal and variable intercoccygeal articulations.',
 hyoid_bone:'Suspended by muscles and ligaments; no direct bony articulation.',
 incus:'Incudomalleolar joint and incudostapedial joint.',
 stapes:'Incudostapedial joint; footplate suspended at oval window by annular ligament.',
 malleus:'Incudomalleolar articulation and attachment to tympanic membrane.',
 parietal_bone:'Sagittal, coronal, lambdoid, squamous and related cranial sutures.',
 palatine_bone:'Palatal and craniofacial sutural relationships, including median/transverse palatine sutures.',
 lacrimal_bone:'Sutural connections with adjacent maxilla, ethmoid and frontal region.',
 nasal_bone:'Internasal, frontonasal and nasomaxillary sutures.',
 temporal_bone:'TMJ, squamous and related cranial sutures; middle-ear ossicular relations.',
 ethmoid_bone:'Craniofacial sutures and nasal septal/orbital relationships.',
 maxilla:'Dentoalveolar gomphoses and craniofacial sutures, including intermaxillary and zygomaticomaxillary.',
 zygomatic_bone:'Zygomaticofrontal, zygomaticomaxillary and zygomaticotemporal sutures.',
 occipital_bone:'Atlanto-occipital condyles, lambdoid and occipitomastoid sutures; spheno-occipital union.',
 inferior_nasal_concha_bone:'Sutural contacts with adjacent lateral nasal wall bones.',
 vomer:'Nasal septal bony contacts with ethmoid, sphenoid, maxilla and palatine bones.',
 frontal_bone:'Coronal and frontonasal/frontomaxillary/zygomaticofrontal sutures; orbital roof.',
 sphenoid_bone:'Cranial-base sutural contacts, including spheno-occipital developmental synchondrosis.',
 manubrium_of_sternum:'SC joints, first and second sternocostal relationships and manubriosternal joint.',
 body_of_sternum:'Manubriosternal and xiphisternal joints; costal cartilage attachments.',
 xiphoid_process:'Xiphisternal synchondrosis/variable fusion.',
 scaphoid_bone:'Radius, lunate, capitate, trapezium and trapezoid contacts.',
 trapezium_bone:'Scaphoid, trapezoid, first and second metacarpal relations.',
 lunate_bone:'Radius, scaphoid, triquetrum and capitate; hamate contact varies.',
 triquetrum_bone:'Lunate, hamate, pisiform and articular-disc region.',
 capitate_bone:'Scaphoid/lunate, trapezoid/hamate and metacarpal base contacts, principally third.',
 trapezoid_bone:'Scaphoid, trapezium, capitate and second metacarpal.',
 hamate_bone:'Triquetrum, capitate and fourth/fifth metacarpals; lunate facet varies.',
 pisiform_bone:'Pisotriquetral joint; sesamoid within FCU-related complex.'
})
const additionalBursae={
 subcutaneous_bursa_of_tuberosity_of_tibia:'Between skin and tibial tuberosity region.',
 superior_bursa_of_biceps_femoris_muscle:'Biceps femoris tendon region near lateral knee; exact source separation requires review.',
 subtendinous_bursa_of_iliacus_muscle:'Deep to iliacus near anterior hip/femoral insertion region.',
 sciatic_bursa_of_obturator_internus:'Obturator internus tendon and sciatic notch region.',
 lateral_subtendinous_bursa_of_gastrocnemius_muscle:'Deep to lateral gastrocnemius origin at posterior lateral knee.',
 medial_subtendinous_bursa_of_gastrocnemius_muscle:'Deep to medial gastrocnemius origin near posteromedial knee; may communicate with semimembranosus bursa.',
 subtendinous_bursa_of_tibialis_anterior:'Deep to tibialis anterior tendon near distal attachment region.',
 subtendinous_prepatellar_bursa:'Prepatellar tissue plane deep to extensor tendon/aponeurotic layer; nomenclature varies.',
 subfacial_prepatellar_bursa:'Prepatellar plane deep to superficial fascia.',
 bursa_of_piriformis_muscle:'Piriformis tendon region near greater trochanter; variable bursal anatomy.',
 subcutaneous_bursa_of_medial_malleolus:'Between skin and medial malleolar prominence.',
 subcutaneous_bursa_of_lateral_malleolus:'Between skin and lateral malleolar prominence.',
 intermuscular_gluteal_bursae:'Interfascial plane between gluteal muscles; grouped label.',
 subtendinous_bursa_of_sartorius_muscle:'Deep to sartorius tendon near medial proximal tibial/pes anserinus region.',
 subcutaneous_trochanteric_bursa:'Subcutaneous tissue over greater trochanter.',
 inferior_subtendinous_bursa_of_biceps_femoris_muscle:'Deep to distal biceps femoris tendon near fibular head.',
 subtendinous_bursa_of_obturator_internus:'Deep to obturator internus tendon near its course to greater trochanter.',
 coracobrachial_bursa:'Coracobrachialis/conjoint tendon region near coracoid; source boundaries require review.',
 subtendinous_bursa_of_infraspinatus_muscle:'Deep to infraspinatus tendon near posterior shoulder.',
 subtendinous_bursa_of_trapezius_muscle:'Deep to attachment region of trapezius; exact footprint not established.',
 subtendinous_bursa_of_teres_major_muscle:'Deep to teres major tendon near proximal humerus.',
 subtendinous_bursa_of_triceps_brachii_muscle:'Between distal triceps tendon and olecranon region.',
 subcutaneous_acromial_bursa:'Superficial to acromial prominence.'
}
const cartLocations={major_alar_cartilage:'Lower lateral cartilage of nose, supporting nostril contour.',nasal_septal_cartilage:'Anterior cartilaginous portion of nasal septum.',lateral_process_of_nasal_septal_cartilage:'Lateral extension of nasal cartilage near nasal roof.',arytenoid_cartilage:'Paired laryngeal cartilage articulating with cricoid at cricoarytenoid joints.',thyroid_cartilage:'Laryngeal shield; inferior horns articulate with cricoid.',corniculate_cartilage:'Small laryngeal cartilage atop arytenoid.',cricoid_cartilage:'Laryngeal ring supporting cricothyroid and cricoarytenoid joints.',triradiate_cartilage:'Developmental Y-shaped cartilage between ilium, ischium and pubis at acetabulum; normally closes with maturation.'}
const tendonLocations={
 tendon_sheath_of_flexor_hallucis_longus:'Synovial sheath of FHL tendon along posterior ankle and plantar foot.',
 tendon_sheath_of_flexor_digitorum_longus:'Sheath of FDL tendon near medial ankle / tarsal tunnel.',
 tendon_sheath_of_extensor_digitorum_longus:'Sheath of EDL tendons near anterior ankle under extensor retinacula.',
 tendon_sheath_of_extensor_hallucis_longus:'Sheath of EHL tendon near anterior ankle.',
 tendon_sheath_of_tibialis_anterior:'Sheath of tibialis anterior tendon near anterior ankle.',
 tendon_of_extensor_digitorum_longus:'EDL tendons pass anterior ankle and attach via dorsal digital expansions to toes 2–5.',
 iliotibial_tract:'Lateral thickening of fascia lata from iliac region and TFL/gluteus maximus contributions to lateral proximal tibia.',
 epicranial_aponeurosis:'Galea connecting frontal and occipital bellies of occipitofrontalis.',
 tendon_sheath_of_flexor_carpi_radialis:'FCR tendon sheath at radial volar wrist within separate tunnel.',
 common_flexor_tendon_sheath:'Common synovial sheath around superficial/deep digital flexors in carpal tunnel and proximal palm.',
 tendon_sheath_of_flexor_pollicis_longus:'Radial bursa surrounding FPL tendon in carpal tunnel/thumb course.',
 tendon_sheath_of_extensor_pollicis_longus:'Third dorsal wrist compartment around EPL tendon.',
 tendon_sheath_abd_pollicis_longus_ext_pollicis_brevis:'First dorsal wrist compartment surrounding APL and EPB tendons.',
 tendon_sheath_of_extensors_carpi_radialis:'Second dorsal wrist compartment around ECRL/ECRB tendons.',
 tendon_sheath_of_extensor_digitorum_and_extensor_indicis:'Fourth dorsal wrist compartment around ED/EI tendons.',
 tendon_sheath_of_extensor_digiti_minimi_manus:'Fifth dorsal wrist compartment around EDM tendon.',
 tendon_sheath_of_extensor_carpi_ulnaris:'Sixth dorsal wrist compartment around ECU tendon.',
 cruciform_part_of_fibrous_sheath_of_digit_of_hand:'Cruciform pulley components along digital flexor fibrous sheath.',
 synovial_sheaths_of_digits_of_hand:'Synovial tendon sheaths along grouped digital flexor tunnels.',
 intertubercular_tendon_sheath:'Synovial sheath surrounding long head of biceps in intertubercular groove.',
 palmar_aponeurosis:'Superficial central palmar fascia continuous with palmar/digital fibrous tissues.',
 plantar_aponeurosis:'Strong plantar fascia from calcaneal tuberosity toward digital plantar structures.',
 linea_alba:'Midline abdominal aponeurotic raphe between xiphoid and pubic symphysis.'
}
const human=n=>n.replaceAll('_',' ')
export function tissueAcademic(r){
 const key=baseName(r),specific=table[key];if(specific)return specific
 const region=r.regions[0]||'spine',refs=REGION_REFS[region]||['synovial']
 if(key.startsWith('intervertebral_disc_')||key.startsWith('nucleus_pulposus_')){
  const level=key.match(/([ctls]\d+)_(?:([ctls]\d+))$/i)?.slice(1).map(x=>x.toUpperCase()).join('–')
  return {region:'spine',attachments:key.startsWith('nucleus')?'Central part of the '+level+' disc, contained by annulus fibrosus and endplates.':'Between superior and inferior vertebral body endplates at '+level+'.',role:key.startsWith('nucleus')?'Hydrated central tissue distributes compressive pressure through the disc; changes with age/loading.':'Fibrocartilaginous symphysis distributing load and permitting segmental motion.',refs:['cartilaginous','spine'],specific:true}
 }
 if(key.startsWith('articular_capsule')){
  const match=Object.keys(CAPSULES).sort((a,b)=>b.length-a.length).find(k=>key.includes(k))
  if(match)return {region,attachments:'Capsular attachment around '+CAPSULES[match]+'.',role:'Fibrous capsule encloses the joint; synovial lining supports the intra-articular environment and position-dependent restraints. Group labels do not identify individual capsular bands.',refs:['synovial',...refs.slice(0,1)],specific:true}
 }
 if(r.tissue==='bones'){
  let role=BONES[key]
  if(!role&&/phalanx/.test(key))role='Digital joint context at named phalanx; paired neighboring phalanges form IP joints and proximal phalanx forms MCP/MTP contact.'
  if(!role&&/metacarpal|metatarsal/.test(key))role='Articular contacts at base with carpus/tarsus (and adjacent bases where applicable), head with proximal phalanx.'
  if(!role&&/vertebra|atlas|axis/.test(key))role='Level-specific vertebral body and facet relationships; atlas/axis have specialized craniovertebral articulations.'
  if(!role&&/rib/.test(key))role='Rib-head/articular relation to thoracic vertebrae and costal cartilage; exact contact depends on rib level.'
  if(!role&&/tooth|premolar|canine|incisor/.test(key))role='Dentoalveolar gomphosis via periodontal ligament.'
  return {region,attachments:role||'Use atlas relationships and bone surface anatomy; precise articulation list not independently curated for this mesh.',role:'Bone provides bony context; an entire bone mesh is not an articular surface segmentation.',refs:['classification',...refs.slice(0,1)],specific:!!role}
 }
 if(r.tissue==='bursae'){
  const b=bursae[key]||bursae[key.replace(/_bursa$/,'')]||additionalBursae[key]
  const description=b||(/subcutaneous/.test(key)?'Subcutaneous tissue over named prominence.':/subtendinous/.test(key)?'Deep to the named tendon, at a tissue interface.':/intermuscular/.test(key)?'Between muscles in the named region.':'Near the named articular/muscular structure; exact footprint awaiting review.')
  return {region,attachments:description,role:'Reduces friction at a moving tissue interface. Bursal communication and individual presence vary; inflammation can produce pain or swelling.',refs:['synovial',...refs.slice(0,1)],specific:!!b}
 }
 if(r.tissue==='cartilage'){
  const rib=key.startsWith('costal_cartilage')
  return {region:rib?'thorax':region,attachments:rib?'Anterior extension of the named bony rib; attachment follows its level-specific sternocostal or costal margin relationship.':cartLocations[key]||'Named cartilage, not necessarily articular cartilage. Precise joint surfaces not separately mapped.',role:rib?'Supports chest-wall compliance and force transmission during respiration.':'Cartilage supports the named anatomical region; do not identify it as a synovial load-bearing surface without review.',refs:rib?['ribs','cartilaginous']:['cartilaginous'],specific:rib||!!cartLocations[key]}
 }
 if(r.tissue==='tendons'){
  const sheath=key.includes('sheath')
  return {region,attachments:tendonLocations[key]||(sheath?'Sheath around '+human(key.replace(/^(?:tendon_sheath_(?:of_)?|synovial_sheaths_of_)/,''))+'; not the tendon insertion.':'Named musculo-tendinous or aponeurotic tissue; attachment footprint has not been independently curated.'),role:sheath?'Permits tendon gliding through a synovial/fibrous tunnel; sheath swelling is distinct from joint effusion.':'Transmits or distributes muscle tension; related tissue is distinct from a synovial joint.',refs:['synovial',...refs.slice(0,1)],specific:!!tendonLocations[key]}
 }
 return {region,attachments:'Named source structure; individual anatomy entry requires review.',role:'No independent attachment claim is made from the mesh label alone.',refs,specific:false}
}
