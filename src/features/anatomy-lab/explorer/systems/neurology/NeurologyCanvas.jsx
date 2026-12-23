import { Component, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import atlas from './data/neurologyCatalog.json'
const BASE=import.meta.env.BASE_URL+'models/anatomy/neurology/'
const byId=new Map(atlas.records.map(r=>[r.id,r]))
const filesByName=new Map([atlas.body,...atlas.brain.chunks].map(f=>[f.file,f]))
const COLORS={'Cortical regions':'#cf9886','White matter and tracts':'#ede1b5','Deep nuclei and diencephalon':'#d5a4c1','Ventricles and associated structures':'#9bcddd','Brainstem regions':'#c99b76','Cerebellar source subdivisions':'#be9b83','Other brain and associated structures':'#caa6bc','Surface sulci':'#b8a5ce','Brachial plexus and upper limb':'#e7c88a','Lumbosacral and lower limb nerves':'#e8ca8c','Cranial nerves and branches':'#e5b66f','Autonomic nerves':'#f0b993','Spinal roots and ganglia':'#e2c9a7'}
function dispose(root){
 const g=new Set(),m=new Set()
 root.traverse(n=>{if(n.isMesh){g.add(n.geometry);for(const mat of Array.isArray(n.material)?n.material:[n.material])m.add(mat)}})
 g.forEach(x=>x?.dispose());m.forEach(x=>x?.dispose())
}
function prepare(scenes,scope,files){
 const root=new THREE.Group(),native=new THREE.Group(),parts=new Map(),meshIds=new Map(),boxes=new Map(),expected=new Set(files.flatMap(f=>filesByName.get(f).records))
 root.add(native)
 for(const scene of scenes){
  native.add(scene)
  function visit(node,inherited){
   let id=inherited
   if(node.userData?.ngpStructureId!==undefined){
    id=node.userData.ngpStructureId;const row=byId.get(id)
    if(!expected.has(id)||!row||parts.has(id)||row.geometry!==scope||node.userData.ngpMeshName!==row.meshName)throw Error('Model and registry identity mismatch: '+id)
    parts.set(id,[])
   }
   if(node.isMesh){
    if(!id||!parts.has(id))throw Error('Unmapped mesh in local atlas.')
    parts.get(id).push(node);meshIds.set(node,id)
   }
   node.children.forEach(c=>visit(c,id))
  }
  visit(scene,null)
 }
 if(parts.size!==expected.size||[...parts].some(([,v])=>!v.length))throw Error('Incomplete loaded model identity set.')
 const b=scope==='body'?atlas.body.bounds:atlas.brain.bounds
 const center=new THREE.Vector3(...b.center),size=new THREE.Vector3(...b.max).sub(new THREE.Vector3(...b.min)),long=Math.max(...size.toArray())
 if(!Number.isFinite(long)||long<=0)throw Error('Invalid source bounds.')
 native.position.copy(center).multiplyScalar(-1);root.scale.setScalar(2/long)
 if(scope==='brain')root.rotation.x=-Math.PI/2 // display rotation only, not anatomical registration
 root.updateMatrixWorld(true)
 for(const [id,meshes] of parts){
  const box=new THREE.Box3()
  for(const mesh of meshes)box.union(new THREE.Box3().setFromObject(mesh))
  if(box.isEmpty()||![...box.min.toArray(),...box.max.toArray()].every(Number.isFinite))throw Error('Invalid structure bounds: '+id)
  boxes.set(id,box)
 }
 return {root,native,parts,meshIds,boxes}
}
function fit(camera,controls,box,aspect,reset){
 if(!controls||box.isEmpty()||aspect<=0)return
 const center=box.getCenter(new THREE.Vector3()),dir=reset?new THREE.Vector3(0,0,1):camera.position.clone().sub(controls.target).normalize()
 if(dir.lengthSq()<.5)dir.set(0,0,1)
 let right=new THREE.Vector3().crossVectors(camera.up,dir).normalize();if(right.lengthSq()<.5)right.set(1,0,0)
 const up=new THREE.Vector3().crossVectors(dir,right).normalize(),tanY=Math.tan(THREE.MathUtils.degToRad(camera.fov/2)),tanX=tanY*aspect
 let d=.005
 for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){
  const c=new THREE.Vector3(x,y,z).sub(center)
  d=Math.max(d,c.dot(dir)+1.12*Math.max(Math.abs(c.dot(right))/tanX,Math.abs(c.dot(up))/tanY))
 }
 camera.position.copy(center).addScaledVector(dir,d+.012);controls.target.copy(center);camera.near=.0003;camera.far=Math.max(50,d*10);camera.updateProjectionMatrix()
 controls.minDistance=.003;controls.maxDistance=30;controls.update()
}
class Boundary extends Component{
 state={error:null}
 static getDerivedStateFromError(e){return{error:e}}
 render(){return this.state.error?<div className="neu-load neu-boundary" role="alert"><strong>Unable to initialise the 3D viewer</strong><span>{this.state.error.message}</span><button onClick={this.props.retry}>Retry viewer</button></div>:this.props.children}
}
function Scene({scope,files,visibleIds,selectedId,quizId,frameRequest,zoomRequest,section,pins,armed,onPick,onPin,onLoad,onError,onPinMessage}){
 const [loaded,setLoaded]=useState(null),controls=useRef(),{camera,size,invalidate,gl}=useThree()
 const fileKey=files.join('|'),materials=useRef(null)
 const plane=useMemo(()=>new THREE.Plane(new THREE.Vector3(1,0,0),0),[])
 useEffect(()=>{gl.localClippingEnabled=true;return()=>{gl.localClippingEnabled=false}},[gl])
 useEffect(()=>{
  let cancelled=false;const abort=new AbortController(),scenes=[]
  setLoaded(null);onLoad(false);onError('')
  const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  ;(async()=>{
   try{
    for(const file of files){
     const meta=filesByName.get(file);if(!meta)throw Error('Unrecognised atlas asset.')
     const response=await fetch(BASE+file+'?v='+meta.sha256.slice(0,16),{signal:abort.signal})
     if(!response.ok)throw Error('Unable to download '+file+' ('+response.status+')')
     const buf=await response.arrayBuffer();if(buf.byteLength!==meta.bytes)throw Error('Downloaded atlas size mismatch: '+file)
     const g=await loader.parseAsync(buf,BASE)
     if(cancelled){dispose(g.scene);return}scenes.push(g.scene)
    }
    if(cancelled)return
    const prepared=prepare(scenes,scope,files),mats=new Map(),originals=new Set()
    for(const [id,parts] of prepared.parts){
     const row=byId.get(id),mat=new THREE.MeshStandardMaterial({color:COLORS[row.group]||'#d8b7a1',roughness:.78,metalness:0,side:THREE.DoubleSide})
     mats.set(id,mat)
     for(const mesh of parts){
      for(const m of Array.isArray(mesh.material)?mesh.material:[mesh.material])originals.add(m)
      mesh.material=mat
      if(!mesh.geometry.getAttribute('normal'))mesh.geometry.computeVertexNormals()
     }
    }
    originals.forEach(m=>m?.dispose());materials.current=mats;setLoaded(prepared);onLoad(true);invalidate()
   }catch(e){if(!cancelled){for(const scene of scenes)dispose(scene);scenes.length=0;onError(e.message);onLoad(false)}}
  })()
  return ()=>{cancelled=true;abort.abort();for(const scene of scenes)dispose(scene);scenes.length=0;materials.current=null}
 },[scope,fileKey,onLoad,onError,invalidate])
 useEffect(()=>{
  if(!loaded||!materials.current)return
  plane.normal.set(section.axis==='x'?1:0,section.axis==='y'?1:0,section.axis==='z'?1:0)
  if(section.flip)plane.normal.negate();plane.constant=section.flip?section.offset:-section.offset
  for(const [id,meshes] of loaded.parts){
   const v=visibleIds.has(id),mat=materials.current.get(id),row=byId.get(id);if(!mat)continue
   for(const mesh of meshes){mesh.visible=v;mesh.raycast=v?THREE.Mesh.prototype.raycast:()=>null}
   const active=id===(quizId||selectedId)
   mat.color.set(active?'#f8de83':COLORS[row.group]||'#d8b7a1');mat.emissive.set(active?'#8b6522':'#000000');mat.emissiveIntensity=active ? .22 : 0
   const clip=section.enabled?[plane]:[]
   if(mat.clippingPlanes?.length!==clip.length){mat.clippingPlanes=clip;mat.needsUpdate=true}
  }
  invalidate()
 },[loaded,visibleIds,selectedId,quizId,section,plane,invalidate])
 const lastFrame=useRef(null),lastSize=useRef(null),lastZoom=useRef(null)
 useEffect(()=>{
  if(!loaded||!controls.current)return
  const changed=lastFrame.current?.loaded!==loaded||lastFrame.current?.request!==frameRequest,resized=lastSize.current!==size.width+'x'+size.height
  if(!changed&&!resized)return
  const box=new THREE.Box3(),ids=frameRequest.ids?.filter(id=>visibleIds.has(id))
  for(const [id,b] of loaded.boxes)if((ids?.length?ids.includes(id):visibleIds.has(id)))box.union(b)
  if(box.isEmpty())for(const b of loaded.boxes.values())box.union(b)
  fit(camera,controls.current,box,size.width/Math.max(size.height,1),changed&&frameRequest.reset)
  lastFrame.current={loaded,request:frameRequest};lastSize.current=size.width+'x'+size.height;invalidate()
 },[loaded,visibleIds,frameRequest,size.width,size.height,camera,invalidate])
 useEffect(()=>{
  if(!loaded||!controls.current||lastZoom.current===zoomRequest)return
  if(lastZoom.current!==null){const c=controls.current,d=camera.position.clone().sub(c.target),len=THREE.MathUtils.clamp(d.length()*zoomRequest.factor,c.minDistance,c.maxDistance);camera.position.copy(c.target).add(d.normalize().multiplyScalar(len));c.update();invalidate()}
  lastZoom.current=zoomRequest
 },[zoomRequest,loaded,camera,invalidate])
 const pick=useCallback(e=>{
  if(e.delta>5||!loaded)return
  const id=loaded.meshIds.get(e.object)
  if(!id||!visibleIds.has(id))return
  if(section.enabled&&plane.distanceToPoint(e.point)<0)return
  e.stopPropagation()
  if(quizId)return
  if(armed){
   if(id!==armed.structureId){onPinMessage('Tap the selected structure to place the study pin.');return}
   onPinMessage('')
   const local=loaded.native.worldToLocal(e.point.clone()),hash=filesByName.get(byId.get(id).assetFile).sha256
   onPin({structureId:id,scope,assetSha256:hash,nativePosition:local.toArray(),label:armed.label,frame:scope==='body'?'MSK native body':'SPL native brain',status:'unverified-study-pin'})
  }else onPick(id)
 },[loaded,visibleIds,section,plane,quizId,armed,onPick,onPin,scope,onPinMessage])
 const markers=useMemo(()=>{
  if(!loaded)return []
  return pins.filter(p=>p.scope===scope&&visibleIds.has(p.structureId)&&p.assetSha256===filesByName.get(byId.get(p.structureId)?.assetFile)?.sha256).map(p=>{
   const position=loaded.native.localToWorld(new THREE.Vector3(...p.nativePosition)),dia=loaded.boxes.get(p.structureId)?.getSize(new THREE.Vector3()).length()||.05
   return {...p,position,radius:THREE.MathUtils.clamp(dia*.025,.0015,.012)}
  })
 },[loaded,pins,scope,visibleIds])
 return <><ambientLight intensity={.75}/><hemisphereLight args={['#f4edf8','#6c4f50',1.3]}/><directionalLight position={[3,5,4]} intensity={2.6}/><directionalLight position={[-3,1,-4]} intensity={1.1}/>
  {loaded&&<primitive object={loaded.root} onClick={pick} dispose={null}/>}
  {markers.map(p=><mesh key={p.id} position={p.position} raycast={()=>null}><sphereGeometry args={[p.radius,12,8]}/><meshBasicMaterial color="#f6f3ff" depthTest={false}/></mesh>)}
  <OrbitControls ref={controls} makeDefault enableDamping={false} rotateSpeed={.75} zoomSpeed={.85} panSpeed={.8}/>
 </> 
}
export default function NeurologyCanvas(props){
 const [ready,setReady]=useState(false),[error,setError]=useState(''),[retry,setRetry]=useState(0)
 const [pinMessage,setPinMessage]=useState(null)
 const load=useCallback(v=>setReady(v),[]),fail=useCallback(e=>setError(e),[])
 const reportPin=useCallback(message=>setPinMessage(message?{armed:props.armed,message}:null),[props.armed])
 useEffect(()=>{setPinMessage(null)},[props.armed,props.scope])
 const reset=()=>{setReady(false);setError('');setPinMessage(null);setRetry(v=>v+1)}
 const viewKey=props.scope+'|'+props.files.join('|')+'|'+props.lowQuality+'|'+retry
 return <div className="neu-renderer">
  <Boundary key={viewKey} retry={reset}>
   <Canvas key={viewKey} frameloop="demand" dpr={props.lowQuality?1:[1,1.35]} gl={{antialias:!props.lowQuality,powerPreference:'low-power',alpha:false}} camera={{position:[0,0,3.8],fov:42,near:.0003,far:100}} onCreated={({gl})=>{gl.setClearColor('#241c30')}}>
    <Scene {...props} onLoad={load} onError={fail} onPinMessage={reportPin}/>
   </Canvas>
  </Boundary>
  {!ready&&<div className="neu-load" role={error?'alert':'status'}>{error?<><strong>Model could not load</strong><span>{error}</span><button onClick={reset}>Retry</button></>:<><div className="neu-spinner"/><strong>Loading {props.scope==='body'?'nervous-system model':'brain atlas region'}</strong><span>Loading selected geometry only</span></>}</div>}
  {ready&&props.armed&&pinMessage?.armed===props.armed&&<div className="neu-render-message" role="status">{pinMessage.message}</div>}
 </div>
}
