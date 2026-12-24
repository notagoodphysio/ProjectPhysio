// Educational display palette, not tissue colour, innervation, tract tracing,
// or a claim that separate source meshes are anatomically connected.
// Based on the existing atlas's source group and exact source label.
export const COLOR_MODES=Object.freeze([
 {id:'family',label:'Nerve families',description:'Separate named nerve families and brain atlas groups.'},
 {id:'group',label:'Atlas groups',description:'One colour for each broad atlas group.'},
 {id:'neutral',label:'Neutral',description:'One uniform anatomy colour per atlas.'}
])
const entry=(key,label,hex)=>Object.freeze({key,label,hex})
const GROUP=Object.freeze({
 'Central and associated structures':entry('central','Central & associated structures','#BCA5F5'),
 'Cranial nerves and branches':entry('cranial','Cranial nerves & branches','#FFB46F'),
 'Spinal roots and ganglia':entry('spinal','Spinal roots & ganglia','#F8D96F'),
 'Brachial plexus and upper limb':entry('upper','Brachial plexus & upper limb','#4DDDB8'),
 'Lumbosacral and lower limb nerves':entry('lower','Lumbosacral & lower limb','#61BFFF'),
 'Autonomic nerves':entry('autonomic','Autonomic nerves','#F094CB'),
 'Abdominal and pelvic nerves':entry('abdom','Abdominal & pelvic nerves','#C4ED7D'),
 'Thoracic nerves':entry('thoracic','Thoracic nerves','#FF8276'),
 'Cortical regions':entry('cortex','Cortical regions','#F5A18C'),
 'White matter and tracts':entry('white','White matter & tracts','#F1D677'),
 'Deep nuclei and diencephalon':entry('deep','Deep nuclei & diencephalon','#BEA0FB'),
 'Ventricles and associated structures':entry('ventricles','Ventricles & associated structures','#64C8FF'),
 'Brainstem regions':entry('stem','Brainstem regions','#46DDBA'),
 'Cerebellar source subdivisions':entry('cerebellum','Cerebellar subdivisions','#F18BCD'),
 'Other brain and associated structures':entry('brain-other','Other brain & associated structures','#C9ED85'),
 'Surface sulci':entry('sulci','Surface sulci','#94B4E9'),
 'Head and neck context':entry('context','Head & neck context','#9B9DA7')
})
const FAMILY=new Map()
const put=(group,key,label,hex,names)=>{
 const info=entry(key,label,hex)
 for(const name of names.split('|')) {
  const k=group+'|'+name.toLowerCase()
  if(FAMILY.has(k))throw Error('Duplicate colour identity: '+k)
  FAMILY.set(k,info)
 }
}
const U='Brachial plexus and upper limb',L='Lumbosacral and lower limb nerves',C='Cranial nerves and branches'
// Explicit labels only; ambiguous communicating branches / unlisted branches
// retain their source group's colour instead of being assigned a parent nerve.
put(U,'plexus','Brachial plexus roots, trunks, divisions & cord','#F8D35F','Roots of brachial plexus|Inferior trunk of brachial plexus|Middle trunk of brachial plexus|Superior trunk of brachial plexus|Anterior division of inferior trunk of brachial plexus|Anterior division of middle trunk of brachial plexus|Anterior division of superior trunk of brachial plexus|Posterior division of inferior trunk of brachial plexus|Posterior division of middle trunk of brachial plexus|Posterior division of superior trunk of brachial plexus|Posterior cord of brachial plexus')
put(U,'median','Median nerve & named branches','#45E5AF','Median nerve|Anterior interosseous nerve of forearm|Common palmar digital branches of median nerve|Muscular branches of median nerve|Palmar branch of median nerve|Proper palmar digital branches of median nerve')
put(U,'ulnar','Ulnar nerve & named branches','#F78ECF','Ulnar nerve|Common palmar digital branches of ulnar nerve|Deep branch of ulnar nerve|Dorsal branch of ulnar nerve|Dorsal digital branches of ulnar nerve|Muscular branches of ulnar nerve|Palmar branch of ulnar nerve|Proper palmar digital branches of ulnar nerve|Superficial branch of ulnar nerve')
put(U,'radial','Radial nerve & named branches','#55B9FF','Radial nerve|Deep branch of radial nerve|Dorsal digital branches of radial nerve|Inferior lateral brachial cutaneous nerve|Muscular branches of radial nerve|Posterior antebrachial cutaneous nerve|Posterior interosseous nerve of forearm|Superficial branch of radial nerve')
put(U,'axillary','Axillary nerve & named branches','#C7A5FF','Axillary nerve|Muscular branches of axillary nerve|Superior lateral brachial cutaneous nerve')
put(U,'musculocutaneous','Musculocutaneous / lateral forearm cutaneous','#FF8070','Musculocutaneous nerve|Lateral antebrachial cutaneous nerve')
put(U,'medial-cutaneous','Medial arm & forearm cutaneous nerves','#C5EB78','Medial antebrachial cutaneous nerve|Anterior branch of medial antebrachial cutaneous nerve|Posterior branch of medial antebrachial cutaneous nerve|Medial brachial cutaneous nerve')
put(U,'shoulder','Scapular, pectoral & shoulder branches','#FFA35B','Dorsal scapular nerve|Inferior subscapular nerve|Lateral pectoral nerve|Long thoracic nerve|Medial pectoral nerve|Subclavian nerve|Superior subscapular nerve|Suprascapular nerve|Thoracodorsal nerve')
put(U,'median-ulnar-comm','Median–ulnar communicating branch','#B8CCD9','Communicating branch of median nerve with ulnar nerve')
put(L,'sciatic','Sciatic nerve','#F8D35F','Sciatic nerve')
put(L,'tibial','Tibial & plantar nerves','#45E5AF','Tibial nerve|Lateral plantar nerve|Medial plantar nerve|Common plantar digital branches of lateral plantar nerve|Common plantar digital branches of medial plantar nerve|Proper plantar digital branches of lateral plantar nerve|Proper plantar digital branches of medial plantar nerve')
put(L,'fibular','Common, deep & superficial fibular nerves','#55B9FF','Common fibular nerve|Deep fibular nerve|Superficial fibular nerve|Dorsal digital branches of deep fibular nerve|Dorsal digital branches of superficial fibular nerve|Intermediate dorsal cutaneous nerve of foot|Medial dorsal cutaneous nerve of foot|Muscular branches of deep fibular nerve')
put(L,'femoral','Femoral / saphenous nerves','#FF8070','Femoral nerve|Anterior cutaneous branches of femoral nerve|Saphenous nerve|Infrapatellar branch of saphenous nerve|Medial crural cutaneous branches of saphenous nerve')
put(L,'obturator','Obturator nerve & named branches','#C7A5FF','Obturator nerve|Anterior branch of obturator nerve|Posterior branch of obturator nerve')
put(L,'thigh-cutaneous','Lateral & posterior thigh cutaneous nerves','#C5EB78','Lateral femoral cutaneous nerve|Posterior femoral cutaneous nerve|Anterior root of posterior femoral cutaneous nerve|Posterior root of posterior femoral cutaneous nerve')
put(L,'sural','Sural / related named branches','#F78ECF','Sural nerve|Medial sural cutaneous nerve|Sural communicating branch of common fibular nerve')
put(L,'deep-hip','Gluteal & deep hip branches','#FFA35B','Superior gluteal nerve|Nerve to piriformis muscle|Nerve to quadratus femoris muscle')
put(L,'pudendal','Pudendal nerve','#B8CCD9','Pudendal nerve')
put(C,'cn-i','CN I · Olfactory','#C5EB78','Olfactory nerve I')
put(C,'cn-ii','CN II · Optic','#55B9FF','Optic nerve II')
put(C,'cn-iii','CN III · Oculomotor','#C7A5FF','Oculomotor nerve III')
put(C,'cn-iv','CN IV · Trochlear','#FFA35B','Trochlear nerve IV')
put(C,'cn-v','CN V · Trigeminal & named divisions/branches','#45E5AF','Trigeminal nerve V|Sensory root of trigeminal nerve|Motor root of trigeminal nerve|Ophthalmic nerve|Maxillary nerve|Meningeal branch of maxillary nerve|Anterior division of mandibular nerve|Posterior division of mandibular nerve|Buccal nerve|Inferior alveolar nerve|Mental nerve|Lingual nerve|Nerve to mylohyoid muscle')
put(C,'cn-vi','CN VI · Abducens','#F8D35F','Abducens nerve VI')
put(C,'cn-vii','CN VII · Facial','#FF8070','Facial nerve VII')
put(C,'cn-viii','CN VIII · Vestibulocochlear','#A9A7EF','Vestibulocochlear nerve VIII|Vestibular nerve|Cochlear nerve')
put(C,'cn-ix','CN IX · Glossopharyngeal','#F78ECF','Glossopharyngeal nerve IX')
put(C,'cn-x','CN X · Vagus','#A5D79C','Vagus nerve X')
put(C,'cn-xi','CN XI · Accessory','#9EDFE7','Accessory nerve XI')
put(C,'cn-xii','CN XII · Hypoglossal','#FFDFB5','Hypoglossal nerve XII')
const neutralBody=entry('neutral-body','Uniform nerve colour','#E7CB93')
const neutralBrain=entry('neutral-brain','Uniform brain colour','#D9BBAA')
const unknown=entry('unclassified','Other source structures','#AEB5C5')
export const SELECTED_COLOR='#FFF7EA'
export const QUIZ_HIGHLIGHT='#F8DE83'
export function colorInfo(row,scheme='family'){
 if(scheme==='neutral')return row?.geometry==='brain'?neutralBrain:neutralBody
 if(scheme==='family'&&row?.geometry==='body'){
  const f=FAMILY.get(row.group+'|'+String(row.label??'').toLowerCase().trim())
  if(f)return f
 }
 return GROUP[row?.group]||unknown
}
// Legend and material resolve the exact same key from the same current source rows.
export function colorLegend(rows,scheme='family'){
 const out=new Map()
 for(const row of rows){
  const info=colorInfo(row,scheme),section=scheme==='neutral'?'Uniform anatomy':row.group||'Other source structures'
  if(!out.has(section))out.set(section,new Map())
  const items=out.get(section),previous=items.get(info.key)
  items.set(info.key,{...info,count:(previous?.count||0)+1})
 }
 return Array.from(out,([label,items])=>({label,items:[...items.values()].sort((a,b)=>a.label.localeCompare(b.label))})).sort((a,b)=>a.label.localeCompare(b.label))
}
export function materialStyle(row,{scheme='family',selected=false,quizTarget=false}={}){
 const hex=colorInfo(row,scheme).hex
 if(quizTarget)return {color:QUIZ_HIGHLIGHT,emissive:'#8B6522',emissiveIntensity:.22}
 if(selected)return {color:SELECTED_COLOR,emissive:'#BFA7F1',emissiveIntensity:.26}
 return {color:hex,emissive:scheme==='neutral'?'#000000':hex,emissiveIntensity:scheme==='neutral'?0:.13}
}
