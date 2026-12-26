import {motionTransform} from './arthrologyMotion.mjs'
import { Component, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import catalog from './data/arthrologyCatalog.json'
import { TISSUES } from './arthrologyState.mjs'
import { parseMappedAsset, disposeScene } from './arthrologyModel.mjs'

const MODEL_BASE=import.meta.env.BASE_URL+'models/anatomy/arthrology/'
const recordMap=new Map(catalog.records.map(r=>[r.id,r]))
const baseRaycast=THREE.Mesh.prototype.raycast
const noRaycast=()=>null
const activeColor='#ffe6a2'
function material(color, opacity=1,emissive=false){
 return new THREE.MeshStandardMaterial({color,roughness:.76,metalness:0,side:THREE.DoubleSide,transparent:opacity<1,opacity,depthWrite:opacity===1,emissive:emissive?color:'#000000',emissiveIntensity:emissive ? .25 : 0})
}
function AssetLayer({asset,visibleIds,selected,quizId,quizMode,ghost,section,armed,onPick,onCapture,onStatus,retry,motion}){
 const [data,setData]=useState(null),{invalidate}=useThree()
 const plane=useMemo(()=>new THREE.Plane(),[])
 useEffect(()=>{
  const abort=new AbortController();let stopped=false,prepared=null,mats=null
  setData(null);onStatus(asset.file,'loading')
  ;(async()=>{
   try{
    const response=await fetch(MODEL_BASE+asset.file+'?v='+asset.sha256.slice(0,16),{signal:abort.signal})
    if(!response.ok)throw Error('Download failed ('+response.status+')')
    const buffer=await response.arrayBuffer()
    prepared=await parseMappedAsset(buffer,asset,recordMap,MODEL_BASE)
    if(stopped){disposeScene(prepared.root);return}
    const originals=new Set()
    mats={tissues:new Map(TISSUES.map(t=>[t.id,material(t.color,t.id==='capsules' ? .40 : 1)])),highlight:material(activeColor,1,true),neutral:material('#b8b1bc'),ghost:material('#e8ddca',.20)}
    for(const [id,mesh] of prepared.parts){
     for(const m of Array.isArray(mesh.material)?mesh.material:[mesh.material])originals.add(m)
     mesh.material=mats.tissues.get(recordMap.get(id).tissue)
     // Never synthesize geometry. Missing normals may be derived from existing triangles.
     if(!mesh.geometry.getAttribute('normal'))mesh.geometry.computeVertexNormals()
     mesh.visible=false;mesh.raycast=noRaycast
    }
    for(const m of originals)m?.dispose()
    const originalTransforms=new Map([...prepared.parts].map(([id,mesh])=>[id,{local:mesh.matrix.clone(),world:mesh.matrixWorld.clone(),auto:mesh.matrixAutoUpdate}]))
    setData({...prepared,mats,originalTransforms});onStatus(asset.file,'ready');invalidate()
   }catch(e){if(!stopped){if(prepared)disposeScene(prepared.root);onStatus(asset.file,'error',e.message)}}
  })()
  return ()=>{
   stopped=true;abort.abort()
   if(prepared)disposeScene(prepared.root)
   if(mats){for(const m of mats.tissues.values())m.dispose();mats.highlight.dispose();mats.neutral.dispose();mats.ghost.dispose()}
  }
 },[asset,retry,onStatus,invalidate])
 useEffect(()=>{
  if(!data)return
  plane.normal.set(section.axis==='x'?1:0,section.axis==='y'?1:0,section.axis==='z'?1:0)
  if(section.flip)plane.normal.negate()
  plane.constant=section.flip?section.offset:-section.offset
  const all=[...data.mats.tissues.values(),data.mats.highlight,data.mats.neutral,data.mats.ghost]
  for(const m of all){const n=section.enabled?1:0;if((m.clippingPlanes?.length??0)!==n){m.clippingPlanes=n?[plane]:[];m.needsUpdate=true}}
  for(const [id,mesh] of data.parts){
   const row=recordMap.get(id),picked=quizMode?id===quizId:id===selected
   mesh.visible=visibleIds.has(id)
   const isGhost=ghost&&row.tissue==='bones'&&!picked&&!quizMode
   mesh.material=picked?data.mats.highlight:quizMode?data.mats.neutral:isGhost?data.mats.ghost:data.mats.tissues.get(row.tissue)
   mesh.raycast=mesh.visible&&!isGhost?baseRaycast:noRaycast
  }
  invalidate()
 },[data,visibleIds,selected,quizId,quizMode,section,ghost,plane,invalidate])
 useEffect(()=>{
  if(!data||asset.file!=='bones.glb')return
  const matrix=motion?motionTransform(motion.scene.pivot,motion.scene.axis,motion.angle):null
  for(const [id,mesh] of data.parts){
   const orig=data.originalTransforms.get(id)
   if(matrix&&motion.scene.movingSet.has(id)){
    const inv=mesh.parent.matrixWorld.clone().invert()
    mesh.matrixAutoUpdate=false;mesh.matrix.copy(inv.multiply(matrix).multiply(orig.world))
   }else{mesh.matrix.copy(orig.local);mesh.matrixAutoUpdate=orig.auto}
   mesh.matrixWorldNeedsUpdate=true
  }
  data.root.updateMatrixWorld(true);invalidate()
 },[data,motion,asset.file,invalidate])
 const pick=useCallback(e=>{
  if(e.delta>5||!data||quizMode||motion)return
  const id=data.ids.get(e.object)
  if(!id||!visibleIds.has(id)||section.enabled&&plane.distanceToPoint(e.point)<0)return
  e.stopPropagation()
  if(armed){if(armed.structureId===id)onCapture({structureId:id,label:armed.label,position:e.point.toArray(),assetSha256:asset.sha256});return}
  onPick(id)
 },[data,visibleIds,section,plane,quizMode,armed,onPick,onCapture,asset,motion])
 return data?<primitive object={data.root} onClick={pick} dispose={null}/>:null
}
function frame(camera,controls,bounds,aspect,reset,direction){
 if(!controls||!bounds||!(aspect>0))return
 const box=new THREE.Box3(new THREE.Vector3(...bounds[0]),new THREE.Vector3(...bounds[1]))
 if(box.isEmpty())return
 const center=box.getCenter(new THREE.Vector3()),dir=reset?new THREE.Vector3(...(direction||[0,0,1])).normalize():camera.position.clone().sub(controls.target).normalize()
 if(dir.lengthSq()<.5)dir.set(0,0,1)
 let right=new THREE.Vector3().crossVectors(camera.up,dir).normalize()
 if(right.lengthSq()<.5)right.set(1,0,0)
 const up=new THREE.Vector3().crossVectors(dir,right).normalize(),tanY=Math.tan(THREE.MathUtils.degToRad(camera.fov/2)),tanX=tanY*aspect
 let distance=.003
 for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){
  const v=new THREE.Vector3(x,y,z).sub(center)
  distance=Math.max(distance,v.dot(dir)+1.16*Math.max(Math.abs(v.dot(right))/tanX,Math.abs(v.dot(up))/tanY))
 }
 camera.position.copy(center).addScaledVector(dir,distance+.006);controls.target.copy(center);camera.near=.0002;camera.far=25;camera.updateProjectionMatrix();controls.update()
}
function CameraRig({frameRequest,zoomRequest}){
 const controls=useRef(),last=useRef(),zoom=useRef(),{camera,size,invalidate}=useThree()
 useEffect(()=>{
  if(!controls.current||size.width<2||size.height<2)return
  const key=size.width+'x'+size.height
  if(last.current?.req===frameRequest&&last.current?.size===key)return
  const isNew=last.current?.req!==frameRequest
  frame(camera,controls.current,frameRequest.bounds,size.width/size.height,isNew&&frameRequest.reset,frameRequest.direction)
  last.current={req:frameRequest,size:key};invalidate()
 },[frameRequest,size.width,size.height,camera,invalidate])
 useEffect(()=>{
  if(!controls.current||zoom.current===zoomRequest)return
  if(zoom.current){const c=controls.current,v=camera.position.clone().sub(c.target),len=THREE.MathUtils.clamp(v.length()*zoomRequest.factor,c.minDistance,c.maxDistance);camera.position.copy(c.target).add(v.normalize().multiplyScalar(len));c.update();invalidate()}
  zoom.current=zoomRequest
 },[zoomRequest,camera,invalidate])
 return <OrbitControls ref={controls} makeDefault enableDamping={false} rotateSpeed={.75} zoomSpeed={.85} panSpeed={.7} minDistance={.0015} maxDistance={12}/>
}
function Lighting({props}){
 const {gl,invalidate}=useThree()
 useEffect(()=>{gl.localClippingEnabled=true;return()=>{gl.localClippingEnabled=false}},[gl])
 useEffect(()=>{invalidate()},[props.pins,props.visibleIds,invalidate])
 return <>
  <hemisphereLight args={['#f8edf9','#6c5865',1.6]}/><ambientLight intensity={.65}/>
  <directionalLight position={[2,3,4]} intensity={2.1}/><directionalLight position={[-3,1,-3]} intensity={1.2}/>
  {catalog.assets.filter(a=>props.requested.includes(a.file)).map(asset=><AssetLayer key={asset.file} asset={asset} {...props}/>)}
  {props.motion&&<mesh position={props.motion.scene.pivot} raycast={noRaycast}><sphereGeometry args={[.006,16,12]}/><meshBasicMaterial color="#ffda83" depthTest={false}/></mesh>}
  {!props.motion&&!props.quizMode&&props.pins.filter(p=>props.visibleIds.has(p.structureId)).map(p=>{
   const r=recordMap.get(p.structureId),span=Math.hypot(...r.bounds[1].map((v,i)=>v-r.bounds[0][i])),radius=THREE.MathUtils.clamp(span*.018,.0008,.006)
   return (!props.section.enabled||(props.section.flip?p.position[['x','y','z'].indexOf(props.section.axis)]<=props.section.offset:p.position[['x','y','z'].indexOf(props.section.axis)]>=props.section.offset))&&<mesh key={p.id} position={p.position} raycast={noRaycast}><sphereGeometry args={[radius,10,8]}/><meshBasicMaterial color="#fff0b0" depthTest={false}/></mesh>
  })}
  <CameraRig frameRequest={props.frameRequest} zoomRequest={props.zoomRequest}/>
 </>
}
class Boundary extends Component{
 state={error:null}
 static getDerivedStateFromError(error){return{error}}
 render(){return this.state.error?<div className="arth-load" role="alert"><strong>3D renderer unavailable</strong><span>{this.state.error.message}</span><button onClick={this.props.retry}>Retry 3D viewer</button><small>You can still browse the structure catalog.</small></div>:this.props.children}
}
export default function ArthrologyCanvas(props){
 const [retry,setRetry]=useState(0),[lost,setLost]=useState(false)
 const reset=()=>{setLost(false);setRetry(n=>n+1)}
 const ready=props.activeFiles.filter(f=>props.status[f]?.state==='ready').length
 const errors=props.activeFiles.filter(f=>props.status[f]?.state==='error')
 const waiting=props.activeFiles.length-ready-errors.length
 return <div className="arth-renderer">
  <Boundary key={retry} retry={reset}>
   <Canvas key={retry} frameloop="demand" dpr={props.lowQuality?1:[1,1.45]} camera={{position:[0,.85,3],fov:42,near:.0002,far:25}} gl={{antialias:!props.lowQuality,powerPreference:'low-power',alpha:false}} fallback={<div className="arth-load" role="alert">WebGL is unavailable on this device. Use the structure browser.</div>} onCreated={({gl})=>{gl.setClearColor('#241c30');gl.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();setLost(true)},{once:true})}}>
    <Lighting props={{...props,retry}}/>
   </Canvas>
  </Boundary>
  {lost?<div className="arth-load" role="alert"><strong>Graphics context was lost</strong><button onClick={reset}>Retry viewer</button></div>:errors.length>0?<div className="arth-load arth-error" role="alert"><strong>Some model layers could not load</strong><span>{errors.map(f=>f+': '+props.status[f].message).join(' · ')}</span><button onClick={reset}>Retry models</button></div>:waiting>0?<div className="arth-loading-status" role="status"><span className="arth-spinner"/>Loading models · {ready}/{props.activeFiles.length}</div>:!props.visibleIds.size?<div className="arth-loading-status" role="status">No visible structures. Change layers or region.</div>:null}
 </div>
}
