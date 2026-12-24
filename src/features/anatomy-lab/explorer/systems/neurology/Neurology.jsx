import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, Brain, Box, BookOpen, Crosshair, Layers3, Scissors, GraduationCap, Search, Focus, Eye, EyeOff, RotateCcw, ZoomIn, ZoomOut, Ellipsis, X, Maximize2, Minimize2, PanelLeft, PanelRight, Download, Activity, Network, Stethoscope, Scan, ListTree, Compass, ChevronRight } from 'lucide-react'
import AnatomySourceCredits from '../../engine/AnatomySourceCredits.jsx'
import NeurologyCanvas from './NeurologyCanvas.jsx'
import {AcademicRecord,AcademicTools,AcademicQuiz,getNote} from './NeurologyAcademic.jsx'
import atlas from './data/neurologyCatalog.json'
import mriExamples from './data/neurologyMRIExamples.json'
import ctExamples from './data/neurologyCTExamples.json'
import us from './data/neurologyUltrasound.json'
import { ALL,compactQuery,displayName,groupFiles,groups,recordsFor,searchRecords,quizFor,visibility } from './neurologyState.mjs'
import {COLOR_MODES,colorInfo,colorLegend,SELECTED_COLOR} from './data/neurologyColors.mjs'
import './Neurology.css'

const byId=new Map(atlas.records.map(r=>[r.id,r]))
const MODES=[['explore','Explore',Box],['landmarks','Landmarks',Crosshair],['layers','Layers',Layers3],['section','Section',Scissors],['function','Function',Activity],['pathways','Pathways',Network],['segments','Dermatomes & myotomes',ListTree],['clinical','Clinical',Stethoscope],['imaging','Imaging',Scan],['quiz','Quiz',GraduationCap]]
const defaultSection={enabled:false,axis:'x',offset:0,flip:false}
const ASSET=import.meta.env.BASE_URL+'models/anatomy/neurology/'
const credits={
 title:'Neurology — local baseline atlas',
 attribution:'MSK Map (adapted from Z-Anatomy / BodyParts3D) and SPL Brain Atlas contributors; see retained original notices.',
 sources:[
  {label:'MSK Map source notice',url:ASSET+'notices/MSKMap-LICENSE.md'},
  {label:'SPL Brain Atlas source notice',url:ASSET+'notices/SPL-LICENSE.md'},
  {label:'SPL Brain Atlas original README and credits',url:ASSET+'notices/SPL-README.md'},
  {label:'MRI reference image credits and licences',url:ASSET+'imaging/references/MRI-REFERENCE-SOURCES.md'},
  ...mriExamples.map(x=>({label:x.title+' — '+x.author+' · '+x.licence,url:x.source})),
  {label:'CT reference image credits and licences',url:ASSET+'imaging/references/CT-REFERENCE-SOURCES.md'},
  ...ctExamples.map(x=>({label:x.title+' — '+x.author+' · '+x.licence,url:x.source})),
  {label:'Ultrasound reference image credits and licences',url:ASSET+'imaging/references/ULTRASOUND-REFERENCE-SOURCES.md'},
  ...[...new Map(us.examples.map(x=>[x.source,x])).values()].map(x=>({label:x.articleTitle+' — '+x.author+' · '+x.licence,url:x.source}))
 ],
 licence:{label:'Source-specific notices',url:ASSET+'LICENSE.md'},licenceFile:ASSET+'LICENSE.md',
 modificationNotice:'Source mesh IDs added to MSK geometry; SPL VTK surface geometry converted into local GLB chunks. Display materials and view-only normalisation applied. No source substitutions or brain-to-body registration.',
 reuseNotice:'Local development preview only; preserve all notices. Public redistribution is not approved in this package.',
 reviewNotice:'Source-name identities and anatomical geometry remain review-pending.'
}
const fileMeta=new Map([atlas.body,...atlas.brain.chunks].map(f=>[f.file,f]))
const brainGroups=groups(atlas,'brain')
const bodyGroups=groups(atlas,'body')
const groupName=scope=>scope==='body'?'Nervous system':'Brain atlas'
const fmtBytes=n=>(n/1048576).toFixed(1)+' MiB'
function downloadPins(pins){
 const blob=new Blob([JSON.stringify({schemaVersion:1,kind:'neurology-study-pins',status:'unverified-study-pins',pins},null,2)],{type:'application/json'})
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='neurology-study-pins.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
function ColorSwatch({hex}){
 return <span className="neu-color-swatch" style={{'--nerve-color':hex}} aria-hidden="true"/>
}
function ColorLegend({scheme,setScheme,rows,selected}){
 const menu=useRef(null)
 const legend=useMemo(()=>colorLegend(rows,scheme),[rows,scheme])
 return <>
  <button type="button" className="neu-color-trigger" title="Colour legend and display options" aria-label="Colour legend and display options" aria-haspopup="dialog" onClick={()=>{if(menu.current&&!menu.current.open)menu.current.showModal()}}>
   <span className="neu-color-symbol" aria-hidden="true"><i/><i/><i/></span>Colours
  </button>
  <dialog ref={menu} className="neu-dialog neu-color-dialog" aria-label="Anatomy colour legend">
   <header><h2>Anatomy colours</h2><button type="button" aria-label="Close colour legend" onClick={()=>menu.current?.close()}><X size={20}/></button></header>
   <div className="neu-color-content">
    <div className="neu-color-mode" role="group" aria-label="Colour display">
     {COLOR_MODES.map(option=><button type="button" key={option.id} aria-pressed={scheme===option.id} onClick={()=>setScheme(option.id)}>{option.label}</button>)}
    </div>
    <p className="neu-color-explain">{COLOR_MODES.find(o=>o.id===scheme)?.description} Colours are teaching aids, not natural tissue colours. Matching colours do not imply a continuous nerve or functional pathway.</p>
    <div className="neu-color-current"><ColorSwatch hex={SELECTED_COLOR}/><span><strong>Selected structure</strong>{selected?' · '+displayName(selected):' (ivory highlight)'}</span></div>
    <h3>Visible structure colour key</h3>
    {legend.length===0&&<p>No visible structures.</p>}
    <div className="neu-color-legend">{legend.map(section=><section key={section.label} className="neu-color-section">
     {scheme!=='neutral'&&<h4>{section.label}</h4>}
     {section.items.map(item=><div className="neu-color-entry" key={item.key}><ColorSwatch hex={item.hex}/><span>{item.label}</span><small>{item.count}</small></div>)}
    </section>)}</div>
   </div>
  </dialog>
 </>
}
function ModelToolbar({controls}) {
 const menu=useRef(null)
 const quick=controls.filter(c=>['camera','isolate'].includes(c.id))
 return <>
  <div className="neu-compact-tools" role="group" aria-label="Quick model actions">{quick.map(({id,label,Icon,action,disabled,pressed})=><button type="button" key={id} disabled={disabled} aria-pressed={pressed} title={label} aria-label={label} onClick={action}><Icon size={20}/></button>)}</div>
  <div className="neu-toolbar" role="group" aria-label="Model controls">{controls.map(({id,label,Icon,action,disabled,pressed})=><button type="button" key={id} className="neu-tool" disabled={disabled} aria-pressed={pressed} title={label} aria-label={label} onClick={action}><Icon size={20}/></button>)}</div>
  <button type="button" className="neu-tool-launcher" aria-haspopup="dialog" aria-label="Open model controls" title="Model controls" onClick={()=>menu.current?.showModal()}><Ellipsis size={20}/><span>Tools</span></button>
  <dialog ref={menu} className="neu-dialog neu-tool-dialog" aria-label="Model controls"><header><h2>Model controls</h2><button type="button" aria-label="Close model controls" onClick={()=>menu.current?.close()}><X/></button></header><div className="neu-menu neu-option-grid">
   {controls.map(({id,label,Icon,action,disabled,pressed})=><button type="button" key={id} disabled={disabled} aria-pressed={pressed} onClick={()=>{menu.current?.close();action()}}><Icon size={18}/>{label}</button>)}
  </div></dialog>
 </>
}
function MobileNav({mode,layout,setMode,setLayout,controls,low,setLow,scope,switchScope}) {
 const study=useRef(null),more=useRef(null)
 const open=ref=>{if(ref.current&&!ref.current.open)ref.current.showModal()}
 useEffect(()=>{const m=window.matchMedia(compactQuery),fn=e=>{if(!e.matches){study.current?.close();more.current?.close()}};m.addEventListener('change',fn);return()=>m.removeEventListener('change',fn)},[])
 return <nav className="neu-mobile-nav" aria-label="Mobile anatomy workspace">
  <button aria-pressed={mode==='explore'} onClick={()=>setMode('explore',true)}><Box size={20} aria-hidden="true"/><span>Explore</span></button>
  <button aria-pressed={mode==='landmarks'} onClick={()=>setMode('landmarks',true)}><Crosshair size={20} aria-hidden="true"/><span>Landmarks</span></button>
  <button aria-pressed={!['explore','landmarks'].includes(mode)} aria-haspopup="dialog" onClick={()=>open(study)}><BookOpen size={20} aria-hidden="true"/><span>Study</span></button>
  <button aria-haspopup="dialog" onClick={()=>open(more)}><Ellipsis size={20} aria-hidden="true"/><span>More</span></button>
  <dialog ref={study} className="neu-dialog" aria-label="Study modes"><header><h2>Study</h2><button aria-label="Close study menu" onClick={()=>study.current.close()}><X/></button></header><div className="neu-menu">
   {MODES.slice(2).map(([id,label,Icon])=><button className="neu-mobile-menu-row" key={id} aria-pressed={mode===id} onClick={()=>{study.current.close();setMode(id,true)}}><span className="neu-mobile-menu-icon"><Icon size={21}/></span><strong>{label}</strong><ChevronRight size={17}/></button>)}
  </div></dialog>
  <dialog ref={more} className="neu-dialog" aria-label="Workspace options"><header><h2>Workspace options</h2><button aria-label="Close options" onClick={()=>more.current.close()}><X/></button></header><div className="neu-menu">
   <h3>Workspace layout</h3><div className="neu-option-grid">{[['model','Exploration'],['split','Interactive study'],['read','Full reading'],['full','Full model'],['browser','Browse structures']].map(([id,label])=><button key={id} aria-pressed={layout===id} onClick={()=>{more.current.close();setLayout(id)}}>{label}</button>)}</div>
   <h3>Neural atlas</h3><div className="neu-option-grid">{[['body','Body nerves'],['brain','Brain atlas']].map(([id,label])=><button key={id} aria-pressed={scope===id} onClick={()=>{more.current.close();switchScope(id);setLayout('model')}}>{label}</button>)}</div>
   <h3>Model controls</h3><div className="neu-option-grid">{controls.map(({id,label,Icon,action,disabled,pressed})=><button key={id} disabled={disabled} aria-pressed={pressed} onClick={()=>{more.current.close();action();setLayout('model')}}><Icon size={17}/>{label}</button>)}</div>
   <label className="neu-field">Graphics quality<select value={low?'low':'balanced'} onChange={e=>setLow(e.target.value==='low')}><option value="low">Low — lightweight rendering</option><option value="balanced">Balanced</option></select></label>
   <details className="neu-gesture-help"><summary>Gesture guide</summary><p>Drag to rotate, pinch to zoom, use two fingers to pan, and tap a structure to select it.</p></details>
   <div className="neu-credit-dark neu-source-trigger"><AnatomySourceCredits model={credits}/></div>
  </div></dialog>
 </nav>
}
function StructureDetails({mode,selected,scope,loaded,visibleIds,group,setGroup,files,setFiles,pins,armed,setArmed,removePin,section,setSection,quiz,answer,setAnswer,startQuiz,focus,compact,setLayout,onAcademicSelect,clearQuiz}){
 const [pinLabel,setPinLabel]=useState(''),[quizType,setQuizType]=useState('identification')
 const selectedVisible=selected&&visibleIds.has(selected.id)
 const selectedPins=pins.filter(p=>p.structureId===selected?.id)
 const scopeGroups=scope==='body'?bodyGroups:brainGroups
 const target=quiz?byId.get(quiz.targetId):null
 return <div className="neu-study">
  {mode==='quiz'?<>
   <div className="neu-ac-tabs"><button aria-pressed={quizType==='identification'} onClick={()=>{setQuizType('identification');clearQuiz()}}>3D identification</button><button aria-pressed={quizType==='academic'} onClick={()=>{setQuizType('academic');clearQuiz()}}>Academic assessment</button></div>
   {quizType==='academic'?<AcademicQuiz/>:<>
   <h3>Structure identification</h3><p>Identify the highlighted source structure. Question labels are derived from the atlas registry, not clinically verified.</p>
   {!quiz?<button className="neu-primary" onClick={startQuiz} disabled={visibleIds.size<2}>Start quiz</button>:<>
    <div className="neu-quiz-label">{answer?'Answer: ':'Which structure is highlighted?'}{answer&&displayName(target)}</div>
    {quiz.choices.map(c=><button key={c.id} className={'neu-choice '+(answer?c.id===quiz.targetId?'correct':answer===c.id?'wrong':'':'')} disabled={!!answer} onClick={()=>setAnswer(c.id)}>{c.label}</button>)}
    {answer&&<><p role="status">{answer===quiz.targetId?'Correct!':'Review the highlighted structure.'}</p><button className="neu-primary" onClick={startQuiz}>Next question</button></>}
    <button onClick={()=>focus([quiz.targetId])}>Focus highlighted structure</button>
   </>}
   </>}
  </>:<>
   {selected?<><h3>{displayName(selected)}</h3><div className="neu-pills"><span>{selected.group}</span><span>{selected.side==='unspecified'?'Side unspecified':selected.side}</span></div><div className="neu-note">Academic study draft. Source geometry and anatomical correspondence have not been independently verified.</div></>:<><h3>{groupName(scope)}</h3><p>Select a structure in the browser or tap the model.</p></>}
   {mode==='explore'&&selected&&<dl className="neu-dl"><div><dt>Source name</dt><dd>{selected.meshName}</dd></div><div><dt>Source study region</dt><dd>{selected.region}</dd></div><div><dt>Selection</dt><dd>{selectedVisible?'Visible':'Not currently visible'}</dd></div><div><dt>Study record</dt><dd>{getNote(selected)?'Academic study summary available':'Source geometry and identity only'}</dd></div></dl>}
   {mode==='explore'&&selected&&<AcademicRecord selected={selected}/>}
   {['function','pathways','segments','clinical','imaging'].includes(mode)&&<AcademicTools key={mode} mode={mode} selected={selected} onSelect={onAcademicSelect}/>}
   {mode==='landmarks'&&<>
    <h4>Study pins</h4><p>Place personal study markers on the visible structure; these are not registered anatomical landmarks.</p>
    <label className="neu-field">Pin label<input value={pinLabel} maxLength={80} placeholder="e.g. Point to review" onChange={e=>setPinLabel(e.target.value)}/></label>
    <button className="neu-primary" disabled={!selectedVisible||!pinLabel.trim()||pins.length>=100} onClick={()=>{setArmed({structureId:selected.id,label:pinLabel.trim()});setPinLabel('');if(compact)setLayout('model')}}>Place pin on selected structure</button>
    {armed&&<button onClick={()=>setArmed(null)}>Cancel placement</button>}
    {selectedPins.map(p=><div className="neu-row" key={p.id}><span>{p.label}</span><button aria-label={'Remove '+p.label} onClick={()=>removePin(p.id)}><X size={16}/></button></div>)}
    <button disabled={!pins.length} onClick={()=>downloadPins(pins)}><Download size={16}/> Export {pins.length} study pins</button>
   </>}
   {mode==='layers'&&<>
    <h4>Source groups</h4><p>Choose an atlas group. The source inventory may include overlapping subdivisions.</p>
    {scopeGroups.map(g=><button className="neu-choice" key={g} aria-pressed={group===g} onClick={()=>setGroup(g)}>{g}<span>{atlas.records.filter(r=>r.geometry===scope&&r.group===g).length}</span></button>)}
    {scope==='body'&&<button onClick={()=>setGroup(ALL)}>Show all body groups</button>}
    {scope==='brain'&&<div className="neu-note">Brain groups are loaded independently. They are not registered to the body source.</div>}
   </>}
   {mode==='section'&&<>
    <h4>Surface clipping</h4><p>Clip the rendered surface along display axes. This is not a diagnostic image, anatomical slice or reconstructed internal volume.</p>
    <label className="neu-field">Clipping <select value={section.enabled?'on':'off'} onChange={e=>setSection(s=>({...s,enabled:e.target.value==='on'}))}><option value="off">Off</option><option value="on">On</option></select></label>
    <label className="neu-field">Display axis<select value={section.axis} onChange={e=>setSection(s=>({...s,axis:e.target.value,enabled:true}))}>{['x','y','z'].map(a=><option value={a} key={a}>{a.toUpperCase()}</option>)}</select></label>
    <label className="neu-field">Position<input type="range" min="-1.1" max="1.1" step=".01" value={section.offset} onChange={e=>setSection(s=>({...s,offset:Number(e.target.value),enabled:true}))}/></label>
    <button onClick={()=>setSection(s=>({...s,flip:!s.flip,enabled:true}))}>Reverse section</button><button onClick={()=>setSection({...defaultSection})}>Reset section</button>
   </>}
  </>}
 </div>
}
export default function Neurology(){
 const [colorScheme,setColorScheme]=useState('family')
 const [scope,setScope]=useState('body'),[group,setGroupState]=useState(ALL),[files,setFiles]=useState(()=>[atlas.body.file])
 const [mode,setMode]=useState('explore'),[layout,setLayout]=useState('model'),[compact,setCompact]=useState(()=>typeof window!=='undefined'&&window.matchMedia(compactQuery).matches)
 const [browserOpen,setBrowserOpen]=useState(true),[detailsOpen,setDetailsOpen]=useState(true)
 const [query,setQuery]=useState(''),[searchGroup,setSearchGroup]=useState(ALL),[side,setSide]=useState(''),[selected,setSelected]=useState(null)
 const [hidden,setHidden]=useState(()=>new Set()),[isolated,setIsolated]=useState(null),[low,setLow]=useState(()=>typeof window!=='undefined'&&window.matchMedia(compactQuery).matches)
 const [section,setSection]=useState({...defaultSection}),[pins,setPins]=useState([]),[armed,setArmed]=useState(null),[quiz,setQuiz]=useState(null),[answer,setAnswer]=useState(null)
 const [frameRequest,setFrame]=useState({ids:null,reset:true}),[zoomRequest,setZoom]=useState({factor:1})
 const detailsScroll=useRef()
 const rows=useMemo(()=>recordsFor(atlas,scope,files),[scope,files])
 const visibleIds=useMemo(()=>visibility(rows,hidden,isolated,scope==='body'?group:ALL),[rows,hidden,isolated,scope,group])
 const result=useMemo(()=>searchRecords(atlas,scope,query,searchGroup,side),[scope,query,searchGroup,side])
 const row=selected?byId.get(selected):null
 const displayScheme=mode==='quiz'?'neutral':colorScheme
 const colorRows=useMemo(()=>rows.filter(r=>visibleIds.has(r.id)),[rows,visibleIds])
 const activeVisible=!!row&&visibleIds.has(row.id)
 const totalBytes=files.reduce((sum,f)=>sum+fileMeta.get(f).bytes,0)
 const focus=useCallback((ids,reset=false)=>setFrame({ids,reset}),[])
 const clearStudy=()=>{setArmed(null);setQuiz(null);setAnswer(null);setSection({...defaultSection})}
 const clearVisibility=()=>{setHidden(new Set());setIsolated(null)}
 useEffect(()=>{const m=window.matchMedia(compactQuery),change=e=>setCompact(e.matches);m.addEventListener('change',change);return()=>m.removeEventListener('change',change)},[])
 useEffect(()=>{if(detailsScroll.current)detailsScroll.current.scrollTop=0},[mode,selected,scope,layout])
 useEffect(()=>{if(layout!=='full')return;const key=e=>{if(e.key==='Escape')setLayout('model')};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[layout])
 function switchScope(next){
  if(next===scope)return
  clearStudy();clearVisibility();setScope(next);setSelected(null);setQuery('');setSearchGroup(ALL);setSide('');setMode('explore')
  const g=next==='brain'?'Cortical regions':ALL;setGroupState(g)
  const fs=groupFiles(atlas,next,g);setFiles(next==='brain'&&compact?fs.slice(0,1):fs)
  focus(null,true);setLayout('model')
 }
 function changeGroup(g){
  clearVisibility();setSelected(null);setArmed(null);setQuiz(null);setAnswer(null);setGroupState(g)
  if(scope==='brain'){const fs=groupFiles(atlas,scope,g);setFiles(compact?fs.slice(0,1):fs)}
  focus(null,true)
 }
 function changeBrainFiles(next){
  if(!next.length)return
  clearVisibility();setArmed(null);setQuiz(null);setAnswer(null);setSelected(null);setFiles(next);focus(null,true)
 }
 const selectFromModel=useCallback(id=>{setSelected(id);setArmed(null)},[])
 const selectFromList=id=>{
  const r=byId.get(id);if(!r||r.geometry!==scope)return
  if(mode==='quiz'){setMode('explore');setQuiz(null);setAnswer(null)}
  if(scope==='brain'&&!files.includes(r.assetFile)){setFiles([r.assetFile]);setGroupState(r.group);clearVisibility()}
  if(scope==='body'&&group!==ALL&&group!==r.group){setGroupState(ALL);clearVisibility()}
  setHidden(h=>{const v=new Set(h);v.delete(id);return v});setIsolated(null);setSelected(id);setArmed(null);focus([id]);if(compact)setLayout('model')
 }
 function selectAcademic(id){
  const r=byId.get(id);if(!r)return
  setArmed(null);setQuiz(null);setAnswer(null);setSection({...defaultSection})
  const changed=r.geometry!==scope
  if(changed){setScope(r.geometry);setQuery('');setSearchGroup(ALL);setSide('');clearVisibility()}
  if(r.geometry==='brain'&&(changed||!files.includes(r.assetFile))){setFiles([r.assetFile]);setGroupState(r.group);clearVisibility()}
  if(r.geometry==='body'&&(changed||group!==ALL&&group!==r.group)){setGroupState(ALL);setFiles([atlas.body.file]);clearVisibility()}
  setHidden(h=>{const v=new Set(h);v.delete(id);return v});setIsolated(null);setSelected(id);focus([id]);setDetailsOpen(true);if(compact)setLayout('split')
 }
 function modeChange(next,mobile=false){
  if(next!==mode){setArmed(null);setQuiz(null);setAnswer(null);if(next!=='section')setSection({...defaultSection});setMode(next)}
  if(next!=='explore')setDetailsOpen(true)
  if(mobile)setLayout(next==='explore'?'model':['pathways','segments','imaging'].includes(next)?'read':'split')
 }
 function reset(){
  clearStudy();clearVisibility();setSelected(null);setMode('explore');setQuery('');setSearchGroup(ALL);setSide('')
  if(scope==='body')setGroupState(ALL)
  focus(null,true);setLayout('model')
 }
 const hide=()=>{if(!activeVisible)return;setHidden(h=>new Set([...h,selected]));setIsolated(null);setArmed(null);setQuiz(null);setAnswer(null);focus(null)}
 const show=()=>{clearVisibility();setArmed(null);focus(null)}
 const isolate=()=>{if(!activeVisible)return;setArmed(null);if(isolated===selected){setIsolated(null);focus(null,true)}else{setIsolated(selected);focus([selected])}}
 const startQuiz=()=>{const q=quizFor(rows.filter(r=>visibleIds.has(r.id)),quiz?.targetId);setQuiz(q);setAnswer(null);setArmed(null);setSection({...defaultSection});if(q)focus([q.targetId])}
 const capture=useCallback(p=>{setPins(prev=>prev.length>=100?prev:[...prev,{...p,id:crypto.randomUUID?.()||'pin-'+Date.now()+'-'+Math.random()}]);setArmed(null)},[])
 const controls=[
 {id:'zoom-in',label:'Zoom in',Icon:ZoomIn,action:()=>setZoom({factor:.8})},{id:'zoom-out',label:'Zoom out',Icon:ZoomOut,action:()=>setZoom({factor:1.25})},
 {id:'focus',label:'Focus selection',Icon:Focus,action:()=>focus([selected]),disabled:!activeVisible},{id:'isolate',label:isolated===selected&&selected?'Exit isolation':'Isolate selection',Icon:Crosshair,action:isolate,disabled:!activeVisible,pressed:!!isolated&&isolated===selected},
 {id:'hide',label:'Hide selected',Icon:EyeOff,action:hide,disabled:!activeVisible},{id:'show',label:'Show loaded',Icon:Eye,action:show},
 {id:'camera',label:'Reset camera',Icon:Compass,action:()=>focus(isolated?[isolated]:null,true)},
 {id:'reset',label:'Reset workspace',Icon:RotateCcw,action:reset}
 ].map(c=>({...c,disabled:!!c.disabled||(mode==='quiz'&&['isolate','hide','focus'].includes(c.id))}))
 const detailProps={mode,selected:row,scope,loaded:rows,visibleIds,group,setGroup:changeGroup,files,setFiles:changeBrainFiles,pins,armed,setArmed,removePin:id=>setPins(p=>p.filter(x=>x.id!==id)),section,setSection,quiz,answer,setAnswer,startQuiz,focus,compact,setLayout,onAcademicSelect:selectAcademic,clearQuiz:()=>{setQuiz(null);setAnswer(null)}}
 const brainFileOptions=scope==='brain'?groupFiles(atlas,scope,group):[]
 const infoOpen=layout==='split'||layout==='read'
 const pickedTitle=mode==='quiz'&&quiz&&!answer?'Identify the highlighted structure':row?displayName(row):groupName(scope)
 const scopeControls=<div className="neu-scope-bar" aria-label="Neural atlas scope"><div className="neu-scope-options"><button aria-pressed={scope==='body'} onClick={()=>switchScope('body')}>Body nerves</button><button aria-pressed={scope==='brain'} onClick={()=>switchScope('brain')}>Brain atlas</button></div>
   <div className="neu-scope-tools">{scope==='brain'&&<><label className="neu-sr" htmlFor="neu-region">Brain group</label><select id="neu-region" value={group} onChange={e=>changeGroup(e.target.value)}>{brainGroups.map(g=><option key={g}>{g}</option>)}</select>{brainFileOptions.length>1&&<><label className="neu-sr" htmlFor="neu-chunk">Brain data files</label><select id="neu-chunk" value={files.length>1?'group':files[0]} onChange={e=>changeBrainFiles(e.target.value==='group'?brainFileOptions:[e.target.value])}>{brainFileOptions.map((f,i)=><option key={f} value={f}>Part {i+1} · {fmtBytes(fileMeta.get(f).bytes)}</option>)}<option value="group">All group parts · {fmtBytes(brainFileOptions.reduce((s,f)=>s+fileMeta.get(f).bytes,0))}</option></select></>}</>}
   <span className="neu-scope-count">{rows.length} loaded records · {fmtBytes(totalBytes)}</span></div>
  </div>
 return <main className={'neu-page neu-layout-'+layout+(browserOpen?'':' neu-browser-closed')+(detailsOpen?'':' neu-details-closed')}>
  <header className="neu-header">
   <Link className="neu-header-btn" to="/anatomy/explorer" aria-label="Back to anatomy explorer"><ArrowLeft/></Link><div className="neu-brand-icon"><Brain size={27}/></div>
   <div className="neu-brand"><span>NOTAGOODPHYSIO · ANATOMY LAB</span><h1>Neurology</h1><p>The nervous system workstation</p></div>
   <span className="neu-preview">V2.6 · Preview</span>
   <button className="neu-header-btn neu-desktop" title="Toggle structure browser" aria-label="Toggle structure browser" aria-pressed={browserOpen} onClick={()=>setBrowserOpen(v=>!v)}><PanelLeft size={20}/></button>
   <button className="neu-header-btn neu-desktop" title="Toggle structure details" aria-label="Toggle structure details" aria-pressed={detailsOpen} onClick={()=>setDetailsOpen(v=>!v)}><PanelRight size={20}/></button>
   <button className="neu-header-btn neu-desktop" aria-label={layout==='full'?'Exit full model':'Full model'} onClick={()=>setLayout(layout==='full'?'model':'full')}>{layout==='full'?<Minimize2/>:<Maximize2/>}</button>
   <div className="neu-compact-actions">
    <button type="button" aria-label="Browse structures" title="Browse structures" aria-pressed={layout==='browser'} onClick={()=>setLayout(layout==='browser'?'model':'browser')}><PanelLeft size={19}/></button>
    <button type="button" aria-label="Toggle structure details" title="Structure details" aria-pressed={infoOpen} onClick={()=>setLayout(infoOpen?'model':'split')}><PanelRight size={19}/></button>
    <button type="button" aria-label="Full model" title="Full model" onClick={()=>setLayout('full')}><Maximize2 size={19}/></button>
   </div>
  </header>
  <nav className="neu-mode-nav" aria-label="Study modes">{MODES.map(([id,label,Icon])=><button key={id} aria-pressed={mode===id} onClick={()=>modeChange(id)}><Icon size={18}/><span>{label}</span></button>)}</nav>
  {!compact&&scopeControls}
  <div className="neu-workspace">
   <aside className="neu-browser" aria-label="Structure browser">
    <header className="neu-panel-header"><div><span>STRUCTURE BROWSER</span><h2>Neural atlas</h2></div><button className="neu-mobile-only" aria-label="Return to model" onClick={()=>setLayout('model')}><X/></button></header>
    <div className="neu-filters">
     <label className="neu-search"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search structures…" aria-label="Search structures"/></label>
     <label className="neu-field">Group<select value={searchGroup} onChange={e=>setSearchGroup(e.target.value)}><option value={ALL}>All groups</option>{(scope==='body'?bodyGroups:brainGroups).map(g=><option key={g}>{g}</option>)}</select></label>
     <label className="neu-field">Side<select value={side} onChange={e=>setSide(e.target.value)}><option value="">All sides</option><option value="left">Left</option><option value="right">Right</option><option value="unspecified">Unspecified</option></select></label>
     <div className="neu-filter-bottom"><span>{result.length} matches</span><button onClick={()=>{setQuery('');setSide('');setSearchGroup(ALL)}}>Clear filters</button></div>
    </div>
    <div className="neu-list" aria-label="Neural structures">{result.map(r=><button key={r.id} className="neu-list-item" aria-pressed={selected===r.id} onClick={()=>selectFromList(r.id)}><strong className="neu-color-list-label">{mode!=='quiz'&&<ColorSwatch hex={colorInfo(r,displayScheme).hex}/>}<span>{displayName(r)}</span></strong><small>{r.group}{files.includes(r.assetFile)?'':' · On demand'}</small></button>)}{!result.length&&<p className="neu-empty">No matching structures.</p>}</div>
   </aside>
   <section className="neu-viewer" aria-label="Model workspace" inert={compact&&layout==='browser'?true:undefined}>
    <div className="neu-viewer-head"><div><span>NEUROLOGY / {mode.toUpperCase()}</span><h2>{pickedTitle}</h2><p>{scope==='body'?'Body source geometry':'Brain native source coordinates'} · {visibleIds.size} visible source records</p></div>{layout==='full'&&!compact&&<button className="neu-tool" onClick={()=>setLayout('model')} aria-label="Exit full model"><Minimize2 size={20}/></button>}</div>
    {armed&&<div className="neu-pin-banner">Tap the selected structure to add “{armed.label}”. <button onClick={()=>setArmed(null)}>Cancel</button></div>}
    <div className="neu-model-area"><div className="neu-model-stage"><ModelToolbar controls={controls}/>
     {compact&&layout!=='full'&&scopeControls}
     {compact&&layout==='full'&&<button type="button" className="neu-return-model" onClick={()=>setLayout('model')}><Minimize2 size={18}/>Return</button>}
     <NeurologyCanvas scope={scope} files={files} visibleIds={visibleIds} selectedId={selected} colorScheme={displayScheme} quizMode={mode==='quiz'} quizId={mode==='quiz'?quiz?.targetId:null} frameRequest={frameRequest} zoomRequest={zoomRequest} section={section} pins={pins} armed={armed} onPick={selectFromModel} onPin={capture} lowQuality={low}/>
     {mode!=='quiz'&&!armed&&<ColorLegend scheme={colorScheme} setScheme={setColorScheme} rows={colorRows} selected={activeVisible?row:null}/>}
    </div></div>
    <footer className="neu-viewer-footer"><div className="neu-selection-label"><strong className="neu-color-selection-label">{mode!=='quiz'&&row&&<ColorSwatch hex={colorInfo(row,displayScheme).hex}/>}{mode==='quiz'&&quiz&&!answer?'Quiz in progress':row?displayName(row):'Tap a structure to study it'}</strong><span>{scope==='brain'?'Brain view · separate source frame':activeVisible?'Selection visible':visibleIds.size+' structures visible'}</span></div><button className="neu-mobile-study" type="button" onClick={()=>setLayout('split')} aria-expanded={infoOpen}><BookOpen size={16}/>Details</button><div className="neu-desktop neu-source-trigger"><AnatomySourceCredits model={credits}/></div></footer>
   </section>
   <aside className="neu-details" aria-label="Structure details"><header className="neu-panel-header neu-desktop-details-heading"><div><span>ANATOMICAL INTELLIGENCE</span><h2>Structure details</h2></div></header><div className="neu-mobile-study-heading">
    <select aria-label="Study mode" value={mode} onChange={e=>{modeChange(e.target.value);}}>{MODES.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select>
    <button type="button" aria-label={layout==='read'?'Return to interactive study':'Expand reading'} onClick={()=>setLayout(layout==='read'?'split':'read')}>{layout==='read'?<Minimize2 size={19}/>:<Maximize2 size={19}/>}</button>
    <button type="button" aria-label="Close study panel" onClick={()=>setLayout('model')}><X size={20}/></button>
   </div><div className="neu-detail-scroll" ref={detailsScroll}><StructureDetails {...detailProps}/></div></aside>
  </div>
  <MobileNav mode={mode} layout={layout} setMode={modeChange} setLayout={setLayout} controls={controls} low={low} setLow={setLow} scope={scope} switchScope={switchScope}/>
 </main>
}
