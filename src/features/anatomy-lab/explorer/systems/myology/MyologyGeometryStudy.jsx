import { useRef, useState } from 'react'
import { Crosshair, Download, Upload, Info, Scissors, Trash2 } from 'lucide-react'
import { getMuscleStudy } from './data/muscleAcademicRegistry.js'
import { getMuscleMeshById } from './data/muscleRegistry.js'
import { PIN_KINDS, PIN_LIMIT, DEFAULT_SECTION, pinExport, validatePinFile } from './data/myologyStudyGeometry.js'
import asset from './data/myologyStudyAsset.json'

export function LandmarkStudy({selected,visible,pins,armed,onArm,onCancel,onRemove,onSelectPin,activePin,onFocus,onIsolate,onImport,validIds,geometryInvalid}) {
  const [kind,setKind]=useState('surface')
  const [label,setLabel]=useState('')
  const [message,setMessage]=useState('')
  const input=useRef(null)
  const record=selected?getMuscleStudy(selected.id).record:null
  const matching=selected?pins.filter(p=>p.structureId===selected.id):pins
  const unresolved=new Set(geometryInvalid)
  const exportPins=()=>{
    const blob=new Blob([JSON.stringify(pinExport(pins,asset),null,2)+'\n'],{type:'application/json'})
    const url=URL.createObjectURL(blob)
    const a=document.createElement('a')
    a.href=url;a.download='notagoodphysio-myology-study-pins-'+new Date().toISOString().replace(/[:.]/g,'-')+'.json'
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)
    setMessage('Study file downloaded. Keep it to restore your pins later.')
  }
  const importPins=async e=>{
    const file=e.target.files?.[0];e.target.value=''
    if(!file)return
    try{
      if(file.size>256*1024)throw Error('Study file is too large.')
      const next=validatePinFile(JSON.parse(await file.text()),asset,validIds)
      onImport(next)
      setMessage('Study pins loaded. Unresolved mesh faces will be flagged.')
    }catch(err){setMessage(err.message||'Could not import the study file.')}
  }
  return <div className="myo-study-content myo-geometry-study">
    <h3>Landmarks</h3>
    <p className="myo-muted">Select a muscle and place your own study pins on its surface. These are unverified observations, not registered anatomical landmarks.</p>
    <div className="myo-fact">
      <strong>{selected?.label||'Select a muscle'}</strong>
      {selected&&visible&&<div className="myo-study-actions"><button className="myo-secondary" type="button" onClick={onFocus}>Focus in 3D</button><button className="myo-secondary" type="button" onClick={onIsolate}>Isolate in 3D</button></div>}
      {selected&&!visible&&<p>Reveal the selected structure before placing a pin.</p>}
      {selected&&record&&<details className="myo-source-details"><summary>Attachment reading reference</summary><p>Draft academic summary for {record.name}; individual subdivisions may differ.</p><p><b>Origin:</b> {record.origin}</p><p><b>Insertion:</b> {record.insertion}</p></details>}
      <label className="myo-field">Pin type<select value={kind} disabled={!!armed} onChange={e=>setKind(e.target.value)}>{Object.entries(PIN_KINDS).map(([id,name])=><option key={id} value={id}>{name}</option>)}</select></label>
      <label className="myo-field">Label (optional)<input maxLength={100} value={label} disabled={!!armed} onChange={e=>setLabel(e.target.value)} placeholder={PIN_KINDS[kind]}/></label>
      {armed?<button className="myo-secondary" type="button" onClick={onCancel}>Cancel placement</button>:<button className="myo-primary" type="button" disabled={!selected||!visible||pins.length>=PIN_LIMIT} onClick={()=>{setMessage('');onArm({kind,label:label.trim()||PIN_KINDS[kind]});setLabel('')}}><Crosshair size={16}/> Place study pin</button>}
      {armed&&<p role="status">Tap the selected muscle surface to place one pin.</p>}
    </div>
    <div className="myo-fact">
      <strong>{selected?'Pins on selected structure':'Study pins'} ({matching.length})</strong>
      {!matching.length&&<p>No pins yet.</p>}
      <div className="myo-pin-list">{matching.map(p=><div className="myo-pin-row" key={p.id}>
        <button type="button" className="myo-secondary" aria-pressed={activePin===p.id} disabled={unresolved.has(p.id)} onClick={()=>onSelectPin(p)}><span>{p.label}</span><small>{getMuscleMeshById(p.structureId)?.label} · {unresolved.has(p.id)?'Unresolved face':'Unverified'}</small></button>
        <button type="button" className="myo-secondary myo-pin-delete" aria-label={'Remove '+p.label} onClick={()=>onRemove(p.id)}><Trash2 size={16}/></button>
      </div>)}</div>
    </div>
    <div className="myo-fact">
      <strong>Session collection · {pins.length}/{PIN_LIMIT}</strong>
      <p>Pins disappear on reload unless exported. Import a file from the same geometry version.</p>
      <div className="myo-study-actions"><button type="button" className="myo-secondary" disabled={!pins.length} onClick={exportPins}><Download size={17}/> Export</button><button type="button" className="myo-secondary" disabled={!!armed} onClick={()=>input.current?.click()}><Upload size={17}/> Import</button></div>
      <input ref={input} type="file" accept=".json,application/json" hidden onChange={importPins}/>
      {message&&<p role="status">{message}</p>}
    </div>
  </div>
}

export function SectionStudy({section,onChange,visibleCount,selected,visible,onFocus,onIsolate}) {
  const update=patch=>onChange({...section,...patch})
  return <div className="myo-study-content myo-geometry-study">
    <h3>Section</h3>
    <div className="myo-fact">
      <strong>Interactive clipping plane</strong>
      <button type="button" className="myo-primary" aria-pressed={section.enabled} onClick={()=>update({enabled:!section.enabled})}><Scissors size={16}/>{section.enabled?'Clipping on — turn off':'Clipping off — turn on'}</button>
      <div className="myo-plane-grid" aria-label="Section plane">
        {[['transverse','Transverse'],['sagittal','Sagittal'],['coronal','Coronal']].map(([id,name])=><button type="button" className="myo-secondary" key={id} aria-pressed={section.plane===id} onClick={()=>update({plane:id,enabled:true})}>{name}</button>)}
      </div>
      <label className="myo-field myo-plane-range">Plane position <output>{section.position}%</output><input type="range" min={0} max={100} step={1} value={section.position} disabled={!section.enabled} onChange={e=>update({position:Number(e.target.value)})}/></label>
      <div className="myo-study-actions"><button className="myo-secondary" type="button" aria-pressed={section.flipped} onClick={()=>update({flipped:!section.flipped,enabled:true})}>Flip side</button><button className="myo-secondary" type="button" onClick={()=>onChange({...DEFAULT_SECTION})}>Reset plane</button></div>
      <p>{visibleCount} visible source meshes · plane travels across their bounds.</p>
      {selected&&visible&&<div className="myo-study-actions"><button className="myo-secondary" type="button" onClick={onFocus}>Focus selection</button><button className="myo-secondary" type="button" onClick={onIsolate}>Isolate for section</button></div>}
    </div>
    <div className="myo-review"><Info size={17}/><span>Live cutaway of model surfaces along the model axes. This is not an MRI/CT slice, internal tissue reconstruction, or anatomically verified section plane.</span></div>
  </div>
}
