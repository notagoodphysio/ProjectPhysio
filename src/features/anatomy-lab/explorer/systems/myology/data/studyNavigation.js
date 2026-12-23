// Select existing, provisional academic links only. No inferred geometry identities.
export function linkedMeshes(records, links, academicIds, {region='',side=''}={}) {
  const ids=new Set(academicIds)
  return records.filter(r=>{
    const link=links[r.id]
    return link?.status==='draft-link' && ids.has(link.recordId)
      && (!region||r.region===region) && (!side||r.side===side)
  }).map(r=>r.id)
}
export function matchSummary(records, field, query, region='') {
  if(!['action','innervation','bloodSupply'].includes(field))return []
  const q=String(query??'').trim().toLowerCase()
  if(!q)return []
  return records.filter(r=>(!region||r.region===region)&&String(r[field]??'').toLowerCase().includes(q))
}
export function representGroup(ids, currentId) {
  const unique=[...new Set(ids)]
  return {ids:unique,selectedId: unique.includes(currentId)?currentId:unique.length===1?unique[0]:null}
}
