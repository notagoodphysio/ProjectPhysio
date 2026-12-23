import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import {
  Activity, ArrowLeft, BookOpen, Box, Crosshair, Eye, EyeOff, Focus,
  Layers3, RotateCcw, Search, SlidersHorizontal, X, ZoomIn, ZoomOut, Maximize2, Minimize2, Compass, Ellipsis, ChevronRight, PanelLeft, PanelRight
} from 'lucide-react'
import AnatomySourceCredits from '../../engine/AnatomySourceCredits.jsx'
import MyologyCanvas from './MyologyCanvas.jsx'
import {
  MYOLOGY_MESHES, MYOLOGY_REGIONS, getMuscleMeshById, searchMuscleMeshes
} from './data/muscleRegistry.js'
import MuscleStudy, { ModeNav, REGIONS as labels, SIDES as sides, STUDY_MODES } from './MuscleStudy.jsx'
import { getDraftLayer, getMuscleStudy, ACADEMIC_COVERAGE, MESH_ACADEMIC_LINKS } from './data/muscleAcademicRegistry.js'
import { linkedMeshes, representGroup } from './data/studyNavigation.js'
import { LandmarkStudy, SectionStudy } from './MyologyGeometryStudy.jsx'
import { DEFAULT_SECTION, PIN_LIMIT, mergeStudyPins } from './data/myologyStudyGeometry.js'
import './Myology.css'
import hybrid from './data/hybridManifest.json'

const allIds = MYOLOGY_MESHES.map(r=>r.id)
const validIds = new Set(allIds)
const COMPACT_QUERY = '(max-width: 1000px), (max-width: 1199px) and (max-height: 500px)'
const studyModes = STUDY_MODES.filter(([id])=>id!=='explore' && id!=='landmarks')

function MobileNavigation({mode,layout,onSelectMode,onSetLayout,controls,lowQuality,onQualityChange}){
  const studyRef=useRef(null)
  const moreRef=useRef(null)
  useEffect(()=>{
    const media=window.matchMedia(COMPACT_QUERY)
    const closeOnWide=event=>{
      if(!event.matches){
        if(studyRef.current?.open)studyRef.current.close()
        if(moreRef.current?.open)moreRef.current.close()
      }
    }
    media.addEventListener('change',closeOnWide)
    return ()=>media.removeEventListener('change',closeOnWide)
  },[])
  const open=ref=>{if(ref.current&&!ref.current.open)ref.current.showModal()}
  const chooseStudy=id=>{studyRef.current?.close();onSelectMode(id)}
  const chooseLayout=id=>{moreRef.current?.close();onSetLayout(id)}
  return <nav className="myo-mobile-nav" aria-label="Mobile anatomy workspace">
    <button type="button" aria-pressed={mode==='explore'} onClick={()=>onSelectMode('explore')}><Box size={20} aria-hidden="true"/><span>Explore</span></button>
    <button type="button" aria-pressed={mode==='landmarks'} onClick={()=>onSelectMode('landmarks')}><Crosshair size={20} aria-hidden="true"/><span>Landmarks</span></button>
    <button type="button" aria-pressed={studyModes.some(([id])=>id===mode)} aria-haspopup="dialog" onClick={()=>open(studyRef)}><BookOpen size={20} aria-hidden="true"/><span>Study</span></button>
    <button type="button" aria-haspopup="dialog" onClick={()=>open(moreRef)}><Ellipsis size={20} aria-hidden="true"/><span>More</span></button>
    <dialog ref={studyRef} className="myo-mobile-dialog" aria-label="Study modes">
      <div className="myo-mobile-dialog-heading"><h2>Study</h2><button type="button" className="myo-mobile-close" aria-label="Close study menu" onClick={()=>studyRef.current?.close()}><X size={20}/></button></div>
      <div className="myo-mobile-dialog-content">
        {studyModes.map(([id,label,Icon])=><button key={id} type="button" className="myo-mobile-menu-row" aria-pressed={mode===id} onClick={()=>chooseStudy(id)}><span className="myo-mobile-menu-icon"><Icon size={21} aria-hidden="true"/></span><strong>{label}</strong><ChevronRight size={17} aria-hidden="true"/></button>)}
      </div>
    </dialog>
    <dialog ref={moreRef} className="myo-mobile-dialog" aria-label="Workspace options">
      <div className="myo-mobile-dialog-heading"><h2>Workspace options</h2><button type="button" className="myo-mobile-close" aria-label="Close workspace options" onClick={()=>moreRef.current?.close()}><X size={20}/></button></div>
      <div className="myo-mobile-dialog-content">
        <h3>Workspace layout</h3>
        <div className="myo-mobile-option-grid">
          {[['model','Exploration'],['split','Interactive study'],['read','Full reading'],['full','Full model']].map(([id,label])=><button key={id} type="button" aria-pressed={layout===id} onClick={()=>chooseLayout(id)}>{label}</button>)}
          <button type="button" onClick={()=>chooseLayout('browser')}><Search size={17}/>Browse muscles</button>
        </div>
        <h3>Learning tools</h3>
        <button type="button" className="myo-mobile-menu-row" aria-pressed={mode==='layers'} onClick={()=>{moreRef.current?.close();onSelectMode('layers')}}><span className="myo-mobile-menu-icon"><Layers3 size={21}/></span><strong>Layers</strong><ChevronRight size={17}/></button>
        <h3>Model controls</h3>
        <div className="myo-mobile-option-grid">
          {controls.map(({id,label,Icon,action,disabled,pressed})=><button key={id} type="button" disabled={disabled} aria-pressed={pressed} onClick={()=>{moreRef.current?.close();action();onSetLayout('model')}}><Icon size={17} aria-hidden="true"/>{label}</button>)}
        </div>
        <label className="myo-mobile-quality"><span>Graphics quality</span><select value={lowQuality?'low':'balanced'} onChange={e=>onQualityChange(e.target.value==='low')}><option value="low">Low — lightweight rendering</option><option value="balanced">Balanced (default)</option></select></label>
        <details className="myo-mobile-gesture-help"><summary>Gesture guide</summary><p>Drag to rotate, pinch to zoom, use two fingers to pan, and tap a muscle to select it.</p></details>
        <div className="myo-mobile-sources"><AnatomySourceCredits model={modelCredits}/></div>
      </div>
    </dialog>
  </nav>
}
const modelCredits = {
  title: 'Myology V3 — local hybrid geometry candidate',
  attribution: 'MSK Map and Z-Anatomy contributors; original BodyParts3D by the Database Center for Life Science. Source-specific attribution applies.',
  sources: [
    {label:'MSK Map — local source notice',url:import.meta.env.BASE_URL+'models/anatomy/myology/v3/MSKMap-LICENSE.md'},
    {label:'Z-Anatomy — source and credits',url:'https://github.com/Z-Anatomy/Models-of-human-anatomy',licence:{label:'CC BY-SA 4.0',url:'https://creativecommons.org/licenses/by-sa/4.0/'}},
    {label:'BodyParts3D — original source',url:'https://lifesciencedb.jp/bp3d/',licence:{label:'Source attribution (CC BY-SA 2.1 Japan)',url:'https://creativecommons.org/licenses/by-sa/2.1/jp/'}}
  ],
  licence:{label:'Source-specific licence notices',url:import.meta.env.BASE_URL+'models/anatomy/myology/v3/LICENSE.md'},
  reuseNotice:'Preserve source-specific credits and licence conditions.',
  licenceFile:import.meta.env.BASE_URL+'models/anatomy/myology/v3/LICENSE.md',
  modificationNotice:'Locally assembled native-coordinate matched lightweight geometry, on-demand original detail meshes, smooth normals and display materials. All geometry remains review-pending.',
  reviewNotice:'Draft academic records and geometry mapping pending anatomical review.'
}
export default function Myology(){
  const detailScroll=useRef(null)
  const [mode,setMode]=useState('explore')
  const [section,setSection]=useState({...DEFAULT_SECTION})
  const [pins,setPins]=useState([])
  const pinsRef=useRef([])
  // Update synchronously so a delayed file import cannot overwrite a new tap.
  const commitPins=useCallback(update=>{
    const next=update(pinsRef.current)
    pinsRef.current=next;setPins(next)
  },[])
  const importPins=useCallback(incoming=>commitPins(current=>mergeStudyPins(current,incoming)),[commitPins])
  const [armed,setArmed]=useState(null)
  const armedRef=useRef(null)
  const pinSequence=useRef(0)
  const [activePin,setActivePin]=useState(null)
  const [invalidPins,setInvalidPins]=useState([])
  const [pinMessage,setPinMessage]=useState('')
  const cancelPin=useCallback(()=>{armedRef.current=null;setArmed(null);setPinMessage('')},[])
  const onPinError=useCallback(message=>setPinMessage(message),[])
  const capturePin=useCallback(geometry=>{
    const pending=armedRef.current
    if(!pending||pending.structureId!==geometry.structureId)return
    if(pinsRef.current.length>=PIN_LIMIT){cancelPin();setPinMessage('Pin limit reached. Export or remove a pin first.');return}
    armedRef.current=null
    setArmed(null)
    const id='p'+Date.now().toString(36)+'-'+(++pinSequence.current).toString(36)+'-'+Math.random().toString(36).slice(2,8)
    const pin={id,...geometry,kind:pending.kind,label:pending.label,status:'unverified-study-pin'}
    commitPins(previous=>[...previous,pin])
    setActivePin(id);setPinMessage('Study pin placed. Open Details to review or export.')
  },[cancelPin,commitPins])

  const [activeLayer,setActiveLayer]=useState(null)
  const [query,setQuery]=useState('')
  const [region,setRegion]=useState('')
  const [side,setSide]=useState('')
  const [selectedId,setSelectedId]=useState(null)
  const [scope,setScope]=useState(null) // null means all source meshes
  const [hidden,setHidden]=useState(()=>new Set())
  const [mobileView,setMobileView]=useState('model')
  const [compact,setCompact]=useState(()=>typeof window!=='undefined'&&window.matchMedia(COMPACT_QUERY).matches)
  const [lowQuality,setLowQuality]=useState(false)
  const [showSkeleton,setShowSkeleton]=useState(false)
  const onSkeletonUnavailable=useCallback(()=>setShowSkeleton(false),[])
  const [expanded,setExpanded]=useState(false)
  const [scopeNotice,setScopeNotice]=useState('')
  const [zoomRequest,setZoomRequest]=useState({factor:1})
  const [frameRequest,setFrameRequest]=useState({ids:null,resetDirection:true})
  useEffect(()=>{
    const media=window.matchMedia(COMPACT_QUERY)
    const change=event=>setCompact(event.matches)
    setCompact(media.matches)
    media.addEventListener('change',change)
    return ()=>media.removeEventListener('change',change)
  },[])
  useEffect(()=>{if(detailScroll.current)detailScroll.current.scrollTop=0},[mode,selectedId,mobileView])
  useEffect(()=>{if(!expanded)return;const onKey=e=>{if(e.key==='Escape')setExpanded(false)};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[expanded])
  const selected=selectedId?getMuscleMeshById(selectedId):null
  const visibleIds=useMemo(()=>new Set((scope||allIds).filter(id=>!hidden.has(id))),[scope,hidden])
  const matches=useMemo(()=>{
    const direct=new Set(searchMuscleMeshes(query,{region,side}).map(r=>r.id))
    const q=query.trim().toLowerCase()
    return searchMuscleMeshes('',{region,side}).filter(r=>direct.has(r.id)||getMuscleStudy(r.id).record?.name.toLowerCase().includes(q))
  },[query,region,side])
  const regionRecords=useMemo(()=>MYOLOGY_MESHES.filter(r=>(!region||r.region===region)&&(!side||r.side===side)),[region,side])
  const layerCounts=useMemo(()=>regionRecords.reduce((a,r)=>{const k=getDraftLayer(r);a[k]=(a[k]||0)+1;return a},{}),[regionRecords])
  const counts=useMemo(()=>Object.fromEntries(MYOLOGY_REGIONS.map(r=>[r,MYOLOGY_MESHES.filter(m=>m.region===r).length])),[])
  const selectedVisible=!!selectedId&&visibleIds.has(selectedId)
  const select=useCallback(id=>{setSelectedId(id);setActivePin(null)},[])
  useEffect(()=>{
    if(armed&&(mode!=='landmarks'||selectedId!==armed.structureId||!selectedVisible))cancelPin()
  },[armed,mode,selectedId,selectedVisible,cancelPin])
  const armPin=({kind,label})=>{
    if(!selectedVisible||pins.length>=PIN_LIMIT)return
    const pending={structureId:selectedId,kind,label}
    armedRef.current=pending;setArmed(pending);setPinMessage('Tap the selected muscle to place one pin.')
    if(compact)setMobileView('model')
  }

  const changeMode=next=>{cancelPin();setExpanded(false);setMode(next);if(detailScroll.current)detailScroll.current.scrollTop=0}
  function changeMobileMode(next){
    if(!STUDY_MODES.some(([id])=>id===next))return
    changeMode(next)
    setMobileView(next==='explore'?'model':'split')
  }
  function changeMobileLayout(next){
    if(!['model','split','read','browser','full'].includes(next))return
    setExpanded(next==='full')
    setMobileView(next==='full'?'model':next)
  }
  const getLinkedIds=(academicIds,filterRegion='',filterSide='')=>linkedMeshes(MYOLOGY_MESHES,MESH_ACADEMIC_LINKS,academicIds,{region:filterRegion,side:filterSide})
  const showLinked=(academicIds,{region:requestedRegion='',side:requestedSide='',label='Academic selection'}={})=>{
    const result=representGroup(getLinkedIds(academicIds,requestedRegion,requestedSide),selectedId)
    if(!result.ids.length)return false
    setActiveLayer(null);setScope(result.ids);setHidden(new Set());setShowSkeleton(false);setSelectedId(result.selectedId||(academicIds.length===1?result.ids[0]:null));setScopeNotice(label+' · '+result.ids.length+' source meshes');frame(result.ids);setMobileView('model');return true
  }
  const selectFromList=id=>{
    if(!visibleIds.has(id)){
      setActiveLayer(null);setScope(null);setHidden(new Set());frame(null)
    }
    setScopeNotice('');select(id);frame([id]);setMobileView('model')
  }
  const frame=(ids,resetDirection=false)=>setFrameRequest({ids,resetDirection})
  const reset=()=>{
    cancelPin();setActivePin(null);setSection({...DEFAULT_SECTION});
    setActiveLayer(null);setScope(null);setHidden(new Set());setSelectedId(null);setShowSkeleton(false);setScopeNotice('');setExpanded(false);frame(null,true);setMobileView('model')
  }
  const isolate=()=>{
    if(!selectedId)return
    setActiveLayer(null);setScope([selectedId]);setHidden(new Set());setScopeNotice('Isolated structure');setShowSkeleton(false);frame([selectedId]);setMobileView('model')
  }
  const hide=()=>{
    if(!selectedVisible)return
    // Do not leave a completely empty scene.
    if(visibleIds.size===1)return
    setHidden(prev=>new Set([...prev,selectedId]));setSelectedId(null);setScopeNotice('');frame([...visibleIds].filter(id=>id!==selectedId))
  }
  const showAll=()=>{
    setActiveLayer(null);setScope(null);setHidden(new Set());setShowSkeleton(false);setScopeNotice('');frame(null);setMobileView('model')
  }
  const showRegion=()=>{
    if(!region&&!side)return
    const ids=regionRecords.map(r=>r.id)
    if(!ids.length)return
    setActiveLayer(null);setScope(ids);setHidden(new Set());setSelectedId(prev=>ids.includes(prev)?prev:null);setScopeNotice('Filtered view · '+ids.length+' source meshes');frame(ids);setMobileView('model')
  }
  const showLayer=id=>{
    const ids=regionRecords.filter(r=>getDraftLayer(r)===id).map(r=>r.id)
    if(!ids.length)return
    setActiveLayer(id);setScope(ids);setHidden(new Set());setSelectedId(prev=>ids.includes(prev)?prev:null);setScopeNotice('Filtered view · '+ids.length+' source meshes');frame(ids);setMobileView('model')
  }
  const selectPin=pin=>{
    cancelPin()
    if(!visibleIds.has(pin.structureId)){setActiveLayer(null);setScope(null);setHidden(new Set());setScopeNotice('')}
    setSelectedId(pin.structureId);setActivePin(pin.id);frame([pin.structureId]);if(compact)setMobileView('model')
  }
  const focusGeometry=()=>{if(selectedVisible){frame([selectedId]);if(compact&&mode==='landmarks')setMobileView('model')}}
  const isolateGeometry=()=>{isolate();if(compact&&mode==='section')setMobileView('split')}
  const modeLabel=STUDY_MODES.find(m=>m[0]===mode)?.[1]||'Explore'
  const isIsolated=!!selectedId&&scope?.length===1&&scope[0]===selectedId&&!hidden.has(selectedId)
  const toggleIsolation=()=>isIsolated?showAll():isolate()
  const modelControls=[
    {id:'focus',label:'Focus selection',Icon:Focus,action:()=>frame([selectedId]),disabled:!selectedVisible},
    {id:'isolate',label:isIsolated?'Exit isolation':'Isolate selection',Icon:Crosshair,action:toggleIsolation,disabled:!selectedVisible,pressed:!!isIsolated},
    {id:'hide',label:'Hide selected',Icon:EyeOff,action:hide,disabled:!selectedVisible||visibleIds.size===1},
    {id:'reveal',label:'Reveal all',Icon:Eye,action:showAll},
    {id:'zoom-in',label:'Zoom in',Icon:ZoomIn,action:()=>setZoomRequest({factor:.8})},
    {id:'zoom-out',label:'Zoom out',Icon:ZoomOut,action:()=>setZoomRequest({factor:1.25})},
    {id:'skeleton',label:'Skeletal context',Icon:Layers3,action:()=>setShowSkeleton(v=>!v),disabled:!hybrid.skeleton,pressed:showSkeleton},
    {id:'camera',label:'Reset camera',Icon:Compass,action:()=>frame(scope?Array.from(visibleIds):null,true)},
    {id:'reset',label:'Reset workspace',Icon:RotateCcw,action:reset},
  ]
  const infoOpen=mobileView==='split'||mobileView==='read'
  return <main className="myo-page" data-expanded={expanded}>
    <header className="myo-header">
      <Link className="myo-back" to="/anatomy/explorer" aria-label="Back to Anatomy Explorer"><ArrowLeft size={21}/></Link>
      <div className="myo-brand-icon"><Activity strokeWidth={1.6}/></div>
      <div className="myo-brand"><span>NOTAGOODPHYSIO · ANATOMY LAB</span><h1>Myology</h1><p>The muscular anatomy workstation</p></div>
      <div className="myo-header-right"><span className="myo-prototype"><span/>V3.3 · Preview</span></div>
      <div className="myo-compact-actions">
        <button type="button" aria-label="Browse muscles" title="Browse muscles" aria-pressed={mobileView==='browser'} onClick={()=>changeMobileLayout(mobileView==='browser'?'model':'browser')}><PanelLeft size={19}/></button>
        <button type="button" aria-label="Toggle structure details" title="Structure details" aria-pressed={infoOpen} onClick={()=>changeMobileLayout(infoOpen?'model':'split')}><PanelRight size={19}/></button>
        <button type="button" aria-label="Full model" title="Full model" onClick={()=>changeMobileLayout('full')}><Maximize2 size={19}/></button>
      </div>
    </header>
    <ModeNav mode={mode} onChange={changeMode} className="myo-desktop-modes"/>
    <div className="myo-workspace" data-layout={mobileView}>
      <aside className="myo-browser" aria-label="Muscle browser">
        <div className="myo-sidebar-header myo-browser-heading"><div><span className="myo-kicker">Structure browser</span><h2>Muscular atlas</h2><p>{MYOLOGY_MESHES.length} source meshes · {ACADEMIC_COVERAGE.records} study records</p></div><button className="myo-compact-close" type="button" aria-label="Close muscle browser" onClick={()=>changeMobileLayout('model')}><X size={20}/></button></div>
        <div className="myo-filters">
          <label className="myo-search"><Search size={18}/><input type="search" aria-label="Search muscles" placeholder="Search muscles…" value={query} onChange={e=>setQuery(e.target.value)}/></label>
          <label className="myo-field">Region<select value={region} onChange={e=>{setRegion(e.target.value);setActiveLayer(null)}}><option value="">All regions</option>{MYOLOGY_REGIONS.map(r=><option key={r} value={r}>{labels[r]} ({counts[r]})</option>)}</select></label>
          <label className="myo-field">Side<select value={side} onChange={e=>setSide(e.target.value)}><option value="">All sides</option>{Object.entries(sides).map(([id,name])=><option key={id} value={id}>{name}</option>)}</select></label>
          <div className="myo-filter-actions"><button type="button" disabled={!region&&!side} onClick={showRegion}><Layers3 size={16}/>View filtered</button><button type="button" onClick={()=>{setQuery('');setRegion('');setSide('');showAll()}}><X size={16}/>Clear</button></div>
          <p className="myo-results" aria-live="polite">{matches.length} of {MYOLOGY_MESHES.length} structures</p>
        </div>
        <div className="myo-list">
          {matches.map(r=><button className="myo-list-item" key={r.id} type="button" aria-pressed={selectedId===r.id} onClick={()=>selectFromList(r.id)}>
            <span><strong>{r.label}</strong><small>{labels[r.region]} · {sides[r.side]}{r.reviewFlags.includes('source-variant-suffix')?' · '+r.meshName.split('.').at(-1):''}</small></span>
            <span className="myo-visibility" title={visibleIds.has(r.id)?'Visible':'Hidden'}>{visibleIds.has(r.id)?<Eye size={16}/>:<EyeOff size={16}/>}</span>
          </button>)}
          {!matches.length&&<p className="myo-empty-results">No matching source structures.</p>}
        </div>
      </aside>
      <section className="myo-viewer" aria-label="Model workspace" inert={compact&&mobileView==='browser'?true:undefined}>
        <div className="myo-viewer-heading"><div><span className="myo-kicker">MYOLOGY / {modeLabel}</span><h2 title={selected?.label}>{selected?.label||'Muscular system'}</h2><p>{selected ? sides[selected.side]+' · '+labels[selected.region] : visibleIds.size+' visible source structures'}</p></div><span className="myo-instructions">Rotate · Pinch / scroll to zoom</span></div>
        <div className="myo-viewport">
          <MyologyCanvas selectedId={selectedId} visibleIds={visibleIds} frameRequest={frameRequest} onSelect={select} lowQuality={lowQuality} showSkeleton={showSkeleton} zoomRequest={zoomRequest} onSkeletonUnavailable={onSkeletonUnavailable} mode={mode} section={section} armed={armed} pins={pins} activePin={activePin} onPinCapture={capturePin} onInvalidPins={setInvalidPins} onPinError={onPinError} onPinSelect={selectPin}/>
          <div className="myo-compact-tools" role="group" aria-label="Quick model actions">
            <button type="button" aria-label="Reset camera" title="Reset camera" onClick={()=>frame(scope?Array.from(visibleIds):null,true)}><Compass size={20}/></button>
            <button type="button" aria-label={isIsolated?'Exit isolation':'Isolate selection'} title={isIsolated?'Exit isolation':'Isolate selection'} aria-pressed={!!isIsolated} disabled={!selectedVisible} onClick={toggleIsolation}><Crosshair size={20}/></button>
          </div>
          {expanded&&<button className="myo-return-model" type="button" onClick={()=>changeMobileLayout('model')}><Minimize2 size={18}/>Return</button>}
          <div className="myo-tools" aria-label="Model actions">
            <button type="button" title="Zoom in" aria-label="Zoom in" onClick={()=>setZoomRequest({factor:.8})}><ZoomIn size={18}/></button>
            <button type="button" title="Zoom out" aria-label="Zoom out" onClick={()=>setZoomRequest({factor:1.25})}><ZoomOut size={18}/></button>
            <button type="button" title="Focus selection" aria-label="Focus selection" disabled={!selectedVisible} onClick={()=>frame([selectedId])}><Focus size={19}/></button>
            <button type="button" title={isIsolated?'Exit isolation':'Isolate selection'} aria-label={isIsolated?'Exit isolation':'Isolate selection'} aria-pressed={!!isIsolated} disabled={!selectedVisible} onClick={toggleIsolation}><Crosshair size={19}/></button>
            <button type="button" title="Hide selection" aria-label="Hide selection" disabled={!selectedVisible||visibleIds.size===1} onClick={hide}><EyeOff size={19}/></button>
            <button type="button" title="Show all" aria-label="Show all structures" onClick={showAll}><Eye size={19}/></button>
            <button type="button" title="Reset workspace" aria-label="Reset workspace" onClick={reset}><RotateCcw size={19}/></button>
            <button type="button" aria-label="Toggle skeletal context" title={hybrid.skeleton?'Toggle skeletal context':'Skeletal context not aligned / unavailable'} disabled={!hybrid.skeleton} aria-pressed={showSkeleton} onClick={()=>setShowSkeleton(v=>!v)}><Layers3 size={19}/></button>
            <button type="button" aria-pressed={lowQuality} title="Reduce display resolution" aria-label="Low rendering quality" onClick={()=>setLowQuality(q=>!q)}><SlidersHorizontal size={19}/></button>
            <button type="button" aria-pressed={expanded} title={expanded?'Exit expanded model':'Expand model'} aria-label={expanded?'Exit expanded model':'Expand model'} onClick={()=>changeMobileLayout(expanded?'model':'full')}>{expanded?<Minimize2 size={19}/>:<Maximize2 size={19}/>}</button>
          </div>
          {(scopeNotice||showSkeleton)&&<div className="myo-scope-notice">{showSkeleton?'Skeletal context · provisional alignment':scopeNotice}</div>}
          {mode==='landmarks'&&pinMessage&&<div className="myo-pin-message" role="status"><span>{pinMessage}</span>{armed?<button type="button" onClick={cancelPin}>Cancel</button>:<button type="button" onClick={()=>setPinMessage('')}>Dismiss</button>}</div>}
        </div>
        <div className="myo-model-footer">
          <div className="myo-model-selection"><strong title={selected?.label}>{selected?selected.label:'Tap a muscle to study it'}</strong><span>{selected ? sides[selected.side]+' · '+(selectedVisible?'Visible':'Hidden') : visibleIds.size+' structures visible'}</span></div>
          <button className="myo-mobile-study" type="button" onClick={()=>changeMobileLayout('split')} aria-expanded={infoOpen}><BookOpen size={16}/>Details</button>
          <div className="myo-desktop-sources"><AnatomySourceCredits model={modelCredits}/></div>
        </div>
      </section>
      <aside className="myo-details" aria-label="Structure details">
        <div className="myo-sidebar-header myo-desktop-details-heading"><span className="myo-kicker">Anatomical intelligence</span><h2>Structure details</h2></div>
        <div className="myo-mobile-study-heading">
          <select aria-label="Study mode" value={mode} onChange={e=>changeMode(e.target.value)}>{STUDY_MODES.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select>
          <button type="button" aria-label={mobileView==='read'?'Return to interactive study':'Expand reading'} title={mobileView==='read'?'Interactive study':'Full reading'} onClick={()=>changeMobileLayout(mobileView==='read'?'split':'read')}>{mobileView==='read'?<Minimize2 size={19}/>:<Maximize2 size={19}/>}</button>
          <button type="button" aria-label="Close study panel" onClick={()=>changeMobileLayout('model')}><X size={20}/></button>
        </div>
        <div className="myo-detail-scroll" ref={detailScroll}>{mode==='landmarks'?<LandmarkStudy selected={selected} visible={selectedVisible} pins={pins} armed={armed} onArm={armPin} onCancel={cancelPin} onRemove={id=>{commitPins(previous=>previous.filter(p=>p.id!==id));if(activePin===id)setActivePin(null)}} onSelectPin={selectPin} activePin={activePin} onFocus={focusGeometry} onIsolate={isolateGeometry} onImport={importPins} validIds={validIds} geometryInvalid={invalidPins}/>:mode==='section'?<SectionStudy section={section} onChange={setSection} visibleCount={visibleIds.size} selected={selected} visible={selectedVisible} onFocus={focusGeometry} onIsolate={isolateGeometry}/>:<MuscleStudy key={selectedId||'none'} selected={selected} visible={selectedVisible} mode={mode} onModeChange={changeMode} layerCounts={layerCounts} activeLayer={activeLayer} onShowLayer={showLayer} onShowAll={showAll} region={region} side={side} getLinkedIds={getLinkedIds} onShowLinked={showLinked} onFocus={()=>{if(selectedVisible){frame([selectedId]);setMobileView('model')}}} onIsolate={isolate} skeletonAvailable={hybrid.skeleton} showSkeleton={showSkeleton} onToggleSkeleton={()=>{setShowSkeleton(v=>!v);setMobileView('model')}}/>}</div>
      </aside>
    </div>
    <MobileNavigation mode={mode} layout={expanded?'full':mobileView} onSelectMode={changeMobileMode} onSetLayout={changeMobileLayout} controls={modelControls} lowQuality={lowQuality} onQualityChange={setLowQuality}/>
  </main>
}
