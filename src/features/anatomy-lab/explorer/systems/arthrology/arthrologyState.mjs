export const TISSUES = [
  {id:'bones',label:'Bones & hard tissue',color:'#e8ddca'},
  {id:'ligaments',label:'Ligaments & associated tissue',color:'#b891e1'},
  {id:'cartilage',label:'Cartilage',color:'#6bd2c8'},
  {id:'capsules',label:'Joint capsules',color:'#8babef'},
  {id:'discs',label:'Discs, menisci & labra',color:'#e8b76b'},
  {id:'bursae',label:'Bursae',color:'#df90bd'},
  {id:'tendons',label:'Tendons & sheaths',color:'#b5c98c'},
  {id:'other',label:'Other joint structures',color:'#d5a596'},
]
export const DEFAULT_LAYERS = ['bones','ligaments','cartilage','capsules','discs','other']
export const COMPACT_QUERY = '(max-width:1000px), (max-width:1199px) and (max-height:500px)'
export const tissueFor = id => TISSUES.find(t => t.id===id)
const normalize = s => String(s??'').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
export function displayName(r){
 if(!r)return ''
 let name=r.nodeName.replace(/_[lr]$/,'').replaceAll('_',' ').replace(/\b([ctls])(\d+)\b/gi,(_,a,b)=>a.toUpperCase()+b)
 name=name.charAt(0).toUpperCase()+name.slice(1)
 return name+(r.side==='L'?' · Left':r.side==='R'?' · Right':'')
}
export function inScope(r,region,side){
 return (region==='all'||r.regions.includes(region))&&(side==='both'||r.side===side||r.side==='unspecified')
}
export function searchRecords(records,{region='all',side='both',tissue='all',query=''}={}){
 const words=normalize(query).split(' ').filter(Boolean)
 return records.filter(r=>inScope(r,region,side)&&(tissue==='all'||r.tissue===tissue)&&words.every(w=>normalize([displayName(r),r.sourceName,tissueFor(r.tissue)?.label,r.targetEvidence].join(' ')).includes(w)))
   .sort((a,b)=>displayName(a).localeCompare(displayName(b),undefined,{numeric:true}))
}
export function visibleRecords(records,{region,side,layers,hidden,isolated}){
 return records.filter(r=>inScope(r,region,side)&&layers.includes(r.tissue)&&!hidden.has(r.id)&&(!isolated||isolated===r.id))
}
export function requiredAssets(records,visibleIds){
 return [...new Set(records.filter(r=>visibleIds.has(r.id)).map(r=>r.asset))]
}
export function regionBounds(catalog,region,side='both'){
 if(region==='all')return catalog.bodyBounds
 const r=catalog.regions.find(x=>x.id===region)
 if(!r)return catalog.bodyBounds
 const [a,b]=r.rightBounds
 if(!r.paired||side==='R')return [a,b]
 if(side==='L')return [[-b[0],a[1],a[2]],[-a[0],b[1],b[2]]]
 return [[a[0],a[1],a[2]],[-a[0],b[1],b[2]]]
}
export function quizQuestion(rows,previous,random=Math.random){
 const distinct=new Map()
 for(const r of rows)distinct.set(displayName(r),r)
 const pool=[...distinct.values()]
 if(pool.length<2)return null
 const available=pool.filter(r=>r.id!==previous)
 const target=available[Math.floor(random()*available.length)]
 const distractors=pool.filter(r=>r.id!==target.id)
 const choices=[target]
 while(choices.length<Math.min(4,pool.length)){
  choices.push(...distractors.splice(Math.floor(random()*distractors.length),1))
 }
 for(let i=choices.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[choices[i],choices[j]]=[choices[j],choices[i]]}
 return {targetId:target.id,choices:choices.map(r=>({id:r.id,label:displayName(r)}))}
}
export function selectionScope(row,region,side,layers){
 return {region:region==='all'||row.regions.includes(region)?region:'all',side:row.side==='unspecified'||side==='both'||row.side===side?side:row.side,layers:layers.includes(row.tissue)?layers:[...layers,row.tissue]}
}
