import { Component, Suspense, useCallback, useLayoutEffect, useMemo, useRef, useEffect, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import hybrid from './data/hybridManifest.json'

import { MYOLOGY_MESHES, getMuscleMeshById } from './data/muscleRegistry.js'

const MODEL_URL = import.meta.env.BASE_URL + 'models/anatomy/myology/v3/hybrid.glb'
const ASSET_BASE = import.meta.env.BASE_URL + 'models/anatomy/myology/v3/'
const expectedIds = new Set(MYOLOGY_MESHES.map(r => r.id))

class ModelBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) { return { error } }
  componentDidCatch(error) { console.error('Myology viewer:', error) }
  render() {
    if (!this.state.error) return this.props.children
    return <div className="myo-model-message" role="alert">
      <strong>Unable to load the muscular model.</strong>
      <span>{this.state.error?.message}</span>
      <button type="button" onClick={() => {
        useGLTF.clear(MODEL_URL)
        this.setState({ error: null })
        this.props.onRetry()
      }}>Retry model</button>
    </div>
  }
}

function prepareScene(scene) {
  const model = scene.clone(true)
  const metadataNodes = new Set()
  const parts = new Map()
  function visit(node, inherited) {
    const own = node.userData?.ngpMuscleId
    let id = inherited
    if (own !== undefined) {
      if (!expectedIds.has(own) || metadataNodes.has(own))
        throw Error('Unexpected or duplicate muscular node identity.')
      if (node.userData.ngpMeshName !== getMuscleMeshById(own).meshName)
        throw Error('Muscle name does not match the registry.')
      metadataNodes.add(own)
      id = own
    }
    if (node.isMesh) {
      if (!id) throw Error('Unmapped geometry found in the muscular model.')
      if (!parts.has(id)) parts.set(id, [])
      parts.get(id).push(node)
    }
    node.children.forEach(child => visit(child, id))
  }
  visit(model, null)
  if (metadataNodes.size !== expectedIds.size || parts.size !== expectedIds.size)
    throw Error('Model and muscle registry coverage do not match.')
  const root = new THREE.Group()
  root.add(model)
  const raw = new THREE.Box3().setFromObject(model)
  const center = raw.getCenter(new THREE.Vector3())
  const size = raw.getSize(new THREE.Vector3())
  const longest = Math.max(size.x, size.y, size.z)
  if (!Number.isFinite(longest) || longest <= 0 || !center.toArray().every(Number.isFinite))
    throw Error('Invalid model bounds.')
  root.scale.setScalar(2 / longest)
  root.position.copy(center).multiplyScalar(-2 / longest)
  root.updateMatrixWorld(true)
  const extent = new Map()
  const full = new THREE.Box3()
  const meshToId = new Map()
  for (const [id, meshes] of parts) {
    const box = new THREE.Box3()
    for (const mesh of meshes) {
      box.union(new THREE.Box3().setFromObject(mesh))
      meshToId.set(mesh, id)
    }
    if (box.isEmpty() || ![...box.min.toArray(), ...box.max.toArray()].every(Number.isFinite))
      throw Error('Empty or invalid muscle bounds: ' + id)
    extent.set(id, box)
    full.union(box)
  }
  return { root, parts, extent, full, meshToId }
}

function fitCamera(camera, controls, bounds, aspect, resetDirection) {
  if (bounds.isEmpty() || aspect <= 0) return
  const center = bounds.getCenter(new THREE.Vector3())
  const direction = resetDirection ? new THREE.Vector3(0,0,1) :
    camera.position.clone().sub(controls.target).normalize()
  if (direction.lengthSq() < 0.5) direction.set(0,0,1)
  const right = new THREE.Vector3().crossVectors(camera.up, direction).normalize()
  if (right.lengthSq() < 0.5) right.set(1,0,0)
  const up = new THREE.Vector3().crossVectors(direction,right).normalize()
  const tanY = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
  const tanX = tanY * aspect
  let distance = .01
  for (const x of [bounds.min.x,bounds.max.x])
    for (const y of [bounds.min.y,bounds.max.y])
      for (const z of [bounds.min.z,bounds.max.z]) {
        const corner = new THREE.Vector3(x,y,z).sub(center)
        distance = Math.max(distance, corner.dot(direction) +
          1.07*Math.max(Math.abs(corner.dot(right))/tanX, Math.abs(corner.dot(up))/tanY))
      }
  camera.position.copy(center).addScaledVector(direction,distance+.015)
  camera.near = .0005
  camera.far = Math.max(100,distance*10)
  camera.updateProjectionMatrix()
  controls.target.copy(center)
  controls.minDistance = .006
  controls.maxDistance = Math.max(35,distance*3)
  controls.update()
}

function disposeAsset(scene) {
  const geometries = new Set(), materials = new Set()
  scene.traverse(node => {
    if (!node.isMesh) return
    geometries.add(node.geometry)
    for (const material of Array.isArray(node.material)?node.material:[node.material]) materials.add(material)
  })
  geometries.forEach(g=>g?.dispose())
  materials.forEach(m=>m?.dispose())
}

function MuscleScene({selectedId,visibleIds,frameRequest,onSelect,onReady,lowQuality,showSkeleton,onDetailStatus,zoomRequest,onSkeletonUnavailable}) {
  const { scene } = useGLTF(MODEL_URL, false, false)
  const prepared = useMemo(() => prepareScene(scene),[scene])
  const { camera,size,invalidate } = useThree()
  const controls = useRef()
  const materials = useRef(null)
  const [detail,setDetail] = useState(null)
  const [skeletonReady,setSkeletonReady]=useState(false)
  const visibilityRef=useRef(visibleIds)
  visibilityRef.current=visibleIds
  const detailWanted = !lowQuality && selectedId && visibleIds.has(selectedId) && frameRequest.ids?.length===1 && frameRequest.ids[0]===selectedId ? hybrid.structures[selectedId]?.detail : null
  const previousFrame = useRef(null)
  const previousSize = useRef(null)
  const lastZoom=useRef(zoomRequest)
  useLayoutEffect(() => {
    const normal = new THREE.MeshStandardMaterial({color:'#B66B63',roughness:.63,metalness:0})
    const support = new THREE.MeshStandardMaterial({color:'#D9C5A8',roughness:.84,metalness:0})
    const supportHighlight = new THREE.MeshStandardMaterial({color:'#F4DDBB',roughness:.8,metalness:0,emissive:'#372412',emissiveIntensity:.18})
    const highlight = new THREE.MeshStandardMaterial({color:'#F0AD55',roughness:.66,metalness:0,emissive:'#693B15',emissiveIntensity:.22})
    const dim = new THREE.MeshStandardMaterial({color:'#B66B63',roughness:.77,transparent:true,opacity:.14,depthWrite:false})
    materials.current = {normal,support,highlight,supportHighlight,dim}
    const originals = new Map()
    for (const meshes of prepared.parts.values()) for (const mesh of meshes) originals.set(mesh,mesh.material)
    return () => {
      for (const [mesh,material] of originals) { mesh.material=material;mesh.visible=true }
      normal.dispose();support.dispose();highlight.dispose();supportHighlight.dispose();dim.dispose()
      materials.current=null
      previousFrame.current=null
      previousSize.current=null
    }
  },[prepared])
  useLayoutEffect(() => {
    if (!materials.current) return
    for (const [id,meshes] of prepared.parts) {
      const record=getMuscleMeshById(id)
      const isSupport=record.kind==='supporting-tissue-candidate'
      const material = id===selectedId ? (isSupport?materials.current.supportHighlight:materials.current.highlight) :
        showSkeleton&&skeletonReady ? materials.current.dim : isSupport ? materials.current.support : materials.current.normal
      for (const mesh of meshes) {
        mesh.visible = visibleIds.has(id) && !(detailWanted && detail?.id===id && detail?.path===detailWanted)
        mesh.material = material
      }
    }
    invalidate()
  },[prepared,selectedId,visibleIds,invalidate,detail,detailWanted,showSkeleton,skeletonReady])

  // A single selected detail asset is loaded as needed, with the base remaining
  // visible until the asset has loaded and its exact identity is validated.
  useEffect(() => {
    let cancelled=false, loaded=null, originalMaterials=null, displayMaterial=null
    setDetail(null)
    if (!detailWanted) {
      onDetailStatus(lowQuality?'Lightweight rendering':selectedId?'Base geometry · Focus for detail':'Full body · Base geometry')
      return
    }
    const id=selectedId
    onDetailStatus('Loading high detail…')
    new GLTFLoader().loadAsync(ASSET_BASE+detailWanted).then(gltf=>{
      const group=gltf.scene
      if(cancelled){disposeAsset(group);return}
      const meshes=[]
      let valid=true
      group.traverse(node=>{
        if(node.isMesh){
          meshes.push(node)
          if(node.userData.ngpMuscleId!==id||node.userData.ngpMeshName!==getMuscleMeshById(id)?.meshName)valid=false
        }
      })
      if(!valid||meshes.length!==1){disposeAsset(group);throw Error('Detail identity mismatch')}
      loaded=group
      originalMaterials=meshes.map(mesh=>[mesh,mesh.material])
      displayMaterial=new THREE.MeshStandardMaterial({color:'#F0AD55',roughness:.66,metalness:0,emissive:'#693B15',emissiveIntensity:.22})
      for(const mesh of meshes){mesh.material=displayMaterial;prepared.meshToId.set(mesh,id)}
      prepared.root.add(group)
      setDetail({id,path:detailWanted})
      onDetailStatus('High detail · original Z-Anatomy')
      invalidate()
    }).catch(error=>{
      if(!cancelled){console.warn('High-detail asset unavailable',error);onDetailStatus('High detail unavailable · base retained');invalidate()}
    })
    return ()=>{
      cancelled=true
      if(loaded){
        loaded.traverse(node=>{if(node.isMesh)prepared.meshToId.delete(node)})
        prepared.root.remove(loaded)
        for(const [mesh,mat] of originalMaterials)mesh.material=mat
        displayMaterial?.dispose()
        disposeAsset(loaded)
      }
      // Restore base when selected detail changes.
      for(const mesh of prepared.parts.get(id)||[])mesh.visible=visibilityRef.current.has(id)
      invalidate()
    }
  },[prepared,selectedId,detailWanted,lowQuality,onDetailStatus,invalidate])

  useEffect(()=>{
    setSkeletonReady(false)
    if(!showSkeleton||!hybrid.skeleton)return
    let cancelled=false,loaded=null,originals=[],material
    new GLTFLoader().loadAsync(ASSET_BASE+'skeleton.glb').then(({scene:group})=>{
      if(cancelled){disposeAsset(group);return}
      loaded=group
      material=new THREE.MeshStandardMaterial({color:'#E1D0B4',roughness:.88,transparent:true,opacity:.88,depthWrite:false})
      group.traverse(node=>{if(node.isMesh){originals.push([node,node.material]);node.material=material;node.raycast=()=>null;node.renderOrder=1}})
      prepared.root.add(group);setSkeletonReady(true);invalidate()
    }).catch(error=>{if(!cancelled){console.warn('Skeletal context unavailable',error);onDetailStatus('Skeletal context could not load');onSkeletonUnavailable?.()}})
    return ()=>{
      cancelled=true
      if(loaded){prepared.root.remove(loaded);for(const [node,mat] of originals)node.material=mat;material?.dispose();disposeAsset(loaded)}
      invalidate()
    }
  },[prepared,showSkeleton,invalidate,onDetailStatus,onSkeletonUnavailable])

  useLayoutEffect(() => {
    if (!controls.current || size.width<=0 || size.height<=0) return
    const sizeKey=size.width+'x'+size.height
    const changed=previousFrame.current!==frameRequest
    const resized=previousSize.current!==sizeKey
    if (!changed && !resized) return
    const bounds=new THREE.Box3()
    const ids=frameRequest.ids
    if(ids?.length) for(const id of ids) {const box=prepared.extent.get(id); if(box)bounds.union(box)}
    if(bounds.isEmpty()) bounds.copy(prepared.full)
    // When a responsive view changes width, reframe the last explicit target.
    fitCamera(camera,controls.current,bounds,size.width/size.height,changed && frameRequest.resetDirection)
    previousFrame.current=frameRequest
    previousSize.current=sizeKey
    invalidate()
  },[prepared,camera,size.width,size.height,frameRequest,invalidate])

  useLayoutEffect(()=>{
    if(!controls.current||!zoomRequest||lastZoom.current===zoomRequest)return
    lastZoom.current=zoomRequest
    const target=controls.current.target
    const offset=camera.position.clone().sub(target)
    const length=offset.length()
    if(length>0){
      const next=THREE.MathUtils.clamp(length*zoomRequest.factor,controls.current.minDistance*1.05,controls.current.maxDistance)
      camera.position.copy(target).addScaledVector(offset,next/length)
      controls.current.update()
      invalidate()
    }
  },[zoomRequest,camera,invalidate])
  useEffect(()=>{onReady(prepared.parts.size)},[prepared,onReady])
  const pick = useCallback(event=>{
    if(event.delta>5)return
    const hit=event.intersections.find(item=>{
      const id=prepared.meshToId.get(item.object)
      return id && visibleIds.has(id) && item.object.visible
    })
    if(!hit)return
    const id=prepared.meshToId.get(hit.object)
    event.stopPropagation()
    onSelect(id)
  },[prepared,visibleIds,onSelect])
  return <>
    <color attach="background" args={['#30273A']}/>
    <hemisphereLight args={['#FFF5EB','#C5AEBE',1.65]}/>
    <directionalLight color="#FFF0E5" position={[3,5,6]} intensity={2.2}/>
    <directionalLight color="#BCC9E8" position={[-4,2,2]} intensity={1.15}/>
    <directionalLight color="#F0D6C4" position={[1,3,-5]} intensity={1.7}/>
    <OrbitControls ref={controls} makeDefault enableDamping dampingFactor={.12}
      minPolarAngle={.02} maxPolarAngle={Math.PI-.02}/>
    <primitive object={prepared.root} dispose={null} onClick={pick}/>
  </>
}

function Unavailable({onUnavailable}) {
  useEffect(()=>{onUnavailable()},[onUnavailable])
  return <div className="myo-model-message" role="alert">3D rendering is unavailable on this device.</div>
}

export default function MyologyCanvas(props) {
  const [readyCount,setReadyCount]=useState(0)
  const [attempt,setAttempt]=useState(0)
  const [detailStatus,setDetailStatus]=useState('Base geometry')
  const [unavailable,setUnavailable]=useState(false)
  const markUnavailable=useCallback(()=>setUnavailable(true),[])
  const retry=useCallback(()=>{setUnavailable(false);setReadyCount(0);setAttempt(n=>n+1)},[])
  return <div className="myo-canvas" aria-label="Interactive muscular anatomy model">
    <ModelBoundary onRetry={retry}>
      <Canvas key={attempt} frameloop="demand" shadows={false} dpr={props.lowQuality?1:[1,1.5]}
        camera={{position:[0,0,4],fov:40,near:.0005,far:100}}
        gl={{antialias:!props.lowQuality,alpha:false,powerPreference:props.lowQuality?'low-power':'default'}}
        fallback={<Unavailable onUnavailable={markUnavailable}/>}>
        <Suspense fallback={null}><MuscleScene {...props} onReady={setReadyCount} onDetailStatus={setDetailStatus}/></Suspense>
      </Canvas>
      {readyCount>0 && !unavailable && <div className="myo-detail-status" role="status">{detailStatus}</div>}
      {!readyCount && !unavailable && <div className="myo-loading" role="status"><span className="myo-spinner"/><strong>Loading muscular model…</strong><span>Preparing 455 source structures</span></div>}
    </ModelBoundary>
  </div>
}
