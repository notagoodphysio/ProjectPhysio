export const ALL='all'
export const compactQuery='(max-width: 1000px), (max-width: 1199px) and (max-height: 500px)'
export const displayName=r=>r?r.label+(r.side==='left'?' · Left':r.side==='right'?' · Right':''):''
export const groupFiles=(data,scope,group)=>scope==='body'?[data.body.file]:data.brain.chunks.filter(c=>group===ALL||c.group===group).map(c=>c.file)
export const groups=(data,scope)=>[...new Set(data.records.filter(r=>r.geometry===scope).map(r=>r.group))]
export const recordsFor=(data,scope,files)=>data.records.filter(r=>r.geometry===scope&&files.includes(r.assetFile))
export function searchRecords(data,scope,query,group,side){
 const q=query.toLowerCase().trim().replace(/[_-]+/g,' ')
 return data.records.filter(r=>r.geometry===scope&&(group===ALL||r.group===group)&&(!side||r.side===side)&&(!q||[r.label,r.meshName,r.group,r.side,r.region].join(' ').toLowerCase().replace(/[_-]+/g,' ').includes(q)))
}
export function quizFor(rows,previous=null,random=Math.random){
 const options=[...new Map(rows.map(r=>[displayName(r),r])).values()]
 if(options.length<2)return null
 const eligible=options.filter(r=>r.id!==previous),pool=eligible.length?eligible:options
 const target=pool[Math.floor(random()*pool.length)]
 const others=options.filter(r=>r.id!==target.id)
 for(let i=others.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[others[i],others[j]]=[others[j],others[i]]}
 const choices=[target,...others.slice(0,3)]
 for(let i=choices.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[choices[i],choices[j]]=[choices[j],choices[i]]}
 return {targetId:target.id,choices:choices.map(r=>({id:r.id,label:displayName(r)}))}
}
export function visibility(rows,hidden,isolated,group){
 return new Set(rows.filter(r=>!hidden.has(r.id)&&(!isolated||r.id===isolated)&&(group===ALL||r.group===group)).map(r=>r.id))
}
