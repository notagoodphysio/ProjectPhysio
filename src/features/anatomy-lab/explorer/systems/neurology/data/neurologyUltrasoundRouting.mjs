// Explicit ID mapping; no regex-based substitution or same-region default for a selected structure.
export function ultrasoundMapping(db,row){
 if(!row)return null
 const m=db.mapping[row.id]
 if(!m || m.label!==row.label || m.side!==row.side || m.geometry!==row.geometry)return null
 return m
}
export function ultrasoundOptions(db,row,mode='selected',region='all',plane='all'){
 const m=ultrasoundMapping(db,row)
 let options
 if(mode==='selected')options=m ? m.direct.map(id=>db.examples.find(x=>x.id===id)).filter(Boolean) : []
 else if(mode==='related')options=m ? m.related.map(id=>db.examples.find(x=>x.id===id)).filter(Boolean) : []
 else if(mode==='browse')options=db.examples.filter(x=>region==='all'||x.region===region)
 else return []
 return options.filter(x=>plane==='all'||x.plane===plane)
}
export function ultrasoundMatch(db,row,item){
 const m=ultrasoundMapping(db,row)
 return m?.direct.includes(item?.id)?'direct':m?.related.includes(item?.id)?'related':'browse'
}
