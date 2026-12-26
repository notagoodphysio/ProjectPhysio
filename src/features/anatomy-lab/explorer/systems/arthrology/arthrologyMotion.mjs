// Rigid bone teaching demonstrations with approximate model-space pivot markers.
// Neither pivot nor axis is a measured anatomical joint centre or physiological ROM.
import {Matrix4,Vector3} from 'three'
const fixed=(...names)=>names
const hand=r=>/(_bone|_hand)$/.test(r)&&(/metacarpal|phalanx|scaphoid|lunate|triquetrum|pisiform|trapezium|trapezoid|capitate|hamate/.test(r))
const foot=r=>/talus|calcaneus|navicular_bone|cuboid_bone|cuneiform_bone|metatarsal_bone|phalanx.*_foot|sesamoid_bones_of_foot/.test(r)
export const MOTIONS=[
 {id:'gh-abd',label:'Shoulder abduction',region:'shoulder',fixed:fixed('scapula','clavicle'),moving:r=>r==='humerus',pivot:[-.164,1.379,-.026],axis:[0,0,-1],mirrorAxis:true,max:75,plane:'Frontal plane · approximately AP axis',note:'Scapula is fixed; arm elevation normally includes scapulothoracic motion.'},
 {id:'gh-flex',label:'Shoulder flexion',region:'shoulder',fixed:fixed('scapula','clavicle'),moving:r=>r==='humerus',pivot:[-.164,1.379,-.026],axis:[-1,0,0],max:80,plane:'Sagittal plane · approximately mediolateral axis',note:'Humeral rotation only; scapular motion and humeral head translation are not simulated.'},
 {id:'elbow-flex',label:'Elbow flexion',region:'elbow',fixed:fixed('humerus'),moving:r=>['radius','ulna'].includes(r),pivot:[-.220,1.101,-.037],axis:[-1,0,0],max:100,plane:'Sagittal plane · approximately mediolateral axis',note:'Radius and ulna rotate as a rigid group; carrying angle and coupled forearm motion are not modelled.'},
 {id:'wrist-flex',label:'Wrist flexion (hand as a unit)',region:'wrist',fixed:fixed('radius','ulna'),moving:hand,pivot:[-.261,.858,.018],axis:[-1,0,0],max:45,plane:'Approximate sagittal-plane rotation',note:'All hand bones move together; radiocarpal and midcarpal motion are not separated.'},
 {id:'hip-flex',label:'Hip flexion',region:'hip',fixed:fixed('hip_bone'),moving:r=>r==='femur',pivot:[-.090,.863,-.007],axis:[-1,0,0],max:80,plane:'Sagittal plane · approximately mediolateral axis',note:'Pelvis is fixed. Normal hip motion includes translation and pelvis/spine interaction.'},
 {id:'hip-abd',label:'Hip abduction',region:'hip',fixed:fixed('hip_bone'),moving:r=>r==='femur',pivot:[-.090,.863,-.007],axis:[0,0,-1],mirrorAxis:true,max:40,plane:'Frontal plane · approximately AP axis',note:'Single-plane teaching rotation; pelvic obliquity is not represented.'},
 {id:'knee-flex',label:'Knee flexion',region:'knee',fixed:fixed('femur'),moving:r=>['tibia','fibula'].includes(r),pivot:[-.079,.434,-.031],axis:[1,0,0],max:95,plane:'Sagittal plane · approximately mediolateral axis',note:'Fixed-axis tibial rotation only. No patellar tracking, screw-home rotation, meniscal motion or ligament strain.'},
 {id:'ankle-df',label:'Ankle dorsiflexion (foot as a unit)',region:'ankle',fixed:fixed('tibia','fibula'),moving:foot,pivot:[-.075,.082,-.036],axis:[-1,0,0],max:20,plane:'Sagittal plane · approximate talocrural axis',note:'Foot is rigid; talar glide, syndesmotic motion and subtalar motion are omitted.'},
]
export function motionTransform(pivot,axis,angle){
 const p=new Vector3(...pivot),r=new Matrix4().makeRotationAxis(new Vector3(...axis).normalize(),angle*Math.PI/180)
 return new Matrix4().makeTranslation(p.x,p.y,p.z).multiply(r).multiply(new Matrix4().makeTranslation(-p.x,-p.y,-p.z))
}
export function motionScene(def,side,records){
 if(!def)return null
 const s=side==='L'?'L':'R',mirror=s==='L',base=r=>r.nodeName.replace(/_[lr]$/,'')
 const movingIds=records.filter(r=>r.tissue==='bones'&&r.side===s&&def.moving(base(r))).map(r=>r.id)
 const fixedIds=records.filter(r=>r.tissue==='bones'&&r.side===s&&def.fixed.includes(base(r))).map(r=>r.id)
 const pivot=[def.pivot[0]*(mirror?-1:1),...def.pivot.slice(1)],axis=def.axis.map(v=>v*(mirror&&def.mirrorAxis?-1:1))
 const ids=new Set([...fixedIds,...movingIds]),movingSet=new Set(movingIds)
 // Camera includes every corner of original and transformed AABBs through the sweep.
 const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity]
 for(let i=0;i<=10;i++){
  const transform=motionTransform(pivot,axis,def.max*i/10)
  for(const r of records)if(ids.has(r.id)){
   const [a,b]=r.bounds
   for(const x of [a[0],b[0]])for(const y of [a[1],b[1]])for(const z of [a[2],b[2]]){
    const p=new Vector3(x,y,z);if(movingSet.has(r.id))p.applyMatrix4(transform)
    p.toArray().forEach((v,j)=>{min[j]=Math.min(min[j],v);max[j]=Math.max(max[j],v)})
   }
  }
 }
 return {ids,movingSet,pivot,axis,bounds:[min,max],side:s}
}
