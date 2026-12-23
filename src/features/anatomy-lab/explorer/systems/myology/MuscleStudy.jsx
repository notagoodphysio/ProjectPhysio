import { useMemo, useState } from 'react'
import { BookOpen, Info, Layers3, Crosshair, Activity, Network, Stethoscope, Scan, GraduationCap, ExternalLink, Box, Scissors } from 'lucide-react'
import { MYOLOGY_ATTACHMENT_SOURCE_NAMES } from './data/muscleRegistry.js'
import {ACADEMIC_MUSCLES,ACADEMIC_COVERAGE,getAcademicMuscle,getMuscleStudy,searchAcademicMuscles,createMuscleQuiz} from './data/muscleAcademicRegistry.js'
import {matchSummary} from './data/studyNavigation.js'
import {IMAGING_MODALITIES,findMyologyImaging} from './data/myologyImagingCatalog.js'

export const STUDY_MODES=[
  ['explore','Explore',Box],['landmarks','Landmarks',Crosshair],['layers','Layers',Layers3],['attachments','Attachments',Network],['section','Section',Scissors],
  ['function','Function',Activity],['neurovascular','Neurovascular',Network],
  ['clinical','Clinical',Stethoscope],['imaging','Imaging',Scan],['quiz','Quiz',GraduationCap]
]
export const LAYER_LABELS={superficial:'Superficial',intermediate:'Intermediate',deep:'Deep',supporting:'Supporting tissues',unclassified:'Unclassified'}
export const REGIONS={head:'Head',neck:'Neck',back:'Back',thorax:'Thorax',abdomen:'Abdomen',pelvis:'Pelvis','upper-limb':'Upper limb','lower-limb':'Lower limb',unassigned:'Unclassified'}
export const SIDES={left:'Left',right:'Right',unspecified:'Unspecified',unresolved:'Needs review'}

export function ModeNav({mode,onChange,className=''}) {
  return <nav className={'myo-mode-nav '+className} aria-label="Learning modes">
    {STUDY_MODES.map(([id,label,Icon])=><button key={id} type="button" aria-pressed={id===mode} onClick={()=>onChange(id)}><Icon size={17} strokeWidth={1.7}/><span>{label}</span></button>)}
  </nav>
}

function Fact({label,children}) {
  return <div className="myo-fact"><strong>{label}</strong><p>{children}</p></div>
}
function Note({children}) {
  return <div className="myo-review"><Info size={17}/><span>{children}</span></div>
}
function References({record}) {
  if(!record)return null
  return <details className="myo-source-details"><summary>Academic reading references</summary>
    <ul>{record.references.map(r=><li key={r.url}><a href={r.url} target="_blank" rel="noreferrer">{r.label} <ExternalLink size={12}/></a></li>)}</ul>
    <p>Regional reading references for the draft summary. Individual facts and model correspondence still require academic review.</p>
  </details>
}
function Attachments({record,selected,skeletonAvailable,showSkeleton,onToggleSkeleton}){
  const [q,setQ]=useState('')
  const matches=MYOLOGY_ATTACHMENT_SOURCE_NAMES.filter(n=>!q.trim()||n.toLowerCase().includes(q.trim().toLowerCase()))
  return <>
    {record?<><Fact label="Origin">{record.origin}</Fact><Fact label="Insertion">{record.insertion}</Fact></>:<Note>Choose a linked muscle to study origin and insertion.</Note>}
    {selected&&skeletonAvailable&&<button type="button" className="myo-primary" onClick={onToggleSkeleton}>{showSkeleton?'Hide skeletal context':'Show skeletal context in 3D'}</button>}
    <p className="myo-muted">Bone context is optional. Exact attachment coordinates are not registered.</p>
    <details className="myo-source-details"><summary>Unmapped attachment source inventory ({MYOLOGY_ATTACHMENT_SOURCE_NAMES.length})</summary>
      <label className="myo-field">Search source names<input value={q} onChange={e=>setQ(e.target.value)} placeholder="Name or bone"/></label>
      <p>{matches.length} matches · showing up to 20</p>
      <ul>{matches.slice(0,20).map(name=><li key={name}>{name}</li>)}</ul>
    </details>
  </>
}
function SummarySearch({field,label,placeholder,region,side,getLinkedIds,onShowLinked,onReference,selected}){
  const [q,setQ]=useState('')
  const [regional,setRegional]=useState(false)
  const [sideOnly,setSideOnly]=useState(false)
  const actualRegion=regional?(selected?.region||region):''
  const actualSide=sideOnly?(selected?.side||side):''
  const matches=useMemo(()=>matchSummary(ACADEMIC_MUSCLES,field,q,actualRegion),[field,q,actualRegion])
  const matchIds=matches.map(r=>r.id)
  const count=getLinkedIds(matchIds,actualRegion,actualSide).length
  return <div className="myo-fact"><strong>{label}</strong>
    <label className="myo-field">Search study summaries<input value={q} onChange={e=>setQ(e.target.value)} placeholder={placeholder}/></label>
    {(selected?.region||region)&&<label className="myo-checkbox"><input type="checkbox" checked={regional} onChange={e=>setRegional(e.target.checked)}/>Current region only</label>}
    {(selected?.side||side)&&<label className="myo-checkbox"><input type="checkbox" checked={sideOnly} onChange={e=>setSideOnly(e.target.checked)}/>Current side only</label>}
    {q.trim()&&<>
      <p>{matches.length} study records · {count} linked source meshes</p>
      <button type="button" className="myo-primary" disabled={!count} onClick={()=>{if(onShowLinked(matchIds,{region:actualRegion,side:actualSide,label:'Study-summary matches'}))onReference(null)}}>Show {count} matching meshes in 3D</button>
      <div className="myo-reference-results">{matches.slice(0,20).map(r=>{
        const n=getLinkedIds([r.id],actualRegion,actualSide).length
        return <button key={r.id} type="button" onClick={()=>{if(onShowLinked([r.id],{region:actualRegion,side:actualSide,label:r.name}))onReference(null);else onReference(r.id)}}>{r.name}<small>{n?n+' provisional mesh link(s) · Show in 3D':'Read academic reference only'}</small></button>
      })}</div>
      {!matches.length&&<p>No matching summaries.</p>}
      {matches.length>20&&<p>First 20 records shown; the group button includes all linked matches.</p>}
    </>}
    <p className="myo-muted">Text matches from draft summaries, not validated muscle activation or nerve pathways.</p>
  </div>
}
function FunctionStudy({record,...props}){
  return <>
    {record&&<Fact label="Actions and functional anatomy">{record.action}</Fact>}
    <SummarySearch {...props} field="action" label="Movement explorer" placeholder="e.g. extension"/>
  </>
}
function NeurovascularStudy({record,...props}){
  const [field,setField]=useState('innervation')
  return <>
    {record?<><Fact label="Motor innervation">{record.innervation}</Fact><Fact label="Arterial supply">{record.bloodSupply}</Fact></>:<Note>Select a linked muscle to read its nerve and blood supply.</Note>}
    <div className="myo-study-actions"><button className="myo-secondary" type="button" aria-pressed={field==='innervation'} onClick={()=>setField('innervation')}>Nerve search</button><button className="myo-secondary" type="button" aria-pressed={field==='bloodSupply'} onClick={()=>setField('bloodSupply')}>Artery search</button></div>
    <SummarySearch key={field} {...props} field={field} label={field==='innervation'?'Find muscles by nerve':'Find muscles by arterial supply'} placeholder={field==='innervation'?'e.g. axillary':'e.g. circumflex'}/>
  </>
}
function LayerStudy({layerCounts,activeLayer,onShowLayer,onShowAll,regionLabel,side}){
  return <><h4>Layer explorer</h4><p className="myo-muted">Filter the model using draft academic depth categories. This is a visibility tool, not validated anatomical dissection.</p>
    <Fact label="Current filters">{regionLabel} · {SIDES[side]||'All sides'}</Fact>
    <div className="myo-layer-grid">
      {Object.entries(LAYER_LABELS).map(([id,label])=><button key={id} type="button" aria-pressed={activeLayer===id} disabled={!layerCounts[id]} onClick={()=>onShowLayer(id)}><span>{label}</span><strong>{layerCounts[id]||0}</strong></button>)}
    </div>
    <button type="button" className="myo-primary" onClick={onShowAll}>Show all structures</button>
    <p className="myo-muted">Choose the region in the muscle browser to restrict layer selection.</p>
  </>
}
function Imaging({record,selected,region}){
  const actualRegion=record?.region||selected?.region||region
  const name=record?.name
  const [choice,setChoice]=useState(null)
  const [all,setAll]=useState(false)
  const [imageId,setImageId]=useState('')
  const [failed,setFailed]=useState('')
  const counts=Object.fromEntries(IMAGING_MODALITIES.map(m=>[m,findMyologyImaging(m,actualRegion,name,all).length]))
  const mode=choice||IMAGING_MODALITIES.find(m=>counts[m]>0)||IMAGING_MODALITIES[0]
  const results=findMyologyImaging(mode,actualRegion,name,all)
  const current=results.find(r=>r.id===imageId)||results[0]
  const alternatives=IMAGING_MODALITIES.filter(m=>m!==mode&&counts[m]>0)
  const changeMode=m=>{setChoice(m);setImageId('');setFailed('')}
  return <>
    <div className="myo-segments">{IMAGING_MODALITIES.map(m=><button type="button" key={m} aria-pressed={m===mode} onClick={()=>changeMode(m)}>{m}<small>{counts[m]} {counts[m]===1?'reference':'references'}</small></button>)}</div>
    <label className="myo-checkbox"><input type="checkbox" checked={all} onChange={e=>{setAll(e.target.checked);setImageId('');setFailed('')}}/>Browse all regional references</label>
    {current?<div className="myo-fact">
      <label className="myo-field">Reference ({results.length})<select value={current.id} onChange={e=>{setImageId(e.target.value);setFailed('')}}>{results.map(r=><option key={r.id} value={r.id}>{r.name}</option>)}</select></label>
      <h4>{current.name}</h4>
      <div className="myo-pills"><span>Regional reference</span>{current.pathology&&<span>Clinical case / variation</span>}</div>
      {current.media==='source-link'?<Note>Open the original source to view the scan sequence.</Note>:failed===current.id?<Note>External image preview unavailable. The original source remains accessible below.</Note>:<img key={current.id} className="myo-scan" src={current.image} alt={current.name} loading="lazy" referrerPolicy="no-referrer" onError={()=>setFailed(current.id)}/>}
      <p>{current.context}</p>
      <div className="myo-image-credit">{current.credit} · {current.licence}</div>
      <a className="myo-source-link" href={current.source} target="_blank" rel="noreferrer">Open original and licence <ExternalLink size={14}/></a>
    </div>:<div className="myo-fact"><strong>No {mode} reference linked</strong><p>No scan of this modality is currently linked to {all?'the catalogue':REGIONS[actualRegion]||'this region'}.</p>
      {alternatives.map(m=><button key={m} type="button" className="myo-secondary" onClick={()=>changeMode(m)}>View {m} ({counts[m]}) instead</button>)}
      {!all&&<button className="myo-primary" type="button" onClick={()=>{setAll(true);setImageId('');setFailed('')}}>Browse other regions</button>}
    </div>}
    <p className="myo-muted">Educational external images and cases; no image is a registered scan of the 3D model.</p>
  </>
}
function Quiz({record}){
  const questions=useMemo(()=>createMuscleQuiz(record),[record])
  const [index,setIndex]=useState(0)
  const [answers,setAnswers]=useState({})
  const finished=index>=questions.length
  const score=questions.filter(q=>answers[q.id]===q.correct).length
  const active=questions[index]
  if(!questions.length)return <Note>Choose a linked academic muscle to start five recall questions.</Note>
  const reset=()=>{setIndex(0);setAnswers({})}
  return <>
    <span className="myo-kicker">Study record recall · {questions.length} questions</span>
    {finished?<div className="myo-fact"><h3>{score} / {questions.length}</h3><p>Review the draft record and repeat when ready.</p><button type="button" className="myo-primary" onClick={reset}>Try again</button></div>:
      <div className="myo-fact">
        <div className="myo-quiz-progress"><span>Question {index+1} of {questions.length}</span><span>{score} correct</span></div>
        <progress value={index+1} max={questions.length}/>
        <h4>{active.prompt}</h4>
        <div className="myo-quiz-options">{active.options.map((option,i)=><button key={i} type="button" disabled={answers[active.id]!==undefined} data-result={answers[active.id]!==undefined?(i===active.correct?'correct':i===answers[active.id]?'incorrect':'') : ''} onClick={()=>setAnswers(prev=>({...prev,[active.id]:i}))}>{option}</button>)}</div>
        {answers[active.id]!==undefined&&<><Note>{answers[active.id]===active.correct?'Correct. ':'Review this answer. '}{active.explanation}</Note><button type="button" className="myo-primary" onClick={()=>setIndex(i=>i+1)}>{index===questions.length-1?'View results':'Next question'}</button></>}
      </div>}
    <p className="myo-muted">Practice checks the draft summary, not a validated examination item bank.</p>
  </>
}

export default function MuscleStudy({selected,visible,mode,onModeChange,layerCounts,activeLayer,onShowLayer,onShowAll,region,side,getLinkedIds,onShowLinked,onFocus,onIsolate,skeletonAvailable,showSkeleton,onToggleSkeleton}) {
  const [referenceId,setReferenceId]=useState(null)
  const [search,setSearch]=useState('')
  const study=selected?getMuscleStudy(selected.id):{link:null,record:null}
  const reference=referenceId?getAcademicMuscle(referenceId):null
  const record=reference||study.record
  const matches=useMemo(()=>searchAcademicMuscles(search).slice(0,15),[search])
  const setRef=id=>setReferenceId(id)
  const chooseRef=id=>{onModeChange('explore');if(onShowLinked([id],{side,label:getAcademicMuscle(id)?.name||'Academic selection'})){setRef(null)}else setRef(id)}
  const searchProps={region,side,getLinkedIds,onShowLinked,onReference:setRef,selected}
  const quizKey=record?.id||'empty'
  return <div className="myo-study-content">
    <div className="myo-study-intro">
      <span className="myo-kicker">{reference?'Academic reference only':selected?'Selected source structure':'Muscle study'}</span>
      <h3>{reference?.name||selected?.label||'Select a structure'}</h3>
      {selected&&!reference&&<div className="myo-pills"><span>{SIDES[selected.side]}</span><span>{REGIONS[selected.region]}</span>{!visible&&<span>Hidden</span>}</div>}
      {reference&&<button className="myo-secondary" type="button" onClick={()=>setRef(null)}>Return to selected structure</button>}
      {record&&<details className="myo-source-details"><summary>Academic draft · review pending</summary><p className="myo-review-disclosure">{reference?'Reference only; this does not identify the selected mesh.':study.link?.scope==='parent-or-group'?'Parent or group summary; individual subdivision may differ.':'Provisional source-name link; geometry not verified.'}</p></details>}
      {selected&&visible&&!reference&&<div className="myo-study-actions"><button type="button" className="myo-secondary" onClick={onFocus}>Focus in 3D</button><button type="button" className="myo-secondary" onClick={onIsolate}>Isolate in 3D</button></div>}
      {record&&getLinkedIds([record.id],'',selected?.side||side).length>1&&<button type="button" className="myo-primary" onClick={()=>{if(onShowLinked([record.id],{side:selected?.side||side,label:record.name}))setRef(null)}}>View linked muscle group in 3D</button>}
      {!selected&&!reference&&<p className="myo-muted">Tap the model or choose a muscle in the browser. You can also open the academic index below.</p>}
      {selected&&!record&&<Note>{study.link?.note||'No academic record has been linked.'}</Note>}
    </div>
    {mode==='explore'&&<>
      {record&&<>
        <Fact label="Academic muscle">{record.name}</Fact>
        <Fact label="Origin">{record.origin}</Fact><Fact label="Insertion">{record.insertion}</Fact>
        <Fact label="Actions">{record.action}</Fact><Fact label="Innervation">{record.innervation}</Fact><Fact label="Blood supply">{record.bloodSupply}</Fact>
      </>}
      {selected&&!record&&study.link?.referenceRecordIds?.length>0&&<div className="myo-fact"><strong>Possible academic references — not geometry matches</strong><div className="myo-reference-results">{study.link.referenceRecordIds.map(id=><button key={id} type="button" onClick={()=>setRef(id)}>{getAcademicMuscle(id).name}</button>)}</div></div>}
      <details className="myo-source-details"><summary>Academic index ({ACADEMIC_COVERAGE.records} records)</summary>
        <label className="myo-field">Search by muscle, action or nerve<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search academic records"/></label>
        <div className="myo-reference-results">{matches.map(r=><button key={r.id} type="button" onClick={()=>chooseRef(r.id)}>{r.name}<small>{getLinkedIds([r.id],'',side).length?'Show linked meshes in 3D':'Academic reference only'}</small></button>)}</div>
        <p>Showing up to 15 matching records. Some are references with no confirmed geometry match.</p>
      </details>
      <details className="myo-source-details"><summary>Academic database coverage</summary><p>{ACADEMIC_COVERAGE.linked} source meshes have draft links; {ACADEMIC_COVERAGE.supporting} are supporting structures; {ACADEMIC_COVERAGE.unresolved} need identity review.</p><p>{ACADEMIC_COVERAGE.records} study records · {ACADEMIC_COVERAGE.clinicalNotes} specific clinical study notes. All draft.</p></details>
    </>}
    {mode==='layers'&&<LayerStudy layerCounts={layerCounts} activeLayer={activeLayer} onShowLayer={onShowLayer} onShowAll={onShowAll} regionLabel={REGIONS[region]||'All regions'} side={side}/>}
    {mode==='attachments'&&<Attachments record={record} selected={selected} skeletonAvailable={skeletonAvailable} showSkeleton={showSkeleton} onToggleSkeleton={onToggleSkeleton}/>}
    {mode==='function'&&<FunctionStudy record={record} {...searchProps}/>}
    {mode==='neurovascular'&&<NeurovascularStudy record={record} {...searchProps}/>}
    {mode==='clinical'&&(record?<><Fact label="Clinical study note">{record.clinicalNote||'A muscle-specific clinical entry is not yet authored.'}</Fact><Fact label="Functional study focus">{record.action}</Fact><Fact label="Motor nerve to review">{record.innervation}</Fact><Note>Educational reference. Formal palpation, diagnostic tests, grading and treatment protocols require separate validated content.</Note></>:<Note>Select a linked academic record for clinical study.</Note>)}
    {mode==='imaging'&&<Imaging key={(record?.id||selected?.id||region||'all')} record={record} selected={selected} region={region}/>}
    {mode==='quiz'&&<Quiz key={quizKey} record={record}/>}
    <References record={record}/>
    {selected&&<details className="myo-source-details"><summary>Source mesh and review details</summary><p>{selected.meshName}</p><p>{selected.reviewFlags.join(' · ')||'No source flags recorded'}</p><ul>{selected.sourceCollections.map(c=><li key={c}>{c}</li>)}</ul></details>}
  </div>
}
