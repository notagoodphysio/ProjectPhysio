import catalog from './muscleAcademicCatalog.json' with {type:'json'}
function freeze(v){if(v&&typeof v==='object'&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v)}return v}
export const ACADEMIC_MUSCLES=freeze(catalog.records)
export const MESH_ACADEMIC_LINKS=freeze(catalog.meshLinks)
const byId=new Map(ACADEMIC_MUSCLES.map(r=>[r.id,r]))
export const getAcademicMuscle=id=>byId.get(id)||null
export const getMuscleStudy=meshId=>{
  const link=MESH_ACADEMIC_LINKS[meshId]||null
  return {link,record:link?.recordId?getAcademicMuscle(link.recordId):null}
}
export const ACADEMIC_COVERAGE=freeze({
  records:ACADEMIC_MUSCLES.length,
  linked:Object.values(MESH_ACADEMIC_LINKS).filter(l=>l.status==='draft-link').length,
  supporting:Object.values(MESH_ACADEMIC_LINKS).filter(l=>l.status==='supporting').length,
  unresolved:Object.values(MESH_ACADEMIC_LINKS).filter(l=>l.status==='unresolved').length,
  clinicalNotes:ACADEMIC_MUSCLES.filter(r=>r.clinicalNote).length
})
export function searchAcademicMuscles(q='',region=''){
  const needle=String(q).trim().toLowerCase()
  return ACADEMIC_MUSCLES.filter(r=>(!region||r.region===region)&&(!needle||[r.name,r.action,r.innervation,r.origin,r.insertion].some(v=>v.toLowerCase().includes(needle))))
}
export function getDraftLayer(record){
  if(!record) return 'unclassified'
  const {link,record:academic}=getMuscleStudy(record.id)
  return academic?.layer||(link?.status==='supporting'?'supporting':'unclassified')
}
const fields=[
  ['origin','Origin'],['insertion','Insertion'],['action','Action'],
  ['innervation','Innervation'],['bloodSupply','Blood supply']
]
export function createMuscleQuiz(record){
  if(!record||!byId.has(record.id))return []
  const pool=[...ACADEMIC_MUSCLES.filter(r=>r.region===record.region&&r.id!==record.id),...ACADEMIC_MUSCLES.filter(r=>r.region!==record.region)]
  return fields.map(([key,label],index)=>{
    // Questions explicitly ask for the entry in this draft summary, not a clinical diagnosis.
    const answer=record[key]
    const distractors=[...new Set(pool.map(r=>r[key]).filter(v=>v!==answer))].slice(0,3)
    if(distractors.length!==3)return null
    const options=[...distractors]; const correct=(index+record.name.length)%4;options.splice(correct,0,answer)
    return {id:record.id+'-'+key,prompt:'Which '+label.toLowerCase()+' statement matches the study record for '+record.name+'?',options,correct,explanation:label+': '+answer}
  }).filter(Boolean)
}
