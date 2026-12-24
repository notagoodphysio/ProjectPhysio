import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'

export function disposeScene(scene){
 const geo=new Set(),mats=new Set(),textures=new Set()
 scene?.traverse(o=>{if(o.isMesh){geo.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])if(m)mats.add(m)}})
 for(const m of mats)for(const v of Object.values(m))if(v?.isTexture)textures.add(v)
 for(const t of textures)t.dispose()
 for(const g of geo)g?.dispose()
 for(const m of mats)m?.dispose()
}
export async function parseMappedAsset(buffer,asset,recordMap,base=''){
 if(buffer.byteLength!==asset.bytes)throw Error('File size mismatch: '+asset.file)
 const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
 const gltf=await loader.parseAsync(buffer,base)
 try{
  const indexMap=new Map(asset.records.map(id=>[recordMap.get(id)?.sourceNodeIndex,id])),parts=new Map(),ids=new Map()
  if(indexMap.size!==asset.records.length||indexMap.has(undefined))throw Error('Invalid source node registry: '+asset.file)
  let triangles=0
  gltf.scene.traverse(mesh=>{
   if(!mesh.isMesh)return
   const assoc=gltf.parser.associations.get(mesh),nodeIndex=assoc?.nodes
   const id=indexMap.get(nodeIndex),record=recordMap.get(id)
   if(!record||parts.has(id)||gltf.parser.json.nodes[nodeIndex]?.name!==record.nodeName)throw Error('Unexpected or duplicate source node in '+asset.file+': '+mesh.name)
   const count=(mesh.geometry.index?.count??mesh.geometry.attributes.position.count)/3
   if(count!==record.triangles)throw Error('Triangle count mismatch: '+record.nodeName)
   triangles+=count;parts.set(id,mesh);ids.set(mesh,id)
  })
  if(parts.size!==asset.records.length||triangles!==asset.triangles)throw Error('Incomplete mesh inventory: '+asset.file)
  gltf.scene.updateMatrixWorld(true)
  return {root:gltf.scene,parts,ids}
 }catch(e){disposeScene(gltf.scene);throw e}
}
