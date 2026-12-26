import { REGION_REFS } from './references.mjs'
// Original educational wording; shared family teaching is identified explicitly.
// The joint relationship, mesh label, and clinically validated anatomy are distinct.
const g=(classification,surfaces,motion,mechanics,stabilizers,refs,clinical='')=>({classification,surfaces,motion,mechanics,stabilizers,refs,clinical})
const families={
 suture:g('Fibrous · suture (synarthrosis)','Interdigitating margins of the named skull bones','No appreciable adult voluntary motion','Fibrous union stabilizes the cranial vault and permits growth before maturation.','Dense sutural connective tissue',['fibrous'],'Age-dependent closure varies; do not use a 3D model to judge craniosynostosis.'),
 spheno:g('Cartilaginous · developmental synchondrosis','Sphenoid body and basilar occipital bone','Growth-related, not an adult mobile joint','Cartilage usually ossifies during maturation.','Hyaline cartilage during development',['cartilaginous']),
 tooth:g('Fibrous · gomphosis','Tooth root and alveolar socket of maxilla or mandible','Very small physiological displacement','Periodontal ligament transmits and distributes occlusal forces.','Periodontal ligament',['fibrous']),
 tmj:g('Synovial · modified hinge with disc','Mandibular condyle, mandibular fossa and articular eminence of temporal bone','Depression/elevation, protrusion/retrusion, lateral excursion','Lower compartment primarily rotates; upper compartment permits condyle-disc translation.','Disc, capsule, lateral ligament; accessory sphenomandibular and stylomandibular ligaments',['tmj','joints'],'Disc displacement, degenerative changes, jaw symptoms.'),
 ossicles:g('Synovial · small ossicular articulation','Named middle-ear ossicles','Minute transmitted vibration','Part of the mechanical transmission pathway between tympanic membrane and oval window; not a voluntary ROM joint.','Capsule and ossicular suspensory ligaments',['classification']),
 ao:g('Synovial · paired condyloid','Occipital condyles and superior articular facets of atlas','Nodding flexion/extension and limited lateral flexion','Paired condyles roll and glide with small coupled movement.','Joint capsules, atlanto-occipital membranes and craniovertebral ligament complex',['spine']),
 aa:g('Synovial · pivot (median) and plane (lateral)','Dens of axis, anterior atlas arch and transverse ligament; lateral C1–C2 facets','Predominantly axial rotation','Atlas rotates around the dens with coupled lateral facet gliding.','Transverse ligament of atlas, alar ligaments, capsules',['spine','joints']),
 facet:g('Synovial · plane','Inferior articular process of one vertebra and superior process of next','Small gliding/rotation; level dependent','Facet orientation and intervertebral disc jointly guide motion; lumbar facets favor flexion/extension compared with axial rotation.','Facet capsule and regional spinal ligaments',['spine','synovial']),
 uncovertebral:g('Cervical uncovertebral articulation','Uncinate processes and adjacent vertebral body margins (lower cervical spine)','Small coupled cervical motion','Guides/restricts lateral translation; these cleft-like articulations differ from typical limb synovial joints.','Adjacent disc and vertebral structures',['spine']),
 disc:g('Cartilaginous · symphysis','Adjacent vertebral body endplates with intervertebral disc','Segmental flexion/extension, rotation and lateral flexion','Compression is shared by nucleus and annulus; tension and facet geometry constrain movement.','Annulus fibrosus, longitudinal ligaments and posterior elements',['cartilaginous','spine']),
 sacrococcygeal:g('Cartilaginous · symphysis (variable fusion)','Sacrum apex and coccyx base, or adjacent coccygeal segments','Limited motion, variable with age','Small motion may accommodate pelvic floor loading; joints can fuse.','Sacrococcygeal ligaments and disc if present',['cartilaginous']),
 ribhead:g('Synovial · plane','Rib head and corresponding vertebral costal facet(s); typical ribs 2–9 also meet vertebra above and intervening disc','Small rotation/glide during ventilation','Paired rib-head and costotransverse articulations guide rib excursion. Atypical ribs have different facet patterns.','Radiate ligament, intra-articular ligament where present; capsule',['ribs','synovial']),
 costotransverse:g('Synovial · plane','Rib tubercle and transverse process of corresponding T1–T10 vertebra','Small rotation/glide','Coordinates rib motion with rib-head joint; ribs 11–12 lack typical costotransverse joints.','Costotransverse ligament complex and capsule',['ribs']),
 costochondral:g('Cartilaginous · synchondrosis','Anterior bony rib and its costal cartilage','Minimal local motion','Elastic costal cartilage contributes to chest-wall compliance.','Continuous periosteum/perichondrium',['cartilaginous','ribs']),
 sternocostal:g('Mixed: first cartilaginous; most 2–7 synovial','Costal cartilage and sternum; first meets manubrium, second near sternal angle','Small movements with breathing','Joint type and intracapsular tissue vary by rib; motion is coordinated along thorax.','Radiate sternocostal ligaments; capsule in synovial joints',['ribs','cartilaginous']),
 interchondral:g('Cartilaginous / synovial connections, variable','Adjacent lower costal cartilages','Small gliding or deformation','Helps the costal margin move as a unit.','Interchondral connective tissue',['ribs']),
 manubrio:g('Cartilaginous · symphysis (variable fusion)','Manubrium and sternal body at sternal angle','Small respiratory adjustment','Connects upper and lower sternum; ossification can occur.','Fibrocartilage and anterior/posterior connective tissues',['cartilaginous','ribs']),
 xiphi:g('Cartilaginous · synchondrosis (often ossifies)','Sternal body and xiphoid process','Little motion','Supports inferior sternum; fusion varies.','Cartilaginous union',['cartilaginous','ribs']),
 sc:g('Synovial · saddle-shaped with disc','Medial clavicle, manubrial clavicular notch and first costal cartilage','Elevation/depression, protraction/retraction and axial rotation','Clavicle is the osseous connection from upper limb to axial skeleton; disc helps distribute forces.','SC ligaments, interclavicular and costoclavicular ligaments',['girdle','joints']),
 ac:g('Synovial · plane','Acromion facet and lateral clavicular facet','Small rotation and gliding','Coordinates scapular motion with SC joint; coracoclavicular ligaments resist vertical separation.','AC capsule and ligaments; conoid and trapezoid ligaments',['girdle','joints']),
 gh:g('Synovial · ball and socket','Humeral head and glenoid cavity','Flexion/extension, abduction/adduction, medial/lateral rotation, circumduction','Open-chain convex humeral head motion involves coordinated roll and translation; simplified opposite-direction glide rule is a learning model, not fixed in-vivo kinematics. Scapular rotation contributes to arm elevation.','Labrum, capsule, GH ligaments, coracohumeral ligament, rotator cuff',['shoulder','joints','movement'],'Anterior instability, labral pathology, adhesive capsulitis.'),
 elbow:g('Synovial · hinge complex','Trochlea with trochlear notch of ulna; capitulum with radial head','Flexion and extension','Concave ulnar notch moves over convex trochlea in open chain; small radial-head motion also occurs.','Ulnar collateral and lateral collateral complexes; capsule',['joints','elbowus']),
 ru:g('Synovial · pivot','Proximal radial head and radial notch of ulna; distal ulnar head and sigmoid notch of radius','Pronation and supination','Radius rotates around ulna; proximal radial head spins while distal radius sweeps around ulna.','Annular ligament proximally; TFCC and radioulnar ligaments distally; interosseous membrane',['joints','wristlig']),
 rc:g('Synovial · condyloid (ellipsoid)','Distal radius and articular disc against scaphoid, lunate and triquetrum; ulna does not directly articulate with carpus','Flexion/extension, radial/ulnar deviation and circumduction','Convex proximal carpal row rolls/glides on concave radial surface; combined midcarpal movement is important.','Capsule, radiocarpal and ulnocarpal ligaments; intercarpal connections',['wrist','wristlig']),
 midcarpal:g('Synovial · complex plane/compound articulation','Proximal and distal rows of carpal bones','Gliding and coupled wrist flexion/extension and deviation','Carpal motion is segmental and coupled; normal loading depends on coordinated scaphoid and lunate motion.','Intercarpal, dorsal and palmar ligaments',['wrist','wristlig']),
 intercarpal:g('Synovial · plane','Adjacent carpal bones specified by the target','Short glides/rotations','Stability depends on intrinsic ligaments that link adjacent carpal bones.','Interosseous, dorsal and palmar intercarpal ligaments',['wrist','wristlig']),
 thumbcmc:g('Synovial · saddle','Trapezium and first metacarpal base','Flexion/extension, abduction/adduction, opposition/reposition','Reciprocal curvature allows opposition with combined rotation; not a single-axis hinge.','Capsuloligamentous thumb-base complex',['wrist','synovial','movement'],'Thumb-base osteoarthritis.'),
 cmc:g('Synovial · plane (digits 2–5); thumb saddle','Metacarpal bases with distal carpal row; see specific digit context','Limited gliding, more mobility in rays 4–5; opposition at thumb','Stable central rays and more mobile ulnar rays assist hand cupping.','Dorsal/palmar/interosseous carpometacarpal ligaments',['wrist','synovial']),
 imc:g('Synovial · plane','Adjacent metacarpal bases','Small glides','Intermetacarpal stability maintains arch of hand.','Intermetacarpal ligaments',['wrist','synovial']),
 mcp:g('Synovial · condyloid; thumb mostly hinge-like','Head of metacarpal and proximal phalanx base','Flexion/extension; digits 2–5 also abduct/adduct','Collateral ligaments of fingers are generally tauter in flexion; volar plate restrains hyperextension.','Proper/accessory collateral ligaments, volar plate and deep transverse metacarpal ligament',['synovial','movement']),
 ip:g('Synovial · hinge','Head of proximal/middle phalanx and base of next phalanx','Flexion/extension','Hinge geometry directs sagittal motion; volar/plantar plate limits excessive extension.','Collateral ligaments and volar/plantar plate',['synovial','movement']),
 si:g('Synovial anterior portion with posterior syndesmotic support','Auricular surfaces of sacrum and ilium','Small nutation/counternutation and translation','Transmits trunk loads to pelvic ring; movement is small and variable.','Interosseous, anterior and posterior SI ligaments; sacrotuberous and sacrospinous ligaments',['hip','synovial']),
 pubic:g('Cartilaginous · symphysis','Medial pubic bodies with fibrocartilaginous interpubic disc','Small translations/rotation','Provides anterior pelvic-ring continuity; mobility varies with physiological state.','Superior and inferior pubic ligaments',['cartilaginous','hip']),
 hip:g('Synovial · ball and socket','Femoral head and lunate surface of acetabulum','Flexion/extension, abduction/adduction, medial/lateral rotation, circumduction','Convex femoral head articulates with concave acetabulum; weight-bearing changes loading and accessory motion.','Labrum, capsule, iliofemoral, pubofemoral, ischiofemoral ligaments; ligament of head of femur',['hip','joints'],'Osteoarthritis, labral pathology and impingement.'),
 tf:g('Synovial · modified hinge / bicondylar','Medial and lateral femoral condyles with tibial plateaus and menisci','Flexion/extension, coupled rotation especially in flexion','Open-chain tibial motion combines roll and glide with axial rotation; terminal extension features screw-home coupling. Menisci move and deform with loading.','ACL, PCL, MCL, LCL, posterior capsule and menisci',['joints','mclus'],'Cruciate/collateral ligament injury, meniscal tears and osteoarthritis.'),
 pf:g('Synovial · patellofemoral articulation','Articular patellar facets and femoral trochlea','Patellar tracking during knee flexion/extension','Patella improves quadriceps lever arm; contact region and load change with knee flexion.','Quadriceps tendon, patellar ligament, retinacula and medial patellofemoral restraints',['joints'],'Patellofemoral pain and instability.'),
 proxTF:g('Synovial · plane','Fibular head and proximal lateral tibia','Small glides with lower-limb motion','Allows accommodation of fibular motion and transmits force.','Anterior/posterior ligaments of fibular head and capsule',['ankle','synovial']),
 distalTF:g('Fibrous · syndesmosis','Distal fibula and tibial incisura','Small load-dependent separation and rotation','Mortise accommodates talar movement during dorsiflexion.','Anterior/posterior inferior tibiofibular, interosseous and transverse ligaments',['ankle','fibrous']),
 tc:g('Synovial · hinge','Talar trochlea and tibiofibular mortise','Dorsiflexion/plantarflexion','Wider anterior talar dome occupies mortise in dorsiflexion. Open-chain convex talar roll/glide is simplified as opposite directions; coupled motion occurs.','Deltoid ligament, ATFL/CFL/PTFL, syndesmotic complex',['ankle','joints'],'Lateral ligament sprain, syndesmotic injury, cartilage lesions.'),
}
families.st=g('Synovial · subtalar / peritalar complex','Posterior talar and calcaneal facets; anterior/middle facets participate in talocalcaneonavicular complex','Coupled inversion/eversion, adduction/abduction and sagittal components','Oblique axes produce triplanar motion; observable foot inversion/eversion is not isolated to one joint.','Interosseous talocalcaneal, cervical and other talocalcaneal ligaments',['ankle','foot','ankleus'])
families.tcn=g('Synovial · talocalcaneonavicular complex','Talar head with navicular and anterior/middle calcaneal facets; plantar calcaneonavicular ligament supports the socket','Coupled foot pronation/supination','Spring ligament supports talar head; works with posterior subtalar and calcaneocuboid joint.','Plantar calcaneonavicular and surrounding capsuloligamentous tissue',['foot','ankleus'])
families.tn=g('Synovial · part of talocalcaneonavicular complex','Talar head and concave navicular','Coupled multiplanar midfoot movement','Controls midfoot adaptation with subtalar and calcaneocuboid joints.','Dorsal talonavicular, plantar calcaneonavicular and adjacent ligaments',['foot','ankleus'])
families.cc=g('Synovial · calcaneocuboid, modified saddle','Anterior calcaneus and posterior cuboid','Small glides and rotations within transverse tarsal complex','Lateral-column stability and coupled foot adaptation.','Bifurcate, dorsal and plantar calcaneocuboid ligaments; long plantar ligament',['foot','ankleus'])
families.chopart=g('Functional transverse tarsal (Chopart) complex','Talonavicular and calcaneocuboid articulations','Coupled multiplanar motion','Coordinates hindfoot/forefoot adaptation rather than acting as a single independent hinge.','Midtarsal ligaments including bifurcate and plantar structures',['foot','ankleus'])
families.midfoot=g('Synovial · plane, variable joint communications','Named adjacent tarsal bones','Small glides','Maintains transverse and longitudinal foot arches while adapting to load.','Dorsal, plantar and interosseous tarsal ligaments',['foot','synovial'])
families.tmt=g('Synovial · plane (Lisfranc complex)','Metatarsal bases with cuneiforms and cuboid; exact contacts vary by ray','Limited glides, more mobile medial and lateral rays','Second metatarsal base is recessed between cuneiforms; plantar and interosseous ligaments aid stability.','Tarsometatarsal ligaments including Lisfranc ligament complex',['foot','synovial'],'Lisfranc injury and midfoot osteoarthritis.')
families.imt=g('Synovial · plane','Adjacent metatarsal bases (principally rays 2–5)','Small glides','Intermetatarsal connections help maintain forefoot alignment.','Dorsal, plantar and interosseous metatarsal ligaments',['foot','synovial'])
families.mtp=g('Synovial · condyloid','Metatarsal head and proximal phalanx base','Flexion/extension and limited abduction/adduction','Hallux extension contributes to push-off and plantar fascia tension; plantar plate supports joint stability.','Collateral ligaments, plantar plates and deep transverse metatarsal ligaments',['foot','footus','movement'])
export function jointFamily(target){
 const n=target.name.toLowerCase(),id=target.id
 if(n.includes('suture'))return 'suture'
 if(n.includes('synchondrosis')&&target.region==='head')return 'spheno'
 if(n.includes('gomphos'))return 'tooth'
 if(n.includes('temporomandibular'))return 'tmj'
 if(n.includes('incudo'))return 'ossicles'
 if(n.includes('atlanto-occipital'))return 'ao'
 if(n.includes('atlantoaxial'))return 'aa'
 if(n.includes('zygapoph'))return 'facet'
 if(n.includes('uncovertebral'))return 'uncovertebral'
 if(n.includes('intervertebral')||n.includes('lumbosacral'))return 'disc'
 if(n.includes('coccygeal'))return 'sacrococcygeal'
 if(n.includes('head of rib'))return 'ribhead'
 if(n.includes('costotransverse'))return 'costotransverse'
 if(n.includes('costochondral'))return 'costochondral'
 if(n.includes('sternocostal'))return 'sternocostal'
 if(n.includes('interchondral'))return 'interchondral'
 if(n.includes('manubriosternal'))return 'manubrio'
 if(n.includes('xiphisternal'))return 'xiphi'
 if(n.includes('sternoclavicular'))return 'sc'
 if(n.includes('acromioclavicular'))return 'ac'
 if(n.includes('glenohumeral'))return 'gh'
 if(n.includes('radioulnar'))return 'ru'
 if(n.includes('elbow')||n.includes('humeroulnar')||n.includes('humeroradial'))return 'elbow'
 if(n.includes('radiocarpal'))return 'rc'
 if(n.includes('midcarpal'))return 'midcarpal'
 if(n.includes('intercarpal')||n.includes('pisotriquetral'))return 'intercarpal'
 if(id==='A321')return 'thumbcmc'
 if(n.includes('carpometacarpal'))return 'cmc'
 if(n.includes('intermetacarpal'))return 'imc'
 if(n.includes('metacarpophalangeal'))return 'mcp'
 if(n.includes('interphalangeal'))return 'ip'
 if(n.includes('sacroiliac'))return 'si'
 if(n.includes('pubic symphysis'))return 'pubic'
 if(n==='hip joint')return 'hip'
 if(n.includes('patellofemoral'))return 'pf'
 if(n.includes('knee')||n.includes('tibiofemoral'))return 'tf'
 if(n.includes('proximal tibiofibular'))return 'proxTF'
 if(n.includes('distal tibiofibular'))return 'distalTF'
 if(n.includes('talocrural'))return 'tc'
 if(n.includes('subtalar'))return 'st'
 if(n.includes('talocalcaneonavicular'))return 'tcn'
 if(n.includes('talonavicular'))return 'tn'
 if(n.includes('calcaneocuboid'))return 'cc'
 if(n.includes('transverse tarsal'))return 'chopart'
 if(n.includes('tarsometatarsal'))return 'tmt'
 if(n.includes('intermetatarsal'))return 'imt'
 if(n.includes('metatarsophalangeal'))return 'mtp'
 if(target.region==='foot')return 'midfoot'
 return null
}
export function jointAcademic(t){
 const f=jointFamily(t),guide=families[f]
 return guide?{...guide,family:f,shared:true}:{classification:'Classification awaiting review',refs:REGION_REFS[t.region]||['classification'],shared:false}
}
