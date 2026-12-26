import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, Box, BookOpen, Crosshair, Layers3, Scissors, GraduationCap, Search, Focus, Eye, EyeOff, RotateCcw, ZoomIn, ZoomOut, Ellipsis, X, Maximize2, Minimize2, PanelLeft, PanelRight, CircleDot, Compass, Info, Download, ChevronRight, Activity, ScanLine, Stethoscope } from 'lucide-react'
import ArthrologyCanvas from './ArthrologyCanvas.jsx'
import catalog from './data/arthrologyCatalog.json'
import {AtlasStudy,StructureAcademics,ClinicalStudy,ImagingStudy,MotionStudy,AcademicQuiz} from './ArthrologyAcademics.jsx'
import {MOTIONS,motionScene} from './arthrologyMotion.mjs'
import { TISSUES,DEFAULT_LAYERS,COMPACT_QUERY,tissueFor,displayName,searchRecords,visibleRecords,requiredAssets,regionBounds,quizQuestion,selectionScope } from './arthrologyState.mjs'
import './Arthrology.css'

const records=catalog.records
const byId=new Map(records.map(r=>[r.id,r]))
const regions=[{id:'all',label:'Full body',paired:false},...catalog.regions]
const MODES=[['explore','Explore',Box],['landmarks','Landmarks',Crosshair],['layers','Layers',Layers3],['section','Section',Scissors],['study','Joint atlas',BookOpen],['motion','Movement',Activity],['clinical','Clinical',Stethoscope],['imaging','Imaging',ScanLine],['quiz','Quiz',GraduationCap],['academicquiz','Academic quiz',BookOpen]]
const initialSection={enabled:false,axis:'x',offset:0,flip:false}
const BASE=import.meta.env.BASE_URL+'models/anatomy/arthrology/'
const isCompact=()=>typeof window!=='undefined'&&window.matchMedia(COMPACT_QUERY).matches
const regionLabel=id=>regions.find(r=>r.id===id)?.label||'Full body'
function Swatch({id}){return <i className="arth-swatch" style={{background:tissueFor(id)?.color||'#d8cbe3'}} aria-hidden="true"/>}
function Dialog({dialogRef,title,children}){
 return <dialog ref={dialogRef} className="arth-dialog" aria-label={title} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}>
  <header><h2>{title}</h2><button type="button" aria-label={'Close '+title} onClick={()=>dialogRef.current?.close()}><X size={20}/></button></header>
  <div className="arth-dialog-content">{children}</div>
 </dialog>
}
function openDialog(ref){if(ref.current&&!ref.current.open)ref.current.showModal()}
function downloadPins(pins){
 const blob=new Blob([JSON.stringify({schema:'ng-arthrology-study-pins-v1',coordinates:'native glTF metres, Y-up',status:'personal unverified study markers',pins},null,2)],{type:'application/json'})
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='arthrology-study-pins.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
function Sources({dialogRef}){
 return <Dialog dialogRef={dialogRef} title="Sources & licences">
  <p><strong>MSK Map / Z-Anatomy / BodyParts3D</strong></p>
  <p>Original geometry and evaluated supplementary objects are source-derived. Original baseline assets are unchanged; new meshes retain native coordinates and original triangles. The prototype includes 36 simplified supplementary meshes, not clinically validated anatomy.</p>
  <a href={BASE+'LICENSE.md'} target="_blank" rel="noreferrer">Original MSK Map model licence</a>
  <a href={BASE+'ATTRIBUTION.md'} target="_blank" rel="noreferrer">Supplementary attribution, modifications and references</a>
  <a href={BASE+'imaging/IMAGING-ATTRIBUTION.md'} target="_blank" rel="noreferrer">Imaging sources and individual licences</a>
  <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>
  <a href="https://github.com/LluisV/Z-Anatomy" target="_blank" rel="noreferrer">Z-Anatomy project</a>
  <div className="arth-note">Development preview. Confirm complete original source credits before public redistribution. Held candidate geometries are excluded. Geometry is for education, not clinical measurements.</div>
 </Dialog>
}
function LayerOptions({layers,toggle,ghost,setGhost,visibleCounts}){
 return <div className="arth-layer-list">
  {TISSUES.map(t=><label key={t.id} className="arth-layer-row"><input type="checkbox" checked={layers.includes(t.id)} onChange={()=>toggle(t.id)}/><Swatch id={t.id}/><span>{t.label}</span><small>{visibleCounts[t.id]||0}</small></label>)}
  <label className="arth-layer-row arth-ghost"><input type="checkbox" checked={ghost} onChange={e=>setGhost(e.target.checked)}/><span>Translucent bone context</span></label>
  {ghost&&<p className="arth-muted">Translucent bones are not tap targets; use the browser to select them.</p>}
  <p className="arth-muted">Capsules are semi-transparent. Colors distinguish source tissue categories, not natural appearance.</p>
 </div>
}
function Details({mode,row,region,active,scopeCounts,layerProps,section,setSection,pins,armed,setArmed,deletePin,startQuiz,quiz,answer,setAnswer,focus,compact,setLayout,readyCount,onSelect,viewStatus,sources,side,targetId,setTargetId,onShow,onMode,onTarget,motionProps}){
 const [label,setLabel]=useState('')
 const limits=regionBounds(catalog,region,'both'),axis=['x','y','z'].indexOf(section.axis)
 const rPins=pins.filter(p=>p.structureId===row?.id)
 const target=quiz?byId.get(quiz.targetId):null
 if(mode==='study')return <AtlasStudy region={region} side={side} targetId={targetId} setTargetId={setTargetId} onShow={onShow} onMode={onMode}/>
 if(mode==='clinical')return <ClinicalStudy region={region} row={row} targetId={targetId}/>
 if(mode==='imaging')return <ImagingStudy region={region} row={row} targetId={targetId}/>
 if(mode==='academicquiz')return <AcademicQuiz region={region}/>
 if(mode==='motion')return <MotionStudy {...motionProps} compact={compact} setLayout={setLayout} region={region}/>
 if(mode==='layers')return <div className="arth-study"><h3>Model layers</h3><LayerOptions {...layerProps}/><button type="button" className="arth-secondary" onClick={()=>openDialog(sources)}><Info size={17}/> Sources & licences</button></div>
 if(mode==='section')return <div className="arth-study"><h3>Surface section</h3><p>Clipping cuts the visual surface, not an internal reconstruction or diagnostic scan.</p><label className="arth-layer-row"><input type="checkbox" checked={section.enabled} onChange={e=>setSection(s=>({...s,enabled:e.target.checked}))}/> Enable clipping</label><label className="arth-field">Display axis<select value={section.axis} onChange={e=>{const i=['x','y','z'].indexOf(e.target.value);setSection(s=>({...s,axis:e.target.value,offset:(limits[0][i]+limits[1][i])/2,enabled:true}))}}>{['x','y','z'].map(a=><option key={a} value={a}>{a.toUpperCase()}</option>)}</select></label><label className="arth-field">Position in native coordinates <small>{(section.offset*1000).toFixed(1)} mm</small><input type="range" min={limits[0][axis]} max={limits[1][axis]} step=".001" value={Math.max(limits[0][axis],Math.min(limits[1][axis],section.offset))} onChange={e=>setSection(s=>({...s,offset:Number(e.target.value),enabled:true}))}/></label><button className="arth-secondary" onClick={()=>setSection(s=>({...s,flip:!s.flip,enabled:true}))}>Reverse section</button><button className="arth-secondary" onClick={()=>setSection({...initialSection})}>Reset clipping</button></div>
 if(mode==='quiz')return <div className="arth-study"><h3>Structure identification</h3><p>Identify the highlighted source record, displayed alone for clarity. Only loaded, visible models are used.</p>{!quiz?<button className="arth-primary" disabled={readyCount<2} onClick={startQuiz}>Start quiz</button>:<><div className="arth-note">{answer?displayName(target):'Which structure is highlighted?'}</div>{quiz.choices.map(c=><button key={c.id} type="button" className={'arth-quiz-choice '+(answer?(c.id===quiz.targetId?'is-correct':c.id===answer?'is-wrong':''):'')} disabled={!!answer} onClick={()=>setAnswer(c.id)}>{c.label}</button>)}{answer&&<><p role="status">{answer===quiz.targetId?'Correct!':'Review the highlighted structure.'}</p><button className="arth-primary" onClick={startQuiz}>Next question</button></>}<button className="arth-secondary" onClick={()=>focus(target.bounds)}>Focus target</button>{compact&&<button className="arth-secondary" onClick={()=>setLayout('split')}>Show model with question</button>}</>}</div>
 return <div className="arth-study">
  {row?<><h3>{displayName(row)}</h3><div className="arth-pills"><span><Swatch id={row.tissue}/>{tissueFor(row.tissue).label}</span><span>{row.side==='L'?'Left':row.side==='R'?'Right':'Side unspecified'}</span>{row.provisional&&<span>Provisional schematic</span>}</div>
   <dl className="arth-dl"><div><dt>Source object</dt><dd>{row.sourceName}</dd></div><div><dt>Source layer</dt><dd>{row.asset}</dd></div><div><dt>Navigation regions</dt><dd>{row.regions.map(regionLabel).join(' · ')||'Full-body view'}</dd></div><div><dt>Mesh</dt><dd>{row.triangles.toLocaleString()} triangles · {viewStatus}</dd></div></dl>
   {row.provisional?<div className="arth-note">{row.reviewReason} Simplified educational representation.</div>:<p className="arth-muted">Identity is derived from the original source label. This record has not been individually clinically verified.</p>}
   {!active&&<button className="arth-primary" onClick={()=>onSelect(row.id)}>Show structure</button>}
   {mode==='explore'&&<StructureAcademics row={row} onTarget={onTarget} onMode={onMode}/>}
  </>:<><h3>{regionLabel(region)}</h3><p>Tap the model or search the structure browser.</p><div className="arth-summary-grid"><div><strong>{scopeCounts.total}</strong><small>Source records in view scope</small></div><div><strong>{scopeCounts.visible}</strong><small>Visible records</small></div></div><p className="arth-muted">Spatial region filters include nearby context and may overlap. Counts are mesh records, not counts of distinct anatomical joints.</p></>}
  {mode==='landmarks'?<><h4>Personal study pins</h4><p>Pin positions are your own study markers, not verified anatomical landmarks.</p><label className="arth-field">Pin label<input maxLength={80} value={label} placeholder="Point to review" onChange={e=>setLabel(e.target.value)}/></label><button className="arth-primary" disabled={!active||!label.trim()||pins.length>=100} onClick={()=>{setArmed({structureId:row.id,label:label.trim()});setLabel('');if(compact)setLayout('model')}}>Place pin on selection</button>{armed&&<button className="arth-secondary" onClick={()=>setArmed(null)}>Cancel pin</button>}{rPins.map(p=><div className="arth-pin-row" key={p.id}><span>{p.label}</span><button aria-label={'Remove '+p.label} onClick={()=>deletePin(p.id)}><X size={17}/></button></div>)}<button className="arth-secondary" disabled={!pins.length} onClick={()=>downloadPins(pins)}><Download size={17}/> Export {pins.length} study pins</button></>:row&&<button className="arth-secondary" onClick={()=>focus(row.bounds)}><Focus size={17}/> Focus structure</button>}
 </div>
}
export default function Arthrology(){
 const [compact,setCompact]=useState(isCompact),[layout,setLayout]=useState('model'),[mode,setMode]=useState('explore')
 const [region,setRegion]=useState('all'),[side,setSide]=useState('both'),[layers,setLayers]=useState([...DEFAULT_LAYERS])
 const [query,setQuery]=useState(''),[tissue,setTissue]=useState('all'),[selected,setSelected]=useState(null)
 const [targetId,setTargetId]=useState(null),[atlasView,setAtlasView]=useState(null)
 const [motionId,setMotionId]=useState(MOTIONS[0].id),[motionSide,setMotionSide]=useState('R'),[angle,setAngle]=useState(0),[playing,setPlaying]=useState(false)
 const motionDef=MOTIONS.find(d=>d.id===motionId)||MOTIONS[0]
 const scene=useMemo(()=>motionScene(motionDef,motionSide,records),[motionDef,motionSide])
 const motion=useMemo(()=>mode==='motion'?{scene,angle}:null,[mode,scene,angle])
 const [hidden,setHidden]=useState(new Set()),[isolated,setIsolated]=useState(null),[ghost,setGhost]=useState(false),[lowQuality,setLowQuality]=useState(isCompact)
 const [browserOpen,setBrowserOpen]=useState(true),[detailsOpen,setDetailsOpen]=useState(true)
 const [section,setSection]=useState({...initialSection}),[pins,setPins]=useState([]),[armed,setArmed]=useState(null)
 const [quiz,setQuiz]=useState(null),[answer,setAnswer]=useState(null)
 const [frameRequest,setFrameRequest]=useState({bounds:catalog.bodyBounds,reset:true}),[zoomRequest,setZoomRequest]=useState({factor:1}),[status,setStatus]=useState({})
 const [requested,setRequested]=useState(()=>requiredAssets(records,new Set(records.filter(r=>DEFAULT_LAYERS.includes(r.tissue)).map(r=>r.id))))
 const more=useRef(),studyMenu=useRef(),toolsMenu=useRef(),layersMenu=useRef(),sources=useRef(),detailsScroll=useRef()
 const visible=useMemo(()=>visibleRecords(records,{region,side,layers,hidden,isolated}),[region,side,layers,hidden,isolated])
 const visibleIds=useMemo(()=>new Set(visible.map(r=>r.id)),[visible])
 const displayedIds=useMemo(()=>mode==='motion'?scene.ids:mode==='study'&&atlasView?atlasView.ids:visibleIds,[mode,scene,atlasView,visibleIds])
 const activeFiles=useMemo(()=>requiredAssets(records,displayedIds),[displayedIds])
 const row=selected?byId.get(selected):null
 const result=useMemo(()=>searchRecords(records,{region,side,tissue,query}),[region,side,tissue,query])
 const scopeRows=useMemo(()=>searchRecords(records,{region,side}),[region,side])
 const visibleCounts=useMemo(()=>Object.fromEntries(TISSUES.map(t=>[t.id,scopeRows.filter(r=>r.tissue===t.id).length])),[scopeRows])
 const readyRows=useMemo(()=>visible.filter(r=>status[r.asset]?.state==='ready'),[visible,status])
 const active=!!row&&visibleIds.has(row.id)&&status[row.asset]?.state==='ready'
 const onStatus=useCallback((file,state,message='')=>setStatus(s=>({...s,[file]:{state,message}})),[])
 useEffect(()=>{setRequested(old=>{const next=[...new Set([...old,...activeFiles])];return next.length===old.length?old:next})},[activeFiles])
 useEffect(()=>{const mq=window.matchMedia(COMPACT_QUERY),change=e=>setCompact(e.matches);mq.addEventListener('change',change);return()=>mq.removeEventListener('change',change)},[])
 useEffect(()=>{if(detailsScroll.current)detailsScroll.current.scrollTop=0},[selected,mode,layout,region])
 useEffect(()=>{if(layout!=='full')return;const fn=e=>{if(e.key==='Escape')setLayout('model')};window.addEventListener('keydown',fn);return()=>window.removeEventListener('keydown',fn)},[layout])
 const focus=useCallback((bounds,reset=false,direction)=>setFrameRequest({bounds,reset,direction}),[])
 useEffect(()=>{if(mode!=='motion'||!playing)return;let raf,last=null,lastRender=0,phase=Math.acos(1-2*Math.max(0,Math.min(motionDef.max,angle))/motionDef.max);const tick=t=>{if(last!==null)phase+=(t-last)*Math.PI/2200;last=t;if(t-lastRender>30){lastRender=t;setAngle((1-Math.cos(phase))*motionDef.max/2)}raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf)},[mode,playing,motionDef])
 const motionDirection=motionDef.mirrorAxis?[0,0,1]:[motionSide==='L'?1:-1,0,0]
 useEffect(()=>{if(mode==='motion')focus(scene.bounds,true,motionDirection)},[mode,scene,focus])
 useEffect(()=>{if(mode!=='motion')setPlaying(false)},[mode])
 const clearQuiz=()=>{setQuiz(null);setAnswer(null)}
 const clearSelection=()=>{setSelected(null);setTargetId(null);setAtlasView(null);setIsolated(null);setArmed(null);clearQuiz()}
 function changeRegion(id){
  const next=regions.find(r=>r.id===id),s=!next?.paired?'both':side==='both'?'R':side
  if(mode==='motion')setMode('explore');setRegion(id);setSide(s);clearSelection();setHidden(new Set());setSection({...initialSection});setQuery('');focus(regionBounds(catalog,id,s),true)
  if(compact)setLayout('model')
 }
 function changeSide(s){if(mode==='motion')setMode('explore');setSide(s);clearSelection();setHidden(new Set());focus(regionBounds(catalog,region,s),true)}
 function toggleLayer(id){setAtlasView(null);if(mode==='motion')setMode('explore');setLayers(a=>a.includes(id)?a.filter(i=>i!==id):[...a,id]);setIsolated(null);setArmed(null);clearQuiz()}
 function selectFromList(id){
  const r=byId.get(id);if(!r)return
  const s=selectionScope(r,region,side,layers)
  setTargetId(null);setAtlasView(null);setRegion(s.region);setSide(s.side);setLayers(s.layers);setHidden(old=>{const n=new Set(old);n.delete(id);return n});setIsolated(null);setSelected(id);setArmed(null);clearQuiz()
  setMode('explore');focus(r.bounds);setDetailsOpen(true);if(compact)setLayout('model')
 }
 const selectFromModel=useCallback(id=>{setSelected(id);setTargetId(null);setAtlasView(null);setArmed(null);setDetailsOpen(true);setMode(m=>m==='study'?'explore':m)},[])
 const onCapture=useCallback(p=>{setPins(old=>old.length>=100?old:[...old,{...p,id:globalThis.crypto?.randomUUID?.()||Date.now()+'-'+Math.random(),status:'unverified-study-pin'}]);setArmed(null)},[])
 function changeMode(id){
  if(id!==mode){setArmed(null);clearQuiz();if(id!=='section')setSection({...initialSection});setMode(id);setAtlasView(null)
   if(mode==='motion'){setPlaying(false);focus(row?row.bounds:regionBounds(catalog,region,side),true)}
   if(id==='motion'){const next=MOTIONS.find(d=>d.region===region)||motionDef;setMotionId(next.id);setMotionSide(side==='L'?'L':'R');setSide(side==='L'?'L':'R');setRegion(next.region);setAngle(0);setPlaying(false)}
  }
  setDetailsOpen(true)
  if(compact)setLayout(id==='explore'?'model':['study','clinical','imaging','layers','academicquiz'].includes(id)?'details':'split')
 }
 function selectTarget(id){setTargetId(id);setAtlasView(null)}
 function openTarget(id){selectTarget(id);changeMode('study')}
 function showAtlas(t,ids,kind){
  if(!ids.length)return
  setTargetId(t.id);setAtlasView({ids:new Set(ids),title:t.name+' · '+(kind==='context'?'bone context':'source evidence')});setRegion(t.region);setIsolated(null);setHidden(new Set());setSelected(null);setGhost(false)
  const b=[[],[]];for(let a=0;a<3;a++){b[0][a]=Math.min(...ids.map(id=>byId.get(id).bounds[0][a]));b[1][a]=Math.max(...ids.map(id=>byId.get(id).bounds[1][a]))}
  focus(b,true);if(compact)setLayout('split')
 }
 function onMotion(id){const def=MOTIONS.find(d=>d.id===id);if(!def)return;setMotionId(id);setRegion(def.region);setAngle(0);setPlaying(false)}
 function onMotionSide(s){setMotionSide(s);setSide(s);setAngle(0);setPlaying(false)}
 function reset(){
  setPlaying(false);setAngle(0);setRegion('all');setSide('both');setLayers([...DEFAULT_LAYERS]);setHidden(new Set());clearSelection();setGhost(false);setQuery('');setTissue('all');setMode('explore');setSection({...initialSection});setBrowserOpen(true);setDetailsOpen(true);setLayout('model');focus(catalog.bodyBounds,true)
 }
 function hide(){if(!active)return;setHidden(h=>new Set([...h,selected]));setIsolated(null);setArmed(null);clearQuiz()}
 function show(){setHidden(new Set());setIsolated(null);setArmed(null);focus(regionBounds(catalog,region,side),true)}
 function isolate(){if(!active)return;setArmed(null);if(isolated===selected){setIsolated(null);focus(regionBounds(catalog,region,side),true)}else{setIsolated(selected);focus(row.bounds)}}
 function startQuiz(){const q=quizQuestion(readyRows,quiz?.targetId);setQuiz(q);setAnswer(null);setArmed(null);setSection({...initialSection});if(q){focus(byId.get(q.targetId).bounds);if(compact)setLayout('split')}}
 const controls=[
  ['Zoom in',ZoomIn,()=>setZoomRequest({factor:.8})],['Zoom out',ZoomOut,()=>setZoomRequest({factor:1.25})],
  ['Focus selection',Focus,()=>focus(row.bounds),!active||mode==='quiz'||mode==='motion'||!!atlasView],[isolated?'Exit isolation':'Isolate selection',Crosshair,isolate,!active||mode==='quiz'||mode==='motion'||!!atlasView,!!isolated],
  ['Hide selection',EyeOff,hide,!active||mode==='quiz'||mode==='motion'||!!atlasView],['Show hidden',Eye,show,mode==='quiz'||mode==='motion'||!!atlasView],
  ['Reset camera',Compass,()=>focus(mode==='motion'?scene.bounds:atlasView?frameRequest.bounds:isolated&&row?row.bounds:regionBounds(catalog,region,side),true,mode==='motion'?motionDirection:undefined)],['Reset workspace',RotateCcw,reset]
 ]
 const layerProps={layers,toggle:toggleLayer,ghost,setGhost,visibleCounts}
 const motionProps={motionId,motionSide,angle,setAngle,playing,setPlaying,onMotion,onMotionSide}
 const detailProps={mode,row,region,active,side,targetId,setTargetId:selectTarget,onShow:showAtlas,onMode:changeMode,onTarget:openTarget,motionProps,scopeCounts:{total:scopeRows.length,visible:visible.length},layerProps,section,setSection,pins,armed,setArmed,deletePin:id=>setPins(p=>p.filter(x=>x.id!==id)),startQuiz,quiz,answer,setAnswer,focus,compact,setLayout,readyCount:readyRows.length,onSelect:selectFromList,viewStatus:active?'Visible':visibleIds.has(selected)?'Loading / unavailable':'Not visible',sources}
 const title=mode==='motion'?motionDef.label:mode==='study'&&atlasView?atlasView.title:mode==='quiz'&&quiz?(answer?displayName(byId.get(quiz.targetId)):'Identify the highlighted structure'):row?displayName(row):regionLabel(region)
 const modelVisibleIds=useMemo(()=>mode==='quiz'&&quiz?new Set([quiz.targetId]):displayedIds,[mode,quiz,displayedIds])
 const fileCount=activeFiles.filter(f=>status[f]?.state==='ready').length
 function openBrowse(){setLayout('browser');setBrowserOpen(true)}
 const actions=controls.map(([label,Icon,action,disabled,pressed])=><button key={label} type="button" title={label} aria-label={label} aria-pressed={pressed} disabled={disabled} onClick={action}><Icon size={19}/></button>)
 return <main className={'arth-page arth-layout-'+layout+(!browserOpen?' arth-browser-closed':'')+(!detailsOpen?' arth-details-closed':'')}>
  <header className="arth-header">
   <Link className="arth-header-btn" to="/anatomy/explorer" aria-label="Back to anatomy explorer"><ArrowLeft size={23}/></Link>
   <div className="arth-brand"><span>NOTAGOODPHYSIO · ANATOMY LAB</span><h1>Arthrology</h1><p>Joints, ligaments & movement</p></div>
   <span className="arth-preview">Study atlas</span>
   <div className="arth-header-tools"><button className="arth-header-btn" title="Sources & licences" aria-label="Sources and licences" onClick={()=>openDialog(sources)}><Info size={20}/></button><button className="arth-header-btn" aria-label="Browse structures" title="Browse structures" onClick={()=>compact?openBrowse():setBrowserOpen(v=>!v)}><PanelLeft size={20}/></button><button className="arth-header-btn" aria-label="Structure details" title="Structure details" onClick={()=>compact?setLayout(layout==='split'?'model':'split'):setDetailsOpen(v=>!v)}><PanelRight size={20}/></button><button className="arth-header-btn" aria-label="Full model" title="Full model" onClick={()=>setLayout('full')}><Maximize2 size={20}/></button></div>
  </header>
  <nav className="arth-mode-nav" aria-label="Arthrology modes">{MODES.map(([id,label,Icon])=><button key={id} aria-pressed={mode===id} onClick={()=>changeMode(id)}><Icon size={18}/>{label}</button>)}</nav>
  <div className="arth-region-bar"><label className="arth-region-select"><span>Region</span><select aria-label="Anatomical region" value={region} onChange={e=>changeRegion(e.target.value)}>{regions.map(r=><option key={r.id} value={r.id}>{r.label}</option>)}</select></label><label className="arth-side-select"><span>Side</span><select aria-label="Model side" value={side} onChange={e=>changeSide(e.target.value)}><option value="both">Both</option><option value="R">Right</option><option value="L">Left</option></select></label><button className="arth-layer-trigger" onClick={()=>openDialog(layersMenu)}><Layers3 size={18}/> Layers</button><span className="arth-count">{mode==='motion'?scene.ids.size+' demo bones':atlasView?atlasView.ids.size+' context records':readyRows.length+'/'+visible.length+' loaded'} · {records.length} catalog</span></div>
  <div className="arth-workspace">
   <aside className="arth-browser" aria-label="Structure browser"><header className="arth-panel-header"><div><span>STRUCTURE BROWSER</span><h2>Articular atlas</h2></div><button className="arth-mobile-only" aria-label="Return to model" onClick={()=>setLayout('model')}><X/></button></header><div className="arth-filters"><label className="arth-search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search structures…" aria-label="Search structures"/></label><label className="arth-field">Tissue<select aria-label="Filter tissue" value={tissue} onChange={e=>setTissue(e.target.value)}><option value="all">All tissues</option>{TISSUES.map(t=><option key={t.id} value={t.id}>{t.label}</option>)}</select></label><div className="arth-filter-bottom"><span>{result.length} matches</span><button onClick={()=>{setQuery('');setTissue('all')}}>Clear filters</button></div></div><div className="arth-list">{result.map(r=><button type="button" key={r.id} className="arth-list-item" aria-pressed={selected===r.id&&mode!=='quiz'} onClick={()=>selectFromList(r.id)}><strong><Swatch id={r.tissue}/>{displayName(r)}</strong><small>{tissueFor(r.tissue).label}{r.provisional?' · Schematic':''}{!visibleIds.has(r.id)?' · Hidden':''}</small></button>)}{!result.length&&<p className="arth-empty">No matching structures in this scope.</p>}</div></aside>
   <section className="arth-viewer" aria-label="3D joint model">
    <div className="arth-viewer-head"><div><span>ARTHROLOGY / {mode.toUpperCase()}</span><h2>{title}</h2><p>{regionLabel(region)} · {fileCount}/{activeFiles.length} model files ready</p></div>{layout==='full'&&<button className="arth-tool" aria-label="Exit full model" onClick={()=>setLayout('model')}><Minimize2 size={20}/></button>}</div>
    {armed&&<div className="arth-pin-banner">Tap selected structure to place “{armed.label}”. <button onClick={()=>setArmed(null)}>Cancel</button></div>}
    <div className="arth-model-area"><div className="arth-toolbar" role="group" aria-label="Model controls">{actions}</div><div className="arth-model-stage">
     <ArthrologyCanvas requested={requested} activeFiles={activeFiles} visibleIds={modelVisibleIds} selected={mode==='motion'?null:selected} quizId={quiz?.targetId} quizMode={mode==='quiz'} ghost={mode==='motion'?false:ghost} section={section} pins={pins} armed={armed} onPick={selectFromModel} onCapture={onCapture} onStatus={onStatus} status={status} frameRequest={frameRequest} zoomRequest={zoomRequest} lowQuality={lowQuality} motion={motion}/>
     <button className="arth-mobile-tool" title="Model controls" aria-label="Model controls" onClick={()=>openDialog(toolsMenu)}><Ellipsis size={21}/> Tools</button>
     <button className="arth-color-trigger" aria-label="Tissue colours and layers" onClick={()=>openDialog(layersMenu)}><Swatch id="ligaments"/><Swatch id="cartilage"/> Colours</button>
    </div></div>
    <footer className="arth-viewer-footer"><div className="arth-selection-label"><strong>{mode==='motion'?'Rigid-bone demonstration':mode==='study'&&atlasView?atlasView.title:mode==='quiz'&&quiz?(answer?displayName(byId.get(quiz.targetId)):'Identify highlighted structure'):row?displayName(row):'Tap a structure'}</strong><span>{mode==='motion'?'Approximate axis · angle not clinical ROM':'Rotate · pinch or scroll to zoom'}</span></div><div className="arth-mobile-actions"><button onClick={openBrowse}>Browse</button><button onClick={()=>setLayout(layout==='split'?'model':'split')}>{layout==='split'?'Model':'Study'}</button></div></footer>
   </section>
   <aside className="arth-details" aria-label="Structure details"><header className="arth-panel-header"><div><span>ANATOMICAL INTELLIGENCE</span><h2>{mode==='study'?'Joint atlas':mode==='motion'?'Movement':mode==='clinical'?'Clinical study':mode==='imaging'?'Imaging':mode==='layers'?'Layer controls':mode==='quiz'?'Quiz':mode==='academicquiz'?'Academic quiz':'Structure details'}</h2></div><button className="arth-mobile-only" aria-label="Return to model" onClick={()=>setLayout('model')}><X/></button></header><div className="arth-detail-scroll" ref={detailsScroll}><Details {...detailProps}/></div><div className="arth-reading-actions"><button onClick={()=>setLayout('model')}>Model</button><button onClick={openBrowse}>Browse</button></div></aside>
  </div>
  <nav className="arth-mobile-nav" aria-label="Mobile anatomy workspace"><button aria-pressed={mode==='explore'&&layout==='model'} onClick={()=>{changeMode('explore');setLayout('model')}}><Box size={21}/>Explore</button><button aria-pressed={mode==='landmarks'} onClick={()=>changeMode('landmarks')}><Crosshair size={21}/>Landmarks</button><button aria-pressed={['study','motion','clinical','imaging','quiz','academicquiz','section'].includes(mode)} onClick={()=>openDialog(studyMenu)}><BookOpen size={21}/>Study</button><button aria-haspopup="dialog" onClick={()=>openDialog(more)}><Ellipsis size={21}/>More</button></nav>
  <Dialog dialogRef={studyMenu} title="Study">{MODES.filter(([id])=>['study','motion','clinical','imaging','quiz','academicquiz','section','layers'].includes(id)).map(([id,label,Icon])=><button className="arth-menu-row" key={id} aria-pressed={mode===id} onClick={()=>{studyMenu.current.close();changeMode(id)}}><Icon size={20}/><strong>{label}</strong><ChevronRight size={17}/></button>)}</Dialog>
  <Dialog dialogRef={more} title="Workspace options"><button className="arth-menu-row" onClick={()=>{more.current.close();openBrowse()}}><PanelLeft size={20}/><strong>Browse structures</strong><ChevronRight size={17}/></button><button className="arth-menu-row" onClick={()=>{more.current.close();openDialog(layersMenu)}}><Layers3 size={20}/><strong>Layers and colours</strong><ChevronRight size={17}/></button><button className="arth-menu-row" onClick={()=>{more.current.close();setLayout('full')}}><Maximize2 size={20}/><strong>Full model</strong><ChevronRight size={17}/></button><label className="arth-layer-row"><input type="checkbox" checked={lowQuality} onChange={e=>setLowQuality(e.target.checked)}/> Power-saving rendering</label><button className="arth-menu-row" onClick={()=>{more.current.close();openDialog(sources)}}><Info size={20}/><strong>Sources & licences</strong><ChevronRight size={17}/></button></Dialog>
  <Dialog dialogRef={toolsMenu} title="Model controls"><div className="arth-tool-grid">{controls.map(([label,Icon,action,disabled,pressed])=><button key={label} disabled={disabled} aria-pressed={pressed} onClick={()=>{toolsMenu.current.close();action()}}><Icon size={18}/>{label}</button>)}</div></Dialog>
  <Dialog dialogRef={layersMenu} title="Layers & colours"><LayerOptions {...layerProps}/></Dialog>
  <Sources dialogRef={sources}/>
 </main>
}
