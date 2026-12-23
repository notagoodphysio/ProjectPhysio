import {regions,regionFor} from './neurologyImagingRouting.mjs'
export const ctRegions=[['all','All CT references'],...regions]
export function ctForRegion(rows,region,technique='all'){
 const primary=region==='spine'?['cervical','thoracic','lumbar']:[region]
 return rows.filter(x=>(region==='all'||primary.includes(x.region)||(region!=='spine'&&x.relatedRegions?.includes(region)))&&(technique==='all'||x.technique===technique))
}
export function initialCTRegion(row,rows){
 const region=regionFor(row)
 return ctForRegion(rows,region).length?region:'all'
}
export function ctPreference(rows,region,row){
 const label=(row?.label||'').toLowerCase()
 if(region==='upper'&&/brachial plexus|axillary|suprascapular/.test(label))
  return rows.find(x=>x.id==='ct-shoulder')||rows[0]
 return rows[0]
}
