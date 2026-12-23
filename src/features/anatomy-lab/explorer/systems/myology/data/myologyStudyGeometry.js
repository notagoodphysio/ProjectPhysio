// Study-only pin interchange and geometric clipping controls.
// These records intentionally never enter the verified landmark workspace.
export const PIN_SCHEMA = 'notagoodphysio-myology-study-pins-v1'
export const PIN_LIMIT = 100
export const PIN_KINDS = Object.freeze({
  surface:'Surface observation',
  origin:'Origin candidate',
  insertion:'Insertion candidate',
  belly:'Muscle belly candidate',
  junction:'Musculotendinous region candidate',
  other:'Other study note',
})
export const SECTION_AXES = Object.freeze({transverse:'y',sagittal:'x',coronal:'z'})
export const DEFAULT_SECTION = Object.freeze({enabled:true,plane:'transverse',position:50,flipped:false})
export function normalizeWeights(value) {
  if (!Array.isArray(value)||value.length!==3||value.some(n=>!Number.isFinite(n)||n< -1e-5||n>1+1e-5)) return null
  if(Math.abs(value.reduce((a,b)=>a+b,0)-1)>1e-5)return null
  const clamped=value.map(n=>Math.max(0,Math.min(1,n)))
  const sum=clamped.reduce((a,b)=>a+b,0)
  return clamped.map(n=>n/sum)
}
export function planeParameters(section,bounds) {
  if(!section?.enabled)return null
  const axis=SECTION_AXES[section.plane]
  if(!axis||!Number.isFinite(section.position)||section.position<0||section.position>100)return null
  const min=bounds.min[axis],max=bounds.max[axis]
  if(!Number.isFinite(min)||!Number.isFinite(max)||min>max)return null
  const pad=Math.max((max-min)*.02,.00001)
  const coordinate=min-pad+(max-min+2*pad)*section.position/100
  const sign=section.flipped?-1:1
  const normal=[0,0,0];normal['xyz'.indexOf(axis)]=sign
  return {normal,constant:-coordinate*sign}
}
export function pinExport(pins,asset) {
  return {schema:PIN_SCHEMA,system:'myology',assetId:asset.id,assetVersion:asset.version,
    publicationApproved:false,createdAt:new Date().toISOString(),pins}
}
export function validatePinFile(data,asset,validIds) {
  if(data?.schema!==PIN_SCHEMA||data.system!=='myology'||data.assetId!==asset.id||data.assetVersion!==asset.version||data.publicationApproved!==false)
    throw Error('Study file does not match this model version.')
  if(!Array.isArray(data.pins)||data.pins.length>PIN_LIMIT)throw Error('Invalid pin collection (maximum '+PIN_LIMIT+').')
  const ids=new Set()
  return data.pins.map(p=>{
    const weights=normalizeWeights(p?.weights)
    if(!p||typeof p.id!=='string'||!/^p[0-9a-z-]{1,80}$/.test(p.id)||ids.has(p.id)||!validIds.has(p.structureId)
      ||!Object.hasOwn(PIN_KINDS,p.kind)||typeof p.label!=='string'||p.label.trim().length<1||p.label.length>100
      ||!Number.isSafeInteger(p.meshIndex)||p.meshIndex<0||p.meshIndex>10000
      ||!Number.isSafeInteger(p.faceIndex)||p.faceIndex<0||!weights||p.status!=='unverified-study-pin')throw Error('Invalid or duplicate study pin.')
    ids.add(p.id)
    return {id:p.id,structureId:p.structureId,meshIndex:p.meshIndex,faceIndex:p.faceIndex,weights,kind:p.kind,label:p.label.trim(),status:'unverified-study-pin'}
  })
}

export function mergeStudyPins(current,incoming){
  const map=new Map(current.map(p=>[p.id,p]))
  for(const p of incoming){
    const old=map.get(p.id)
    if(old&&(['structureId','meshIndex','faceIndex','kind','label','status'].some(k=>old[k]!==p[k])||
      old.weights.some((w,i)=>Math.abs(w-p.weights[i])>1e-8)))throw Error('A pin ID conflicts with this session. No pins imported.')
    map.set(p.id,p)
  }
  if(map.size>PIN_LIMIT)throw Error('Pin limit exceeded.')
  return [...map.values()]
}
