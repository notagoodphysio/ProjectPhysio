import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import {
  Activity, ArrowLeft, BookOpen, Box, Crosshair, Eye, EyeOff, Focus,
  Layers3, RotateCcw, Search, SlidersHorizontal, X, ZoomIn, ZoomOut, Maximize2, Minimize2
} from 'lucide-react'
import AnatomySourceCredits from '../../engine/AnatomySourceCredits.jsx'
import MyologyCanvas from './MyologyCanvas.jsx'
import {
  MYOLOGY_MESHES, MYOLOGY_REGIONS, getMuscleMeshById, searchMuscleMeshes
} from './data/muscleRegistry.js'
import MuscleStudy, { ModeNav, REGIONS as labels, SIDES as sides, STUDY_MODES } from './MuscleStudy.jsx'
import { getDraftLayer, getMuscleStudy, ACADEMIC_COVERAGE, MESH_ACADEMIC_LINKS } from './data/muscleAcademicRegistry.js'
import { linkedMeshes, representGroup } from './data/studyNavigation.js'
import './Myology.css'
import hybrid from './data/hybridManifest.json'

const allIds = MYOLOGY_MESHES.map(r=>r.id)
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
  const [activeLayer,setActiveLayer]=useState(null)
  const [query,setQuery]=useState('')
  const [region,setRegion]=useState('')
  const [side,setSide]=useState('')
  const [selectedId,setSelectedId]=useState(null)
  const [scope,setScope]=useState(null) // null means all source meshes
  const [hidden,setHidden]=useState(()=>new Set())
  const [mobileView,setMobileView]=useState('model')
  const [lowQuality,setLowQuality]=useState(false)
  const [showSkeleton,setShowSkeleton]=useState(false)
  const onSkeletonUnavailable=useCallback(()=>setShowSkeleton(false),[])
  const [expanded,setExpanded]=useState(false)
  const [scopeNotice,setScopeNotice]=useState('')
  const [zoomRequest,setZoomRequest]=useState({factor:1})
  const [frameRequest,setFrameRequest]=useState({ids:null,resetDirection:true})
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
  const select=useCallback(id=>{setSelectedId(id)},[])
  const changeMode=next=>{setExpanded(false);setMode(next);if(detailScroll.current)detailScroll.current.scrollTop=0}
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
  const modeLabel=STUDY_MODES.find(m=>m[0]===mode)?.[1]||'Explore'
  return <main className="myo-page" data-expanded={expanded}>
    <header className="myo-header">
      <Link className="myo-back" to="/anatomy/explorer" aria-label="Back to Anatomy Explorer"><ArrowLeft size={21}/></Link>
      <div className="myo-brand-icon"><Activity strokeWidth={1.6}/></div>
      <div className="myo-brand"><span>NOTAGOODPHYSIO · ANATOMY LAB</span><h1>Myology</h1><p>The muscular anatomy workstation</p></div>
      <div className="myo-header-right"><span className="myo-prototype"><span/>V3.1 · Local preview</span></div>
    </header>
    <ModeNav mode={mode} onChange={changeMode} className="myo-desktop-modes"/>
    <nav className="myo-mobile-nav" aria-label="Myology workspace">
      {[['model','Model',Box],['browser','Muscles',Layers3],['study','Study',BookOpen]].map(([id,name,Icon])=>
        <button key={id} type="button" aria-pressed={mobileView===id} onClick={()=>{setMobileView(id);setExpanded(false)}}><Icon size={18}/>{name}</button>)}
    </nav>
    <div className="myo-workspace" data-view={mobileView}>
      <aside className="myo-browser" aria-label="Muscle browser">
        <div className="myo-sidebar-header"><span className="myo-kicker">Structure browser</span><h2>Muscular atlas</h2><p>{MYOLOGY_MESHES.length} source meshes · {ACADEMIC_COVERAGE.records} study records</p></div>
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
      <section className="myo-viewer" aria-label="Model workspace">
        <div className="myo-viewer-heading"><div><span className="myo-kicker">MYOLOGY / {modeLabel}</span><h2 title={selected?.label}>{selected?.label||'Muscular system'}</h2><p>{selected ? sides[selected.side]+' · '+labels[selected.region] : visibleIds.size+' visible source structures'}</p></div><span className="myo-instructions">Rotate · Pinch / scroll to zoom</span></div>
        <div className="myo-viewport">
          <MyologyCanvas selectedId={selectedId} visibleIds={visibleIds} frameRequest={frameRequest} onSelect={select} lowQuality={lowQuality} showSkeleton={showSkeleton} zoomRequest={zoomRequest} onSkeletonUnavailable={onSkeletonUnavailable}/>
          <div className="myo-tools" aria-label="Model actions">
            <button type="button" title="Zoom in" aria-label="Zoom in" onClick={()=>setZoomRequest({factor:.8})}><ZoomIn size={18}/></button>
            <button type="button" title="Zoom out" aria-label="Zoom out" onClick={()=>setZoomRequest({factor:1.25})}><ZoomOut size={18}/></button>
            <button type="button" title="Focus selection" aria-label="Focus selection" disabled={!selectedVisible} onClick={()=>frame([selectedId])}><Focus size={19}/></button>
            <button type="button" title="Isolate selection" aria-label="Isolate selection" disabled={!selectedId} onClick={isolate}><Crosshair size={19}/></button>
            <button type="button" title="Hide selection" aria-label="Hide selection" disabled={!selectedVisible||visibleIds.size===1} onClick={hide}><EyeOff size={19}/></button>
            <button type="button" title="Show all" aria-label="Show all structures" onClick={showAll}><Eye size={19}/></button>
            <button type="button" title="Reset workspace" aria-label="Reset workspace" onClick={reset}><RotateCcw size={19}/></button>
            <button type="button" aria-label="Toggle skeletal context" title={hybrid.skeleton?'Toggle skeletal context':'Skeletal context not aligned / unavailable'} disabled={!hybrid.skeleton} aria-pressed={showSkeleton} onClick={()=>setShowSkeleton(v=>!v)}><Layers3 size={19}/></button>
            <button type="button" aria-pressed={lowQuality} title="Reduce display resolution" aria-label="Low rendering quality" onClick={()=>setLowQuality(q=>!q)}><SlidersHorizontal size={19}/></button>
            <button type="button" aria-pressed={expanded} title={expanded?'Exit expanded model':'Expand model'} aria-label={expanded?'Exit expanded model':'Expand model'} onClick={()=>setExpanded(v=>!v)}>{expanded?<Minimize2 size={19}/>:<Maximize2 size={19}/>}</button>
          </div>
          {(scopeNotice||showSkeleton)&&<div className="myo-scope-notice">{showSkeleton?'Skeletal context · provisional alignment':scopeNotice}</div>}
        </div>
        <div className="myo-model-footer">
          <div className="myo-model-selection"><strong>{selected?selected.label:'Tap a structure'}</strong><span>{selected ? sides[selected.side]+' · '+(selectedVisible?'Visible':'Hidden')+' · '+(hybrid.structures[selectedId]?.source||'Reference') : visibleIds.size+' visible'}</span></div>
          {selected&&<button className="myo-mobile-study" type="button" onClick={()=>{setExpanded(false);setMobileView('study')}}><BookOpen size={17}/>Study</button>}
          <AnatomySourceCredits model={modelCredits}/>
        </div>
      </section>
      <aside className="myo-details" aria-label="Structure details">
        <div className="myo-sidebar-header"><span className="myo-kicker">Anatomical intelligence</span><h2>Structure details</h2></div>
        <ModeNav mode={mode} onChange={changeMode} className="myo-study-modes"/>
        <div className="myo-detail-scroll" ref={detailScroll}><MuscleStudy key={selectedId||'none'} selected={selected} visible={selectedVisible} mode={mode} onModeChange={changeMode} layerCounts={layerCounts} activeLayer={activeLayer} onShowLayer={showLayer} onShowAll={showAll} region={region} side={side} getLinkedIds={getLinkedIds} onShowLinked={showLinked} onFocus={()=>{if(selectedVisible){frame([selectedId]);setMobileView('model')}}} onIsolate={isolate} skeletonAvailable={hybrid.skeleton} showSkeleton={showSkeleton} onToggleSkeleton={()=>{setShowSkeleton(v=>!v);setMobileView('model')}}/></div>
      </aside>
    </div>
  </main>
}
