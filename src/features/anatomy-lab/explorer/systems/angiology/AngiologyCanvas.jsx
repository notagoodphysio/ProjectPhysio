import {useEffect,useRef,useState} from 'react'
import * as THREE from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {categories} from './angiologyState.mjs'
const BASE=import.meta.env.BASE_URL+'models/anatomy/angiology/'
const materialKey=(r)=>r.category!=='heart'?r.category:/valve|leaflet|cusp|chordae/i.test(r.name)?'valve':/papillary|septum/i.test(r.name)?'internal':r.side==='L'?'heart-left':r.side==='R'?'heart-right':'heart'
export default function AngiologyCanvas({files,records,visible,selected,action,section,pinMode,pins,onPick,onPin,onStatus}){
 const mount=useRef(null),runtime=useRef(null),live=useRef({}),[error,setError]=useState(''),[retry,setRetry]=useState(0)
 live.current={visible,selected,section,pins,pinMode,onPick,onPin,onStatus,action}
 function refresh(rt){
  if(!rt)return
  const {visible,selected,section,pins}=live.current
  for(const [id,meshes] of rt.groups)for(const mesh of meshes){mesh.visible=visible.has(id);mesh.material=id===selected?rt.highlight:rt.materials[mesh.userData.materialKey]}
  if(section.enabled){
   const box=rt.fullBox;const axis=['x','y','z'].indexOf(section.axis)
   if(!box.isEmpty()&&axis>=0){const min=box.min.getComponent(axis),max=box.max.getComponent(axis);rt.plane.normal.set(0,0,0).setComponent(axis,section.flip?-1:1);rt.plane.constant=-(min+(max-min)*section.offset/100)*(section.flip?-1:1);rt.renderer.clippingPlanes=[rt.plane]}
  }else rt.renderer.clippingPlanes=[]
  for(const x of [...rt.markers.children]){rt.markers.remove(x);x.geometry.dispose();x.material.dispose()}
  const scale=rt.fullBox.getSize(new THREE.Vector3()).length()*.006
  for(const p of pins){if(!rt.groups.has(p.id)||!visible.has(p.id))continue;const dot=new THREE.Mesh(new THREE.SphereGeometry(Math.max(scale,0.0005),12,8),new THREE.MeshBasicMaterial({color:0xf5e5a0,depthTest:false}));dot.position.fromArray(p.point);dot.renderOrder=8;rt.markers.add(dot)}
  rt.draw()
 }
 function fit(rt,ids,dir){
  const b=new THREE.Box3();for(const id of ids){const v=rt.bounds.get(id);if(v)b.union(v)}
  if(b.isEmpty())return
  const center=b.getCenter(new THREE.Vector3()),size=b.getSize(new THREE.Vector3()),r=Math.max(size.length()/2,.0001)
  const v=dir?new THREE.Vector3(...dir):rt.camera.position.clone().sub(rt.controls.target);if(v.lengthSq()<1e-12)v.set(0,0,1);v.normalize()
  const vf=THREE.MathUtils.degToRad(rt.camera.fov*.5),hf=Math.atan(Math.tan(vf)*Math.max(.1,rt.camera.aspect))
  const right=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),v);if(right.lengthSq()<1e-8)right.set(1,0,0);right.normalize()
  const up=new THREE.Vector3().crossVectors(v,right).normalize();let needed=0
  for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z]){const delta=new THREE.Vector3(x,y,z).sub(center);needed=Math.max(needed,delta.dot(v)+Math.abs(delta.dot(right))/Math.tan(hf),delta.dot(v)+Math.abs(delta.dot(up))/Math.tan(vf))}
  const distance=Math.max(needed*1.16,r*.35,.0001)
  rt.camera.near=Math.max(.000001,distance/5000);rt.camera.far=Math.max(distance*500,rt.fullBox.getSize(new THREE.Vector3()).length()*100,10);rt.camera.updateProjectionMatrix()
  rt.controls.target.copy(center);rt.camera.position.copy(center).addScaledVector(v,distance);rt.controls.minDistance=distance/1000;rt.controls.maxDistance=distance*100;rt.controls.update();rt.draw()
 }
 const signature=files.join('|')
 useEffect(()=>{
  let cancelled=false,rt,resize,draco
  const dispose=()=>{cancelled=true;resize?.disconnect();draco?.dispose();if(rt){rt.controls.dispose();const geos=new Set();rt.scene.traverse(o=>{if(o.geometry)geos.add(o.geometry)});geos.forEach(g=>g.dispose());Object.values(rt.materials).forEach(m=>m.dispose());rt.highlight.dispose();for(const x of rt.markers.children)x.material.dispose();rt.renderer.dispose();rt.renderer.domElement.remove()}runtime.current=null}
  setError('');live.current.onStatus({ready:0,total:files.length,loaded:0,error:''})
  try{
   const host=mount.current,renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));renderer.setClearColor('#241c30');renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.localClippingEnabled=true;host.appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-label','Interactive three-dimensional anatomy model')
   const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(36,1,.0001,10000);camera.position.set(0,0,4)
   const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=false;controls.enablePan=true;controls.zoomSpeed=.9;controls.rotateSpeed=.75
   const root=new THREE.Group(),markers=new THREE.Group();scene.add(root,markers,new THREE.HemisphereLight(0xfff0f8,0x858099,2.1))
   const key=new THREE.DirectionalLight(0xffffff,2.4);key.position.set(2,3,5);scene.add(key)
   const rim=new THREE.DirectionalLight(0xd1bcff,1.3);rim.position.set(-4,1,-3);scene.add(rim)
   const materials=Object.fromEntries(categories.map(([id,,color])=>[id,new THREE.MeshStandardMaterial({color,roughness:.66,metalness:0,side:THREE.DoubleSide})]))
   for(const [id,color] of [['heart-left','#d486a4'],['heart-right','#a78bc8'],['valve','#e2c28e'],['internal','#b49ac1']])materials[id]=new THREE.MeshStandardMaterial({color,roughness:.65,metalness:0,side:THREE.DoubleSide})
   const highlight=new THREE.MeshStandardMaterial({color:0xffdf80,emissive:0x674b13,emissiveIntensity:.24,roughness:.53,side:THREE.DoubleSide})
   rt={renderer,scene,camera,controls,root,markers,materials,highlight,plane:new THREE.Plane(),groups:new Map(),bounds:new Map(),fullBox:new THREE.Box3(),draw:()=>{if(!cancelled&&host.clientWidth&&host.clientHeight)renderer.render(scene,camera)}}
   runtime.current=rt;controls.addEventListener('change',rt.draw)
   const onResize=()=>{const w=host.clientWidth,h=host.clientHeight;if(w&&h){camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);rt.draw()}}
   resize=new ResizeObserver(onResize);resize.observe(host);onResize()
   const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();let down=null
   renderer.domElement.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,time:Date.now(),id:e.pointerId}})
   renderer.domElement.addEventListener('pointerup',e=>{
    if(!down||down.id!==e.pointerId||Math.hypot(e.clientX-down.x,e.clientY-down.y)>7||Date.now()-down.time>650){down=null;return}down=null
    const rect=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1);ray.setFromCamera(pointer,camera)
    const hit=ray.intersectObjects(root.children,false).find(h=>h.object.visible&&(!live.current.section.enabled||rt.plane.distanceToPoint(h.point)>=0))
    if(hit){if(live.current.pinMode)live.current.onPin(hit.object.userData.id,hit.point.toArray());else live.current.onPick(hit.object.userData.id)}
   })
   draco=new DRACOLoader();draco.setDecoderPath(BASE+'draco/');draco.setWorkerLimit(2)
   const loader=new GLTFLoader().setDRACOLoader(draco).setMeshoptDecoder(MeshoptDecoder)
   const rowsByFile=new Map();for(const r of records){if(!rowsByFile.has(r.file))rowsByFile.set(r.file,new Map());rowsByFile.get(r.file).set(r.node,r)}
   ;(async()=>{
    let ready=0
    for(const file of files){
     const gltf=await loader.loadAsync(BASE+file)
     if(cancelled){gltf.scene.traverse(o=>{o.geometry?.dispose();if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material])m.dispose()});return}
     gltf.scene.updateMatrixWorld(true);const map=rowsByFile.get(file);let fallback=0
     gltf.scene.traverse(obj=>{
      if(!obj.isMesh)return
      let curr=obj,row=null
      while(curr&&!row){const idx=gltf.parser.associations.get(curr)?.nodes;row=map?.get(idx);curr=curr.parent}
      if(!row){fallback++;return}
      const geometry=obj.geometry;if(!geometry.attributes.normal)geometry.computeVertexNormals()
      geometry.computeBoundingBox();const mesh=new THREE.Mesh(geometry,materials[materialKey(row)]||materials.other);mesh.matrixAutoUpdate=false;mesh.matrix.copy(obj.matrixWorld);mesh.userData={id:row.id,category:row.category,materialKey:materialKey(row)};root.add(mesh);mesh.updateMatrixWorld(true)
      if(!rt.groups.has(row.id))rt.groups.set(row.id,[])
      rt.groups.get(row.id).push(mesh);const b=geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld)
      if(!rt.bounds.has(row.id))rt.bounds.set(row.id,b);else rt.bounds.get(row.id).union(b);rt.fullBox.union(b)
     })
     // Original materials are not rendered; geometry remains owned by the runtime.
     const sourceMats=new Set();gltf.scene.traverse(o=>{if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material])sourceMats.add(m)});sourceMats.forEach(m=>m.dispose())
     ready++;refresh(rt);fit(rt,live.current.action?.type==='fit'&&[...live.current.action.ids].some(id=>rt.bounds.has(id))?live.current.action.ids:live.current.visible,[0,0,1]);live.current.onStatus({ready,total:files.length,loaded:rt.groups.size,error:'',unmapped:fallback})
    }
   })().catch(e=>{if(!cancelled){setError(e.message);live.current.onStatus({ready:0,total:files.length,loaded:rt.groups.size,error:e.message})}})
  }catch(e){setError(e.message);live.current.onStatus({ready:0,total:files.length,loaded:0,error:e.message})}
  return dispose
 },[signature,retry])
 useEffect(()=>{refresh(runtime.current)},[visible,selected,section,pins])
 useEffect(()=>{const rt=runtime.current;if(!rt||!action)return
  if(action.type==='zoom'){const v=rt.camera.position.clone().sub(rt.controls.target).multiplyScalar(action.factor);rt.camera.position.copy(rt.controls.target).add(v);rt.controls.update();rt.draw()}
  else fit(rt,action.ids||live.current.visible,action.dir)
 },[action])
 return <><div ref={mount} className="ang-renderer"/>{error&&<div className="ang-load"><strong>Model unavailable</strong><span>{error}</span><button onClick={()=>setRetry(n=>n+1)}>Retry model</button></div>}</>
}
