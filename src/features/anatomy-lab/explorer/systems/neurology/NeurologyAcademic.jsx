import {useEffect,useMemo,useRef,useState} from 'react'
import db from './data/neurologyAcademic.json'
import atlas from './data/neurologyCatalog.json'
import mri from './data/neurologyImaging.json'
import examples from './data/neurologyMRIExamples.json'
import ctExamples from './data/neurologyCTExamples.json'
import us from './data/neurologyUltrasound.json'
import {ultrasoundMapping,ultrasoundOptions,ultrasoundMatch} from './data/neurologyUltrasoundRouting.mjs'
import {ctRegions,ctForRegion,initialCTRegion,ctPreference} from './data/neurologyCTRouting.mjs'
import {regions,regionFor,examplesFor,preferredExample} from './data/neurologyImagingRouting.mjs'
import {pathways,cranial,dermatomes,myotomes,reflexes,clinicalTopics,questions} from './data/neurologyLessons.mjs'
import {displayName} from './neurologyState.mjs'
import {sliceShape,sliceRGBA} from './data/sliceMath.mjs'
const BASE=import.meta.env.BASE_URL+'models/anatomy/neurology/imaging/'
export const getNote=row=>row?db.notes[db.mapping[row.id]]:null
export function References({ids=[]}){
 const refs=[...new Map(ids.map(k=>db.sources[k]).filter(Boolean).map(r=>[r.url,r])).values()]
 return refs.length>0?<details className="neu-academic-refs"><summary>Reading references ({refs.length})</summary><ul>{refs.map(r=><li key={r.url}><a href={r.url} target="_blank" rel="noreferrer">{r.title}</a></li>)}</ul></details>:null
}
export function AcademicRecord({selected,mode='explore'}){
 const note=getNote(selected)
 if(!note)return null
 return <section className="neu-academic">
  <div className="neu-ac-title"><h4>Academic anatomy</h4><span>{note.review==='draft-study-summary'?'Study draft':'Source mapping limited'}</span></div>
  <dl className="neu-dl">
   {mode!=='clinical'&&<><div><dt>Type / origin</dt><dd>{note.type}</dd></div><div><dt>Course / anatomical relations</dt><dd>{note.relations}</dd></div><div><dt>Function and distribution</dt><dd>{note.function}</dd></div></>}
   {mode!=='function'&&<div><dt>Clinical study association</dt><dd>{note.clinical}</dd></div>}
  </dl>
  {note.review!=='draft-study-summary'&&<p className="neu-note">Regional or source-label context only. No verified subdivision-level anatomical mapping.</p>}
  <References ids={note.references}/>
 </section>
}
function AtlasJump({label,selected,onSelect}){
 const rows=useMemo(()=>atlas.records.filter(r=>r.label===label),[label])
 const prefer=rows.find(r=>r.id===selected?.id)||rows.find(r=>r.side===selected?.side)||rows.find(r=>r.side==='left')||rows[0]
 const [id,setId]=useState('')
 const current=rows.some(r=>r.id===id)?id:prefer?.id
 if(!rows.length)return null
 return <div className="neu-ac-jump">
  {rows.length>1&&<label className="neu-field">Atlas source<select value={current} onChange={e=>setId(e.target.value)}>{rows.map(r=><option key={r.id} value={r.id}>{displayName(r)} ({r.geometry==='brain'?'Brain':'Body'})</option>)}</select></label>}
  <button type="button" onClick={()=>onSelect(current)}>View {rows.length===1?displayName(rows[0]):'selected structure'} in 3D</button>
 </div>
}
function FunctionLab({selected,onSelect}){
 const [q,setQ]=useState('')
 const filtered=cranial.filter(r=>r.join(' ').toLowerCase().includes(q.toLowerCase().trim()))
 return <>
  <AcademicRecord selected={selected} mode="function"/>
  {!selected&&<p>Select a nerve or brain structure to see its origin, anatomical course and function.</p>}
  <h4>Cranial nerve study</h4><label className="neu-field">Search cranial nerves<input value={q} onChange={e=>setQ(e.target.value)} placeholder="Name, number or function"/></label>
  {filtered.map(([num,label,type,fn])=><details className="neu-ac-card" key={num}><summary><strong>{num} · {label.replace(/ [IVX]+$/,'')}</strong><small>{type}</small></summary><div className="neu-ac-content"><p>{fn}</p><AtlasJump label={label} selected={selected} onSelect={onSelect}/></div></details>)}
  {!filtered.length&&<p>No matching cranial nerves.</p>}
  <References ids={['cran','pns','cns','auto']}/>
 </>
}
function Pathways({selected,onSelect}){
 const [kind,setKind]=useState('all'),[id,setId]=useState(pathways[0].id),[step,setStep]=useState(0)
 const options=pathways.filter(p=>kind==='all'||p.kind===kind),p=options.find(v=>v.id===id)||options[0]
 const n=Math.min(step,p.steps.length-1),active=p.steps[n]
 return <>
  <h4>Neural pathways and plexuses</h4>
  <label className="neu-field">Category<select value={kind} onChange={e=>{setKind(e.target.value);setStep(0)}}><option value="all">All pathways</option>{[...new Set(pathways.map(p=>p.kind))].map(k=><option key={k}>{k}</option>)}</select></label>
  <label className="neu-field">Study pathway<select value={p.id} onChange={e=>{setId(e.target.value);setStep(0)}}>{options.map(v=><option key={v.id} value={v.id}>{v.title}</option>)}</select></label>
  <p>{p.summary}</p>
  <div className="neu-note">Conceptual schematic, not registered 3D tractography. Use the step controls or select a related source mesh.</div>
  <ol className="neu-path-list">{p.steps.map(([title,desc],i)=><li key={title}><button className="neu-path-step" aria-pressed={n===i} onClick={()=>setStep(i)}><span>{i+1}</span><strong>{title}</strong></button></li>)}</ol>
  <div className="neu-ac-card neu-ac-content"><h4>{active[0]}</h4><p>{active[1]}</p>{active[2]&&<AtlasJump key={active[2]} label={active[2]} selected={selected} onSelect={onSelect}/>}</div>
  <div className="neu-ac-pair"><button disabled={!n} onClick={()=>setStep(n-1)}>Previous</button><button className="neu-primary" disabled={n===p.steps.length-1} onClick={()=>setStep(n+1)}>Next step</button></div>
  <References ids={p.refs}/>
 </>
}
function ClinicalLab({selected,onSelect}){
 const [region,setRegion]=useState('all'),[query,setQuery]=useState('')
 const rows=clinicalTopics.filter(v=>(region==='all'||v.region===region)&&[v.title,v.finding,v.context].join(' ').toLowerCase().includes(query.toLowerCase().trim()))
 return <>
  <AcademicRecord selected={selected} mode="clinical"/>
  <h4>Clinical correlations</h4><p className="neu-note">Educational localisation concepts only, not a diagnostic or treatment tool.</p>
  <label className="neu-field">Region<select value={region} onChange={e=>setRegion(e.target.value)}><option value="all">All regions</option>{[...new Set(clinicalTopics.map(v=>v.region))].map(v=><option key={v}>{v}</option>)}</select></label>
  <label className="neu-field">Search clinical topics<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Nerve, finding, region"/></label>
  {rows.map(v=><details className="neu-ac-card" key={v.title}><summary><strong>{v.title}</strong><small>{v.region}</small></summary><div className="neu-ac-content"><h5>Possible anatomical association</h5><p>{v.finding}</p><h5>Localisation concept</h5><p>{v.context}</p>{v.target&&<AtlasJump label={v.target} selected={selected} onSelect={onSelect}/>}<References ids={v.refs}/></div></details>)}
  {!rows.length&&<p>No matching topics.</p>}
 </>
}
function SegmentLab({selected,onSelect}){
 const [tab,setTab]=useState('dermatomes'),[q,setQ]=useState(''),[region,setRegion]=useState('all')
 const records=tab==='dermatomes'?dermatomes:tab==='myotomes'?myotomes:reflexes
 const regionMatch=r=>region==='all'||(region==='cervical'?r[0].startsWith('C'):region==='thoracic'?r[0].startsWith('T'):r[0].startsWith('L')||r[0].startsWith('S'))
 const filtered=records.filter(r=>(tab==='reflexes'||regionMatch(r))&&r.join(' ').toLowerCase().includes(q.trim().toLowerCase()))
 return <>
  <h4>Spinal segment study</h4>
  <div className="neu-ac-tabs">{[['dermatomes','Dermatomes'],['myotomes','Myotomes'],['reflexes','Reflexes']].map(([id,label])=><button key={id} aria-pressed={tab===id} onClick={()=>{setTab(id);setQ('');setRegion('all')}}>{label}</button>)}</div>
  <p className="neu-note">{tab==='dermatomes'?'Approximate sensory landmarks, not exclusive territories or a registered skin map. C1 has no standard cutaneous dermatome.':tab==='myotomes'?'Selected key movements for study, based on the historical 2019 ISNCSCI reference. Muscles receive overlapping root contributions; consult current official standards for assessments.':'Common reflex root associations; response varies with clinical context.'}</p>
  {tab!=='reflexes'&&<div className="neu-ac-region-index" aria-label="Spinal region index">{[['all','All levels'],['cervical','Cervical'],['thoracic','Thoracic'],['lumbosacral','Lumbosacral']].map(([id,label])=><button key={id} aria-pressed={region===id} onClick={()=>setRegion(id)}>{label}</button>)}</div>}
  <label className="neu-field">Search level or {tab==='myotomes'?'movement':'region'}<input value={q} onChange={e=>setQ(e.target.value)} placeholder="e.g. C6 or L5"/></label>
  <div className="neu-ac-segments">{filtered.map(r=><div key={r[0]} className="neu-ac-card neu-ac-content"><div className="neu-segment-row"><strong>{r[0]}</strong><span>{r[1]}</span></div>{tab==='myotomes'&&<><p>{r[2]}</p><p>Related nerve: {r[3]}{r[0]==='L2'?' (iliacus component; psoas receives additional direct lumbar branches)':''}</p><AtlasJump label={r[3]} selected={selected} onSelect={onSelect}/></>}{tab==='reflexes'&&<><p>{r[2]}</p><AtlasJump label={r[2]} selected={selected} onSelect={onSelect}/></>}</div>)}</div>
  {!filtered.length&&<p>No matching levels.</p>}
  <References ids={['pns','exam','asia','asia2019']}/>
 </>
}
function MRISlices(){
 const [seq,setSeq]=useState(mri.assets[0]?.sequence||'T1'),[axis,setAxis]=useState(2),[index,setIndex]=useState(0),[volume,setVolume]=useState(null),[error,setError]=useState(''),[brightness,setBrightness]=useState(0),[contrast,setContrast]=useState(1)
 const asset=mri.assets.find(a=>a.sequence===seq),canvas=useRef()
 const shape=asset?sliceShape(asset.dimensions,axis):null
 const slice=shape?Math.min(index,shape.depth-1):0
 useEffect(()=>{
  let cancelled=false;const controller=new AbortController()
  setVolume(null);setError('')
  if(!asset)return
  setIndex(Math.floor(asset.dimensions[axis]/2))
  ;(async()=>{try{
   const r=await fetch(BASE+asset.file+'?v='+asset.sha256.slice(0,16),{signal:controller.signal})
   if(!r.ok)throw Error('Local MRI preview could not be loaded ('+r.status+')')
   const buffer=await r.arrayBuffer()
   if(buffer.byteLength!==asset.bytes)throw Error('Unexpected preview length.')
   if(!cancelled)setVolume({sequence:asset.sequence,data:new Uint8Array(buffer)})
  }catch(e){if(!cancelled)setError(e.message)}})()
  return()=>{cancelled=true;controller.abort()}
 },[asset])
 useEffect(()=>{
  if(!canvas.current||!asset||volume?.sequence!==seq)return
  const {rgba,w,h}=sliceRGBA(volume.data,asset.dimensions,axis,slice,brightness,contrast)
  const ctx=canvas.current.getContext('2d');if(!ctx)return
  canvas.current.width=w;canvas.current.height=h;ctx.putImageData(new ImageData(rgba,w,h),0,0)
 },[asset,volume,seq,axis,slice,brightness,contrast])
 return <>
  <div className="neu-ac-tabs">{['T1','T2'].map(x=><button aria-pressed={seq===x} key={x} onClick={()=>setSeq(x)}>{x} MRI</button>)}</div>
  {!asset?<div className="neu-note">No local {seq} preview was prepared. {mri.unavailable.find(x=>x.sequence===seq)?.reason||'See source atlas references.'}</div>:<>
   <p>Brain MRI from the local atlas. Display-only 8-bit preview, {asset.dimensions.join(' × ')} voxels. Intensity normalised; not diagnostic.</p>
   <label className="neu-field">Native volume axis<select value={axis} onChange={e=>{const a=Number(e.target.value);setAxis(a);setIndex(Math.floor(asset.dimensions[a]/2))}}>{[0,1,2].map(a=><option key={a} value={a}>Axis {a+1}</option>)}</select></label>
   <div className="neu-mri-preview" aria-label="Educational MRI slice">
    {error?<p role="alert">{error}</p>:volume?.sequence===seq?<canvas ref={canvas} aria-label={seq+' native axis '+(axis+1)+' slice '+(slice+1)} style={{aspectRatio:asset.spacing?(shape.w*asset.spacing[shape.horizontal])/(shape.h*asset.spacing[shape.vertical]):shape.w/shape.h}}/>:<p>Loading local MRI preview…</p>}
   </div>
   <label className="neu-field">Slice {slice+1} / {shape.depth}<input type="range" min="0" max={shape.depth-1} value={slice} onChange={e=>setIndex(Number(e.target.value))}/></label>
   <label className="neu-field">Brightness<input type="range" min="-100" max="100" value={brightness} onChange={e=>setBrightness(Number(e.target.value))}/></label>
   <label className="neu-field">Contrast<input type="range" min=".5" max="3" step=".1" value={contrast} onChange={e=>setContrast(Number(e.target.value))}/></label>
   <button onClick={()=>{setBrightness(0);setContrast(1);setIndex(Math.floor(shape.depth/2))}}>Reset image</button>
   <p>Native array axes only; anatomical directions, laterality, and registration to the 3D surfaces have not been established.</p>
  </>}
  <References ids={['spl','nac','mri']}/>
 </>
}
function ReferenceMRI({region,selected}){
 const [sequence,setSequence]=useState('all'),[chosen,setChosen]=useState('')
 const [error,setError]=useState('')
 const all=examplesFor(examples,region)
 const sequences=[...new Set(all.flatMap(x=>x.sequences))]
 const options=examplesFor(examples,region,sequence)
 const item=options.find(x=>x.id===chosen)||preferredExample(options,region,selected)
 useEffect(()=>setError(''),[item?.id])
 return <>
  {all.length>0&&<><label className="neu-field">Sequence or technique<select value={sequence} onChange={e=>{setSequence(e.target.value);setChosen('')}}><option value="all">All available examples</option>{sequences.map(x=><option key={x}>{x}</option>)}</select></label>
  <label className="neu-field">Reference scan ({options.length})<select value={item?.id||''} onChange={e=>setChosen(e.target.value)}>{options.map(x=><option key={x.id} value={x.id}>{x.title}</option>)}</select></label></>}
  {item?<div className="neu-ac-card neu-ac-content neu-mri-reference">
   <h4>{item.title}</h4><p>{item.caption}</p>
   <div className="neu-mri-preview">{error?<p role="alert">{error}</p>:<img key={item.id} loading="lazy" src={BASE+'references/'+item.file} alt={item.title} onError={()=>setError('The local preview could not load. Check that the imaging assets were installed.')}/>}</div>
   <a className="neu-ac-link" href={BASE+'references/'+item.file} target="_blank" rel="noopener noreferrer">Open image larger ↗</a>
   <p className="neu-mri-context">Static educational reference. Not a scrollable series, a 3D registration, or a diagnostic scan.</p>
  </div>:<div className="neu-note">No dedicated MRI reference is currently available for this region. Choose a different region to browse the library.</div>}
 </>
}
function MRIStudy({selected}){
 const suggested=regionFor(selected)
 const [region,setRegion]=useState(suggested),[kind,setKind]=useState('volume')
 return <>
  <label className="neu-field">MRI region<select value={region} onChange={e=>{setRegion(e.target.value);setKind('volume')}}>{regions.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label>
  {selected&&<p className="neu-mri-context">{region===suggested?'Regional study for '+displayName(selected)+'.':'Browsing a different region from the selected structure.'} Images are not registered to the selected structure and may not show the individual nerve, subdivision or side.</p>}
  {region==='brain'&&<div className="neu-ac-tabs"><button aria-pressed={kind==='volume'} onClick={()=>setKind('volume')}>Scrollable brain MRI</button><button aria-pressed={kind==='reference'} onClick={()=>setKind('reference')}>Reference scans</button></div>}
  {region==='brain'&&kind==='volume'?<MRISlices/>:<ReferenceMRI key={region} region={region} selected={region===suggested?selected:null}/>}
 </>
}
function CTStudy({selected}){
 const suggested=regionFor(selected)
 const [region,setRegion]=useState(()=>initialCTRegion(selected,ctExamples))
 const [technique,setTechnique]=useState('all'),[chosen,setChosen]=useState('')
 const [error,setError]=useState('')
 const all=ctForRegion(ctExamples,region)
 const techniques=[...new Set(all.map(x=>x.technique))]
 const options=ctForRegion(ctExamples,region,technique)
 const item=options.find(x=>x.id===chosen)||ctPreference(options,region,region===suggested?selected:null)
 useEffect(()=>setError(''),[item?.id])
 return <>
  <h4>Computed tomography</h4>
  <label className="neu-field">CT region<select value={region} onChange={e=>{setRegion(e.target.value);setTechnique('all');setChosen('')}}>{ctRegions.map(([id,label])=><option key={id} value={id}>{label} ({ctForRegion(ctExamples,id).length})</option>)}</select></label>
  {selected&&<p className="neu-mri-context">{region===suggested?'Regional study for '+displayName(selected)+'.':'Browsing CT references outside the automatic region for '+displayName(selected)+'.'} No image is registered to the selected 3D structure.</p>}
  {all.length>0&&<>
   <label className="neu-field">CT technique<select value={technique} onChange={e=>{setTechnique(e.target.value);setChosen('')}}><option value="all">All available examples</option>{techniques.map(x=><option key={x}>{x}</option>)}</select></label>
   <label className="neu-field">Reference image ({options.length})<select value={item?.id||''} onChange={e=>setChosen(e.target.value)}>{options.map(x=><option key={x.id} value={x.id}>{x.title}</option>)}</select></label>
  </>}
  {item?<div className="neu-ac-card neu-ac-content neu-mri-reference">
   <h4>{item.title}</h4>
   <p className="neu-mri-context">{item.kind==='clinical'?'Clinical example':item.kind==='context'?'Regional context — not a direct nerve scan':item.kind==='normal'?'Normal study (source-described)':'Regional anatomy'}</p>
   <p>{item.caption}</p>
   <div className="neu-mri-preview">{error?<p role="alert">{error}</p>:<img key={item.id} loading="lazy" src={BASE+'references/'+item.file} alt={item.title} onError={()=>setError('The local CT image could not load. Check that the imaging assets were installed.')}/>}</div>
   <a className="neu-ac-link" href={BASE+'references/'+item.file} target="_blank" rel="noopener noreferrer">Open image larger ↗</a>
   <p className="neu-mri-context">Static educational reference. Individual nerve detail, laterality and 3D alignment are not verified. Not a diagnostic scan or a scrollable volume.</p>
  </div>:<div className="neu-note">No CT reference is currently available for this filter. Choose All CT references to browse the library.</div>}
  <References ids={['ct']}/>
 </>
}
function UltrasoundReference({item,match}){
 const [error,setError]=useState(false)
 return <div className="neu-ac-card neu-ac-content neu-mri-reference">
  <h4>{item.title}</h4>
  <p className="neu-mri-context">{match==='direct'?'Named-structure reference':match==='related'?'Related anatomy only — selected subdivision is not identified':'Independent library reference'} · {item.kind} · {item.plane}</p>
  <p>{item.caption}</p>
  <div className="neu-mri-preview">
   {error?<p role="alert">Unable to open the local scan. Check that the V2.4 assets were installed, or open the original publication below.</p>:<img loading="lazy" src={BASE+'references/'+item.file} alt={item.title+' — '+item.plane} onError={()=>setError(true)}/>}
  </div>
  <div className="neu-ac-pair">
   <a className="neu-ac-link" href={BASE+'references/'+item.file} target="_blank" rel="noopener noreferrer">Open image larger ↗</a>
   <a className="neu-ac-link" href={item.source} target="_blank" rel="noopener noreferrer">Original publication ↗</a>
  </div>
  <details className="neu-academic-refs">
   <summary>Image source & licence</summary>
   <p>{item.author} ({item.year}). {item.articleTitle}. {item.figureLabel}.</p>
   <ul><li><a href={item.source} target="_blank" rel="noopener noreferrer">Publication / file page</a></li><li><a href={item.imageSource} target="_blank" rel="noopener noreferrer">Original image file</a></li><li><a href={item.licenceUrl} target="_blank" rel="noopener noreferrer">{item.licence}</a> — {item.changes}</li></ul>
  </details>
  <p className="neu-mri-context">Static source figure. Subject, laterality and registration to the 3D atlas are not verified. Educational reference, not a diagnostic study.</p>
 </div>
}
function UltrasoundStudy({selected}){
 const m=ultrasoundMapping(us,selected)
 const initial=selected?(m?.direct.length?'selected':m?.related.length?'related':'selected'):'browse'
 const [mode,setMode]=useState(initial),[region,setRegion]=useState('all'),[plane,setPlane]=useState('all'),[chosen,setChosen]=useState('')
 const all=ultrasoundOptions(us,selected,mode,region)
 const planes=[...new Set(all.map(x=>x.plane))]
 const options=ultrasoundOptions(us,selected,mode,region,plane)
 const item=options.find(x=>x.id===chosen)||options[0]
 const setScope=next=>{setMode(next);setRegion('all');setPlane('all');setChosen('')}
 const refs=m?.references.map(id=>us.references[id]).filter(Boolean)||[us.references.general]
 return <>
  <h4>Ultrasound study</h4>
  {selected&&<div className="neu-ac-card neu-ac-content">
   <h5>{displayName(selected)}</h5>
   <p className="neu-mri-context">{m?.status==='direct'?'Named-structure scans available':m?.status==='related'?'Related scan only':'No dedicated local scan'}</p>
   <p>{m?.reason||'No verified ultrasound mapping is available for this atlas identity. Browse the independent reference library or consult the original reading sources.'}</p>
  </div>}
  <div className="neu-ac-tabs" aria-label="Ultrasound reference scope">
   {selected&&<><button type="button" aria-pressed={mode==='selected'} onClick={()=>setScope('selected')}>Selected ({m?.direct.length||0})</button><button type="button" disabled={!m?.related.length} aria-pressed={mode==='related'} onClick={()=>setScope('related')}>Related ({m?.related.length||0})</button></>}
   <button type="button" aria-pressed={mode==='browse'} onClick={()=>setScope('browse')}>Browse all ({us.examples.length})</button>
  </div>
  {mode==='browse'&&<>
   {selected&&<p className="neu-note">Independent browsing — these images are not automatically matched to {displayName(selected)}.</p>}
   <label className="neu-field">Ultrasound region<select value={region} onChange={e=>{setRegion(e.target.value);setPlane('all');setChosen('')}}>{us.regions.map(([id,label])=><option key={id} value={id}>{label} ({ultrasoundOptions(us,null,'browse',id).length})</option>)}</select></label>
  </>}
  {all.length>0&&<>
   <label className="neu-field">Scan view<select value={plane} onChange={e=>{setPlane(e.target.value);setChosen('')}}><option value="all">All views</option>{planes.map(p=><option key={p} value={p}>{p}</option>)}</select></label>
   <label className="neu-field">Reference scan ({options.length})<select value={item?.id||''} onChange={e=>setChosen(e.target.value)}>{options.map(x=><option key={x.id} value={x.id}>{x.title}</option>)}</select></label>
  </>}
  {item?<UltrasoundReference key={item.id} item={item} match={mode==='browse'?'browse':ultrasoundMatch(us,selected,item)}/>:<div className="neu-note">{mode==='selected'?'No verified published ultrasound image directly identifying this atlas structure is currently bundled. Use the reading references or browse the independent image library.':mode==='related'?'No related anatomical reference is mapped to this structure.':'No local scans match this region or view.'}</div>}
  <details className="neu-academic-refs"><summary>Reading references ({refs.length})</summary><ul>{refs.map(r=><li key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}</a></li>)}</ul></details>
  <a className="neu-ac-link" href={BASE+'references/ULTRASOUND-REFERENCE-SOURCES.md'} target="_blank" rel="noopener noreferrer">Full image source and licence register ↗</a>
 </>
}

function ImagingLab({selected}){
 const [tab,setTab]=useState('MRI')
 return <>
  <h4>Neuroimaging study</h4><div className="neu-ac-tabs">{['MRI','CT','Ultrasound'].map(x=><button aria-pressed={tab===x} key={x} onClick={()=>setTab(x)}>{x}</button>)}</div>
  {tab==='MRI'?<MRIStudy key={selected?.id||'no-selection'} selected={selected}/>:tab==='CT'?<CTStudy key={selected?.id||'no-selection'} selected={selected}/>:<UltrasoundStudy key={selected?.id||'no-selection'} selected={selected}/>}
 </>
}
function shuffle(arr,random=Math.random){return arr.map(value=>({value,r:random()})).sort((a,b)=>a.r-b.r).map(v=>v.value)}
function newQuiz(){return shuffle(questions).map(q=>({...q,options:shuffle([q.answer,...q.others])}))}
export function AcademicQuiz(){
 const [queue,setQueue]=useState(()=>newQuiz()),[step,setStep]=useState(0),[answers,setAnswers]=useState({})
 const q=queue[step],score=queue.reduce((n,v)=>n+(answers[v.id]===v.answer?1:0),0),done=Object.keys(answers).length
 const answer=q?answers[q.id]:null
 return <>
  <h4>Academic assessment</h4><p>Study draft · one answer per question · session-only progress.</p>
  <div className="neu-ac-score"><strong>{score} correct</strong><span>{done} / {queue.length} answered</span><progress max={queue.length} value={done}/></div>
  {q?<><div className="neu-quiz-label">{step+1}. {q.question}</div>
  {q.options.map(a=><button className={'neu-choice '+(answer?a===q.answer?'correct':a===answer?'wrong':'':'')} disabled={!!answer} key={a} onClick={()=>setAnswers(v=>({...v,[q.id]:a}))}>{a}</button>)}
  {answer&&<><p role="status">{answer===q.answer?'Correct.':'Review the answer: '+q.answer+'.'} {q.explanation}</p><References ids={[q.ref]}/></>}
  <div className="neu-ac-pair"><button disabled={step===0} onClick={()=>setStep(v=>v-1)}>Previous</button><button className="neu-primary" disabled={!answer} onClick={()=>setStep(v=>v+1)}>{step===queue.length-1?'Finish':'Next question'}</button></div></>:<div className="neu-ac-card neu-ac-content"><h4>Assessment complete</h4><p>{score} / {queue.length} correct ({Math.round(score/queue.length*100)}%).</p><button onClick={()=>setStep(0)}>Review answers</button></div>}
  <button onClick={()=>{setQueue(newQuiz());setAnswers({});setStep(0)}}>Restart academic assessment</button>
 </>
}
export function AcademicTools({mode,selected,onSelect}){
 if(mode==='function')return <FunctionLab selected={selected} onSelect={onSelect}/>
 if(mode==='pathways')return <Pathways selected={selected} onSelect={onSelect}/>
 if(mode==='clinical')return <ClinicalLab selected={selected} onSelect={onSelect}/>
 if(mode==='segments')return <SegmentLab selected={selected} onSelect={onSelect}/>
 if(mode==='imaging')return <ImagingLab selected={selected}/>
 return null
}
