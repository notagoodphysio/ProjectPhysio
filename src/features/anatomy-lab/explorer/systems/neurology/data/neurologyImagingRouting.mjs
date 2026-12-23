// A regional educational index, not registration of an MRI to a 3D mesh.
export const regions=[
 ['brain','Brain'],
 ['spine','Spinal cord & roots (all levels)'],
 ['cervical','Cervical spine'],
 ['thoracic','Thoracic spine'],
 ['lumbar','Lumbar spine / cauda equina'],
 ['cranial','Cranial nerves / orbits'],
 ['upper','Brachial plexus / upper limb'],
 ['lower','Lumbosacral plexus / lower limb'],
 ['other','Trunk / other nerves']
]
export function regionFor(row){
 if(!row)return 'brain'
 const label=(row.label||'').toLowerCase()
 if(label==='optic nerve'||label==='optic nerve ii')return 'cranial'
 if(row.geometry==='brain')return 'brain'
 if(/cauda equina/.test(label))return 'lumbar'
 if(/spinal cord|spinal ganglion|root of spinal nerve/.test(label)||row.group==='Spinal roots and ganglia')return 'spine'
 if(row.group==='Central and associated structures')return 'brain'
 if(row.group==='Cranial nerves and branches')return 'cranial'
 if(row.group==='Brachial plexus and upper limb')return 'upper'
 if(row.group==='Lumbosacral and lower limb nerves'||row.group==='Abdominal and pelvic nerves')return 'lower'
 if(row.group==='Thoracic nerves')return 'thoracic'
 return 'other'
}
export function examplesFor(rows,region,sequence='all'){
 const allowed=region==='spine'?['cervical','thoracic','lumbar']:[region]
 return rows.filter(x=>allowed.includes(x.region)&&(sequence==='all'||x.sequences.includes(sequence)))
}
export function preferredExample(rows,region,row){
 const label=(row?.label||'').toLowerCase()
 if(region==='upper'&&label.includes('ulnar'))return rows.find(x=>x.id==='ulnar-neurography')||rows[0]
 return rows[0]
}
