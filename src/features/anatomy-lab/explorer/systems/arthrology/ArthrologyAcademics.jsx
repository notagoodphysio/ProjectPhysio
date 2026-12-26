import {useEffect,useMemo,useState} from 'react'
import {BookOpen,Search,ExternalLink,ArrowRight,Play,Pause,RotateCcw} from 'lucide-react'
import atlas from './data/jointAtlas.json'
import catalog from './data/arthrologyCatalog.json'
import {REFS,REGION_REFS} from './data/references.mjs'
import {gapAcademic} from './data/gapAcademics.mjs'
import {jointAcademic} from './data/jointAcademics.mjs'
import {tissueAcademic,baseName} from './data/tissueAcademics.mjs'
import {CLINICAL,ROM_ROWS,ADDITIONAL_ROM} from './data/clinicalStudy.mjs'
import imaging from './data/imagingCatalog.json'
import {QUESTIONS} from './data/academicQuiz.mjs'
import {MOTIONS} from './arthrologyMotion.mjs'
import {displayName} from './arthrologyState.mjs'
const map=new Map(catalog.records.map(r=>[r.id,r]))
const rlabel=id=>catalog.regions.find(r=>r.id===id)?.label||'Full body'
const byId=new Map(atlas.map(a=>[a.id,a]))
const BASE=import.meta.env.BASE_URL+'models/anatomy/arthrology/imaging/'
const modalities=['X-ray','MRI','CT','Ultrasound']
export function References({ids}){
 const refs=[...new Set(ids)].map(id=>REFS[id]).filter(Boolean)
 return refs.length?<details className="arth-refs"><summary>Reading references ({refs.length})</summary>{refs.map(r=><a key={r.url} href={r.url} target="_blank" rel="noreferrer">{r.title} <ExternalLink size={12}/></a>)}</details>:null
}
const rows=(entries)=><dl className="arth-dl">{entries.filter(([,value])=>value).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
function JointCard({target}){
 const d=jointAcademic(target)
 return <>{rows([['Classification',d.classification],['Articulating surfaces',d.surfaces],['Osteokinematics',d.motion],['Arthrokinematics & biomechanics',d.mechanics],['Stabilizing structures',d.stabilizers],['Clinical context',d.clinical]])}<p className="arth-muted">Joint-family academic description; named level/ray anatomy may vary. No exact local contact area or numerical motion inferred from meshes.</p><References ids={d.refs}/></>
}
export function StructureAcademics({row,onTarget,onMode}){
 const d=tissueAcademic(row),targets=atlas.filter(t=>t.evidence.includes(row.id))
 return <div className="arth-academic"><h4>Anatomy & function</h4>{rows([['Attachments / relationships',d.attachments],['Functional role',d.role]])}
 <p className="arth-muted">{d.specific?'Anatomy of the named structure, not verification of the source geometry.':'Context-level teaching; individual attachment or exact component requires further review.'}</p>
 <References ids={d.refs}/>
 {targets.length>0&&<details className="arth-refs"><summary>Related atlas targets ({targets.length})</summary>{targets.map(t=><button className="arth-link-button" key={t.id} onClick={()=>onTarget(t.id)}>{t.name}<ArrowRight size={14}/></button>)}</details>}
 <div className="arth-academic-actions"><button className="arth-secondary" onClick={()=>onMode('clinical')}>Clinical context</button><button className="arth-secondary" onClick={()=>onMode('imaging')}>Imaging</button></div>
 </div>
}
export function AtlasStudy({region,side,targetId,setTargetId,onShow,onMode}){
 const [query,setQuery]=useState(''),[filter,setFilter]=useState('all')
 const results=useMemo(()=>atlas.filter(t=>(region==='all'||t.region===region)&&(filter==='all'||(filter==='joints'?t.kind==='joint':filter==='gaps'?/No independent|Component|Likely alias|Provisional/.test(t.status):t.kind!=='joint'))&&t.name.toLowerCase().includes(query.toLowerCase())),[region,filter,query])
 const target=byId.get(targetId)
 const t=target&&(region==='all'||target.region===region)?target:(results[0]||null)
 const inSide=id=>{const r=map.get(id);return r&&(side==='both'||r.side===side||r.side==='unspecified')}
 // For per-ray/level cases explicitly show only the precise bony context; the
 // audit group mesh may contain multiple rays and is displayed separately.
 const precise=t?.context.length?t.context.filter(inSide):[]
 const evidence=t?.evidence.filter(inSide)||[]
 const gap=t?gapAcademic(t):null
 return <div className="arth-study arth-academic">
  <h3>Joint & ligament atlas</h3><p>420 audited targets · model relationships and source evidence</p>
  <label className="arth-field">Find atlas target<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search joint or ligament…" aria-label="Search atlas targets"/></label>
  <label className="arth-field">Coverage filter<select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All targets</option><option value="joints">Joints & articulations</option><option value="tissue">Supporting tissues</option><option value="gaps">Unresolved / provisional</option></select></label>
  <div className="arth-filter-bottom"><span>{results.length} matching targets</span><button onClick={()=>{setQuery('');setFilter('all')}}>Clear</button></div>
  <div className="arth-atlas-results" aria-label="Atlas target results">{results.map(x=><button key={x.id} onClick={()=>setTargetId(x.id)} aria-pressed={t?.id===x.id}><strong>{x.name}</strong><small>{x.status}</small></button>)}</div>
  {t&&<><h4>{t.name}</h4><div className="arth-note">{t.status}</div>
   {t.kind==='joint'?<JointCard target={t}/>:gap?<>{rows([['Anatomical relationships',gap.attachments],['Role',gap.role]])}<p className="arth-muted">Text-only anatomy; independent mesh identification is unresolved. These relationships are not inferred from model geometry.</p><References ids={gap.refs}/></>:evidence.length?<>{rows([['Attachments / relationships',tissueAcademic(map.get(evidence[0])).attachments],['Role',tissueAcademic(map.get(evidence[0])).role]])}<p className="arth-muted">Name-based source evidence; grouped or related tissue is not independent identification of this target.</p><References ids={tissueAcademic(map.get(evidence[0])).refs}/></>:<><p>No matching independently named runtime record was identified. Study the region; do not treat absent labels as proof of missing anatomy.</p><References ids={REGION_REFS[t.region]||['classification']}/></>}
   <h4>3D evidence</h4><p>{evidence.length} source records in selected side scope{precise.length?'; '+precise.length+' explicitly linked bones/cartilage':''}.</p>
   {precise.length>0&&<details className="arth-refs"><summary>Articulating bone context</summary>{precise.map(id=><p key={id}>{displayName(map.get(id))}</p>)}</details>}
   {precise.length>0&&<button className="arth-primary" onClick={()=>onShow(t,precise,'context')}>Show articulating bone context</button>}
   {evidence.length>0&&<button className="arth-secondary" onClick={()=>onShow(t,evidence,'evidence')}>Show source mesh evidence</button>}
   <details className="arth-refs"><summary>Coverage notes</summary><p>{t.notes}</p>{t.held.length>0&&<p>Held candidate(s) not loaded: {t.held.join(', ')}</p>}{evidence.slice(0,40).map(id=><div key={id}>{displayName(map.get(id))}</div>)}{evidence.length>40&&<p>Additional grouped records not listed.</p>}</details>
   <div className="arth-academic-actions"><button className="arth-secondary" onClick={()=>{setTargetId(t.id);onMode('clinical')}}>Clinical study</button><button className="arth-secondary" onClick={()=>{setTargetId(t.id);onMode('imaging')}}>Imaging</button></div>
  </>}
 </div>
}
export function studyRegion(region,row,targetId){
 const target=byId.get(targetId)
 if(target)return target.region
 if(row)return tissueAcademic(row).region
 return region==='all'?'knee':region
}
export function ClinicalStudy({region,row,targetId}){
 const [chosen,setChosen]=useState(null),current=chosen||studyRegion(region,row,targetId),c=CLINICAL[current]
 useEffect(()=>setChosen(null),[region,row?.id,targetId])
 const rom=ROM_ROWS.filter(x=>x[0]===current),extra=ADDITIONAL_ROM[current]
 return <div className="arth-study arth-academic"><h3>Clinical anatomy & biomechanics</h3><p>Education for supervised clinical learning; not a diagnostic or treatment tool.</p>
  <label className="arth-field">Clinical region<select value={current} onChange={e=>setChosen(e.target.value)}>{catalog.regions.map(r=><option key={r.id} value={r.id}>{r.label}</option>)}</select></label>
  <h4>Clinical conditions</h4><ul className="arth-acad-list">{c.conditions.map(x=><li key={x}>{x}</li>)}</ul>
  <h4>Palpation landmarks</h4><ul className="arth-acad-list">{c.landmarks.map(x=><li key={x}>{x}</li>)}</ul><p className="arth-muted">Text landmarks for anatomical study. Personal 3D pins are not validated landmark coordinates.</p>
  <h4>Special tests & assessment</h4>{c.tests.map(([name,purpose,meaning])=><details className="arth-test" key={name}><summary>{name}</summary><p><strong>Purpose:</strong> {purpose}</p><p><strong>Interpretation:</strong> {meaning}</p></details>)}
  <div className="arth-note">Special tests are adjuncts to history, examination and appropriate imaging. No universal sensitivity/specificity values are assigned; clinical accuracy varies with population, technique and reference standard. Do not stress suspected fractures, unstable joints or acute severe injuries.</div>
  <References ids={c.refs}/>
  <h4>Range of motion reference</h4>{rom.length?<><p>CDC study means, ages 20–44, in degrees. These are group means, not individual normal limits or rehabilitation targets. Shoulder flexion is total measured shoulder motion.</p><table className="arth-rom-table"><thead><tr><th>Motion</th><th>Female mean</th><th>Male mean</th></tr></thead><tbody>{rom.map(([,m,f,b])=><tr key={m}><td>{m}</td><td>{f.toFixed(1)}°</td><td>{b.toFixed(1)}°</td></tr>)}</tbody></table><References ids={['rom']}/></>:extra?<><p>{extra.label}. Values are educational comparisons, not individual normal limits.</p><table className="arth-rom-table"><thead><tr><th>Motion</th><th>Reference</th></tr></thead><tbody>{extra.rows.map(([motion,v])=><tr key={motion}><td>{motion}</td><td>{v}</td></tr>)}</tbody></table><References ids={[extra.ref,extra.extraRef].filter(Boolean)}/></>:<p>No quantitative reference value is bundled for this region. See movement descriptions in the atlas; ROM depends on measurement protocol and individual factors.</p>}
 </div>
}
function Figure({item}){
 const [error,setError]=useState(false)
 return <figure className="arth-imaging-figure">
  <figcaption><strong>{item.title}</strong><small>{item.context}</small></figcaption>
  {!error?<a href={BASE+item.file} target="_blank" rel="noreferrer"><img loading="lazy" src={BASE+item.file} alt={item.title+' — '+item.context} onError={()=>setError(true)}/></a>:<p className="arth-note">Local image failed to load. Open its original reference.</p>}
  <details className="arth-refs"><summary>Image source and licence</summary><p>{item.authors}. {item.article}. {item.figure}.</p><a target="_blank" rel="noreferrer" href={item.source}>Original reference</a><a target="_blank" rel="noreferrer" href={item.licenceUrl}>{item.licence}</a><p>{item.changes}</p></details>
 </figure>
}
export function ImagingStudy({region,row,targetId}){
 const [modality,setModality]=useState('X-ray'),[showRelated,setShowRelated]=useState(false),[chosenRegion,setChosenRegion]=useState(null)
 const t=byId.get(targetId),scope=chosenRegion||studyRegion(region,row,targetId)
 useEffect(()=>{setShowRelated(false);setChosenRegion(null)},[region,row?.id,targetId])
 const selectedName=row?baseName(row):null
 const exact=imaging.filter(i=>i.modality===modality&&(t?i.targets.includes(t.id):selectedName?i.names.includes(selectedName):false))
 const related=imaging.filter(i=>i.modality===modality&&i.region===scope&&!exact.includes(i))
 const browsing=!row&&!t||!!chosenRegion
 return <div className="arth-study arth-academic"><h3>Diagnostic imaging atlas</h3><p>{row&&!t?displayName(row):t?.name||rlabel(scope)}</p>
  <label className="arth-field">Browse region<select value={scope} onChange={e=>{setChosenRegion(e.target.value);setShowRelated(false)}}>{catalog.regions.map(r=><option key={r.id} value={r.id}>{r.label}</option>)}</select></label>
  <div className="arth-image-tabs" role="group" aria-label="Imaging modality">{modalities.map(m=><button key={m} aria-pressed={m===modality} onClick={()=>{setModality(m);setShowRelated(false)}}>{m}</button>)}</div>
  <p className="arth-muted">{modality==='X-ray'?'Radiographs primarily show bone and joint spaces; they do not directly delineate most ligaments.':modality==='CT'?'CT provides cross-sectional bony detail; displayed case images are not reconstructed from the 3D model.':modality==='MRI'?'MRI can depict soft tissue and cartilage in appropriate sequences. Example films are not registered to the 3D model.':'Ultrasound depicts accessible tissues in specific acoustic windows. Deep or intra-articular tissues may not be visible. Some published figures include diagrams or probe photos alongside real sonograms.'}</p>
  {!browsing&&<><h4>Selected structure / target examples</h4>{exact.length?exact.map(i=><Figure key={i.id} item={i}/>):<div className="arth-note">No cleared image directly mapped to this selection for {modality}. No unrelated image is substituted.</div>}</>}
  {(browsing||showRelated)&&<><h4>{rlabel(scope)} · regional context</h4><p className="arth-muted">These are regional examples, not necessarily images of the selected structure.</p>{(browsing?[...exact.filter(i=>i.region===scope),...related]:related).map(i=><Figure key={i.id} item={i}/>)}{!related.length&&(!browsing||!exact.filter(i=>i.region===scope).length)&&<p>No locally bundled {modality} example for this region.</p>}</>}
  {!browsing&&related.length>0&&<button className="arth-secondary" onClick={()=>setShowRelated(v=>!v)}>{showRelated?'Hide':'Show'} {related.length} regional examples</button>}
  <References ids={modality==='Ultrasound'?['us',...REGION_REFS[scope]||[]]:['imaging',...REGION_REFS[scope]||[]]}/>
  <p className="arth-muted">Educational source figures only; not a diagnostic viewer. No simulated scans. Laterality and clinical context are those of the published source, independent of the 3D side filter.</p>
 </div>
}
export function MotionStudy({motionId,motionSide,angle,setAngle,playing,setPlaying,onMotion,onMotionSide,region,compact,setLayout}){
 const def=MOTIONS.find(d=>d.id===motionId)||MOTIONS[0]
 return <div className="arth-study arth-academic"><h3>3D movement demonstrations</h3><label className="arth-field">Movement<select aria-label="Movement" value={def.id} onChange={e=>onMotion(e.target.value)}>{MOTIONS.map(d=><option key={d.id} value={d.id}>{d.label}</option>)}</select></label><label className="arth-field">Demonstration side<select aria-label="Demonstration side" value={motionSide} onChange={e=>onMotionSide(e.target.value)}><option value="R">Right</option><option value="L">Left</option></select></label>
  <h4>{def.label}</h4><div className="arth-note">Teaching model · rigid source bones · approximate pivot (gold marker)</div><p>{def.plane}. {def.note}</p>
  <label className="arth-field">Demonstration rotation <strong>{angle.toFixed(0)}°</strong><input aria-label="Demonstration angle" type="range" min={0} max={def.max} step={1} value={angle} onChange={e=>{setPlaying(false);setAngle(+e.target.value)}}/></label>
  <div className="arth-academic-actions"><button className="arth-primary" onClick={()=>setPlaying(p=>!p)}>{playing?<Pause size={18}/>:<Play size={18}/>} {playing?'Pause':'Play'}</button><button className="arth-secondary" onClick={()=>{setAngle(0);setPlaying(false)}}><RotateCcw size={17}/> Reset</button></div>
  {compact&&<button className="arth-secondary" onClick={()=>setLayout('split')}>Show model & controls</button>}
  <p className="arth-muted">The angle is an illustrative rotation from the native model pose, not measured ROM. Soft tissues are hidden during animation. No validated instantaneous axis, roll/glide translation, collision, ligament deformation or treatment simulation.</p><References ids={['movement','joints',...REGION_REFS[def.region]||[]]}/>
 </div>
}

export function AcademicQuiz({region}){
 const [index,setIndex]=useState(0),[selected,setSelected]=useState(null),[score,setScore]=useState(0)
 const pool=region==='all'?QUESTIONS:QUESTIONS.filter(q=>q[0]===region)
 const q=pool[index%pool.length],done=index>=pool.length
 useEffect(()=>{setIndex(0);setSelected(null);setScore(0)},[region])
 if(!pool.length)return <p>No questions in this region yet.</p>
 if(done)return <div className="arth-study"><h3>Quiz complete</h3><p>{score} of {pool.length} correct</p><button className="arth-primary" onClick={()=>{setIndex(0);setSelected(null);setScore(0)}}>Restart quiz</button></div>
 const [,question,correct,distractors,rationale,refs]=q
 const choices=[...distractors];choices.splice(index%4,0,correct)
 return <div className="arth-study"><h3>Academic quiz</h3><p>Question {index+1} of {pool.length} · {score} correct</p><h4>{question}</h4>
 {choices.map(c=><button className={'arth-quiz-choice '+(selected?(c===correct?'is-correct':c===selected?'is-wrong':''):'')} key={c} disabled={selected!==null} onClick={()=>{setSelected(c);if(c===correct)setScore(n=>n+1)}}>{c}</button>)}
 {selected&&<><p role="status">{selected===correct?'Correct.':'Not quite.'} {rationale}</p><References ids={refs}/><button className="arth-primary" onClick={()=>{setIndex(n=>n+1);setSelected(null)}}>{index+1===pool.length?'See results':'Next question'}</button></>}
 </div>
}
