import { REGION_REFS } from './references.mjs'
// Text-only entries for review targets whose matching mesh is absent, grouped,
// ambiguous or held. None of these descriptions creates or certifies geometry.
const byId=Object.create(null)
const rows=`
A028|Interrelation of TMJ disc/capsule and malleus via petrotympanic fissure region; anatomical continuity is variable.|May link jaw and middle-ear soft tissues; clinical implications remain uncertain.
A031|Malleus neck/anterior process toward anterior tympanic wall.|Suspends/stabilizes malleus.
A032|Malleus toward lateral tympanic wall.|Suspensory support of ossicle.
A033|Malleus head toward roof of tympanic cavity.|Suspends malleus superiorly.
A034|Short process of incus to posterior tympanic recess.|Supports incus in ossicular chain.
A035|Around stapes footplate at oval window.|Allows small vibratory piston-like motion while maintaining seal.
A039|Medial lateral masses of C1 behind dens of C2.|Holds dens against anterior atlas arch; important craniovertebral stability.
A040|Transverse ligament with superior and inferior longitudinal bands.|Stabilizes dens–atlas relationship.
A041|Transverse ligament toward basilar occiput.|Superior portion of cruciform complex.
A042|Transverse ligament toward posterior axis body.|Inferior portion of cruciform complex.
A043|Dens to medial occipital condylar region, bilaterally.|Restrains excessive upper-cervical rotation and lateral flexion.
A044|Tip of dens toward anterior margin of foramen magnum.|Small variable accessory ligament.
A045|Posterior axis region toward basilar occiput, continuous with posterior longitudinal ligament.|Covers craniovertebral ligament complex.
A046|Anterior atlas arch to anterior margin of foramen magnum.|Anterior craniovertebral membrane.
A047|Posterior atlas arch to posterior foramen magnum margin.|Posterior craniovertebral membrane; nearby vertebral artery passage.
A048|Anterior C1 arch to anterior axis body.|Anterior atlantoaxial reinforcement.
A049|Posterior C1 arch and C2 posterior elements.|Posterior intervertebral membrane.
A058|Margins of adjacent vertebral articular facets.|Encloses facet joint and constrains segment motion.
A062|Cartilage/bony interface between vertebral body and disc.|Transfers load; contributes to nutrient diffusion into disc.
A063|Concentric lamellae surrounding nucleus pulposus.|Resists tensile and torsional load.
A067|L5 transverse process and sacral ala region.|Lumbosacral stabilization; terminology may overlap iliolumbar complex.
A069|Anterior sacrum to anterior coccyx.|Anterior symphyseal reinforcement.
A070|Posterior surface of sacrum toward posterior coccyx.|Superficial posterior reinforcement near sacral hiatus.
A071|Posterior sacral canal region toward coccyx.|Deep posterior reinforcement.
A072|Inferolateral sacral/coccygeal transverse region.|Lateral stabilization.
A079|Rib neck to transverse process of vertebra above.|Supports rib motion with breathing.
A080|Rib tubercle region to tip of corresponding transverse process.|Lateral support of costotransverse joint.
A084|Costal cartilage radiating to sternum.|Reinforces sternocostal junction.
A085|Within sternocostal articulation, particularly second rib at sternal angle.|May divide joint cavity.
A087|Between adjacent costal cartilages.|Supports costal margin relationships.
A088|Lower costal cartilage toward xiphoid.|Reinforces inferior anterior thoracic region.
A101|Superior AC capsular region between clavicle and acromion.|Superior reinforcement of AC joint.
A102|Inferior AC capsular region between clavicle and acromion.|Inferior capsular reinforcement.
A120|Deep to coracoid process near subscapularis/anterior shoulder.|Reduces local tissue friction; communication varies.
A121|Between subscapularis and adjacent scapular/anterior capsular tissue.|Reduces friction; may communicate with glenohumeral cavity.
A127|Medial humeral epicondyle to coronoid/olecranon region of ulna.|Medial elbow restraint against valgus stress.
A128|Medial epicondyle to sublime tubercle of ulna.|Major valgus restraint.
A129|Medial epicondyle to medial olecranon.|Posteromedial capsuloligamentous contribution, more engaged in flexion.
A130|Between coronoid and olecranon portions of ulna.|Local capsular reinforcement; does not cross humerus.
A131|Lateral epicondyle to annular/lateral ligament complex.|Part of varus and lateral stability system.
A136|Proximal ulna toward radius below tuberosity.|Oblique radioulnar connection; supports proximal forearm.
A141|Superficial to olecranon at posterior elbow.|Reduces friction between skin and olecranon.
A154|Volar distal radius to carpal bones through several named bundles.|Guides and constrains carpal motion.
A162|Volar distal radius toward lunate, long radiolunate component.|Volar radiocarpal stabilization.
A163|Volar distal radius near lunate facet to lunate.|Short volar capsular reinforcement.
A167|Volar connections between carpal bones.|Supports carpal row coordination.
A169|Connections between adjacent carpal bones, including scapholunate and lunotriquetral intervals.|Intrinsic carpal stability.
A175|Volar trapezium to first metacarpal base region.|Anterior thumb-base restraint.
A176|Dorsoradial trapezium to dorsoradial first metacarpal base.|Important dorsal thumb CMC stability.
A183|Volar fibrocartilaginous capsular plates at MCP/IP joints.|Restrain excessive hyperextension.
A184|Scaphoid/trapezium region to pisiform/hook of hamate.|Forms roof of carpal tunnel; retains flexor tendons.
A185|Dorsal distal radius to ulnar carpal region.|Retains extensor tendons in compartments.
A187|Margins of anterior SI joint's synovial surfaces.|Encloses synovial portion, distinct from posterior syndesmotic tissues.
A190|Posterior sacrum to adjacent ilium.|Short posterior SI stabilization.
A191|Posterior superior iliac spine region toward lateral sacrum.|Long posterior SI restraint.
A199|Anterior pubic bodies across symphysis.|Anterior pelvic-ring reinforcement.
A200|Posterior pubic bodies across symphysis.|Posterior symphyseal reinforcement.
A213|Ischial tuberosity deep to gluteus maximus.|Reduces friction at seated/hip-motion interface.
A230|Posterior horn of lateral meniscus toward medial femoral condyle, anterior to PCL.|Variable ligament of Humphrey; assists lateral meniscus restraint.
A231|Posterior horn of lateral meniscus toward medial femoral condyle, posterior to PCL.|Variable ligament of Wrisberg; assists lateral meniscus restraint.
A236|Anterolateral femoral region toward anterolateral tibia.|Anterolateral capsuloligamentous contribution to rotational restraint, anatomy debated.
A238|Medial patellar margin and adjacent quadriceps/capsular expansions.|Medial support of patellar tracking; not identical to MPFL.
A239|Lateral patellar margin and adjacent quadriceps/IT-band expansions.|Lateral support of patellar tracking.
A253|Short distal tibiofibular interosseous fibers above mortise.|Syndesmotic resistance to diastasis; distinct from full crural interosseous membrane.
A256|Articular margins of distal tibia/fibula and talus.|Encloses talocrural articulation.
A257|Medial malleolus to medial talus, navicular and calcaneus via components.|Broad medial stabilizer against eversion/external rotation.
A260|Anterior medial malleolar region to anteromedial talus.|Deep anterior deltoid component; variable.
A269|Inferolateral talar neck and superior calcaneus within sinus tarsi.|Subtalar/peritalar stability.
A277|Anterior calcaneus bifurcating toward navicular and cuboid.|Transverse tarsal restraint.
A278|Anterior calcaneus to navicular, within bifurcate complex.|Medial limb of bifurcate ligament.
A279|Anterior calcaneus to cuboid, within bifurcate complex.|Lateral limb of bifurcate ligament.
A280|Dorsal calcaneus to cuboid.|Dorsal support of calcaneocuboid articulation.
A283|Anterior distal tibia to fibula.|Retains anterior extensor tendons.
A284|Anterior/lateral calcaneal attachment with medial extensions.|Retains extensor tendons at anterior ankle.
A285|Medial malleolus to medial calcaneus.|Roof of tarsal tunnel.
A286|Posterolateral distal fibula to adjacent calcaneal/fascial region.|Retains fibular tendons behind lateral malleolus.
A287|Lateral calcaneal region around fibular tendon courses.|Retains fibular tendons more distally.
A288|Between anterior Achilles tendon and posterosuperior calcaneus.|Reduces friction; retrocalcaneal bursitis may cause symptoms.
A309|Medial cuneiform to base of second metatarsal, especially interosseous component.|Major TMT complex stabilizer.
A316|Fibrocartilaginous plantar structures at toe joint capsules, especially MTP.|Resist excessive extension and dorsal phalangeal displacement.
A317|Medial plantar first MTP/sesamoid complex between first metatarsal and medial sesamoid.|Medial sesamoid stabilization.
A318|Lateral plantar first MTP/sesamoid complex between first metatarsal and lateral sesamoid.|Lateral sesamoid stabilization.
`
for(const line of rows.trim().split('\n')){const [id,attachments,role]=line.split('|');byId[id]={attachments,role}}
export function gapAcademic(target){const d=byId[target.id];return d?{...d,refs:REGION_REFS[target.region]||['synovial']}:null}
