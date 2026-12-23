import {
  Component,
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useCallback,
  useState,
} from 'react'

import {
  Canvas,
  useThree,
  useFrame,
} from '@react-three/fiber'

import {
  OrbitControls,
  useGLTF,
} from '@react-three/drei'

import * as THREE from 'three'

import LandmarkLayer from './landmarks/LandmarkLayer.jsx'

import {
  captureLandmarkGeometry,
  findLandmarkMesh,
  localToWorldPosition,
} from './landmarks/landmarkRegistry.js'

/* =========================================================
   NOTAGOODPHYSIO
   SHARED ANATOMICAL RENDERING ENGINE
   Foundation v0.3
   Landmark draft preview support
========================================================= */

const DEFAULT_MODEL_URL =
  `${import.meta.env.BASE_URL}models/anatomy/osteology/skeleton.glb`

const EMPTY_STRUCTURES = Object.freeze([])

const EMPTY_LANDMARKS = Object.freeze([])

const ENGINE_CONFIG = {
  background: '#241C30',
  boneColor: '#E8DDCA',
  selectedColor: '#B58BE3',
  ambientIntensity: 1.6,
  directionalIntensity: 2.2,
}

/* =========================================================
   ERROR BOUNDARY
========================================================= */

class AnatomyErrorBoundary extends Component {
  constructor(props) {
    super(props)

    this.state = {
      hasError: false,
    }
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    }
  }

  componentDidCatch(error) {
    console.error(
      'NOTAGOODPHYSIO anatomy rendering error:',
      error
    )
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          style={{
            width: '100%',
            height: '100%',
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '12px',
            overflow: 'auto',
            background: ENGINE_CONFIG.background,
            color: '#FAF8F4',
            textAlign: 'center',
          }}
        >
          <h3>Unable to load anatomy</h3>

          <p>
            The anatomical model or rendering
            environment could not be initialised.
          </p>

          <button
            type="button"
            onClick={() => {
              useGLTF.clear(this.props.modelUrl)

              this.setState({
                hasError: false,
              })
            }}
            style={{
              padding: '10px 20px',
              border: '1px solid #B58BE3',
              borderRadius: '8px',
              background: '#70518D',
              color: '#FFFFFF',
              cursor: 'pointer',
            }}
          >
            Retry
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

/* =========================================================
   LOADING STATE
========================================================= */

function AnatomyLoader() {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: ENGINE_CONFIG.background,
        pointerEvents: 'none',
      }}
    >
      <div
        role="status"
        aria-live="polite"
        style={{
          minWidth: '200px',
          color: '#FAF8F4',
          textAlign: 'center',
          fontFamily: 'inherit',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '2px',
          }}
        >
          NOTAGOODPHYSIO
        </div>

        <div
          style={{
            margin: '16px auto',
            width: '40px',
            height: '2px',
            background: '#B58BE3',
          }}
        />

        <div
          style={{
            fontSize: '12px',
            opacity: 0.7,
          }}
        >
          Loading anatomical geometry...
        </div>
      </div>
    </div>
  )
}

/* =========================================================
   STRUCTURE UTILITIES
========================================================= */

function normaliseStructureIds(value) {
  if (!value) return EMPTY_STRUCTURES

  if (Array.isArray(value)) {
    return value.filter(
      (item) =>
        typeof item === 'string' &&
        item.length > 0
    )
  }

  return typeof value === 'string'
    ? [value]
    : EMPTY_STRUCTURES
}

function formatStructureName(name = '') {
  const side = name.endsWith('_r')
    ? 'Right'
    : name.endsWith('_l')
      ? 'Left'
      : ''

  const cleaned = name
    .replace(/_[rl]$/, '')
    .replace(/_/g, ' ')
    .trim()

  const formatted = cleaned.replace(
    /\b\w/g,
    (character) => character.toUpperCase()
  )

  return side
    ? `${side} ${formatted}`
    : formatted
}

function createMeshInventory(model) {
  const meshes = []

  model.traverse((object) => {
    if (!object.isMesh) return

    const geometry = object.geometry

    const positionCount =
      geometry?.attributes?.position?.count || 0

    const indexCount =
      geometry?.index?.count || 0

    meshes.push({
      id: object.name,
      name: formatStructureName(object.name),
      uuid: object.uuid,
      vertices: positionCount,
      triangles: Math.floor(
        (indexCount || positionCount) / 3
      ),
    })
  })

  return meshes
}

/* =========================================================
   BOUNDING BOX UTILITIES
========================================================= */

function getStructureBounds(
  model,
  structureIds = EMPTY_STRUCTURES
) {
  const bounds = new THREE.Box3()

  const targetIds = new Set(structureIds)

  const temporaryBounds = new THREE.Box3()

  model.updateMatrixWorld(true)

  model.traverse((object) => {
    if (!object.isMesh) return

    if (
      targetIds.size > 0 &&
      !targetIds.has(object.name)
    ) {
      return
    }

    if (!object.geometry) return

    if (!object.geometry.boundingBox) {
      object.geometry.computeBoundingBox()
    }

    if (!object.geometry.boundingBox) return

    temporaryBounds
      .copy(object.geometry.boundingBox)
      .applyMatrix4(object.matrixWorld)

    bounds.union(temporaryBounds)
  })

  return bounds
}

/* =========================================================
   CAMERA FRAMING
========================================================= */

function calculateCameraFit({
  camera,
  bounds,
  direction,
  margin = 1.18,
  aspect = camera.aspect,
}) {
  const center = bounds.getCenter(
    new THREE.Vector3()
  )

  const sphere = bounds.getBoundingSphere(
    new THREE.Sphere()
  )

  const radius = Math.max(
    sphere.radius,
    0.001
  )

  const viewDirection = direction
    ? direction.clone().normalize()
    : new THREE.Vector3(0, 0, 1)

  if (viewDirection.lengthSq() < 0.000001) {
    viewDirection.set(0, 0, 1)
  }

  const referenceUp = camera.up.clone().normalize()

  if (
    Math.abs(
      referenceUp.dot(viewDirection)
    ) > 0.999
  ) {
    referenceUp.set(0, 0, 1)
  }

  const right = new THREE.Vector3()
    .crossVectors(referenceUp, viewDirection)
    .normalize()

  const up = new THREE.Vector3()
    .crossVectors(viewDirection, right)
    .normalize()

  const verticalFov =
    THREE.MathUtils.degToRad(camera.fov)

  const verticalTangent = Math.tan(
    verticalFov / 2
  )

  const horizontalTangent =
    verticalTangent *
    Math.max(aspect, 0.01)

  const corners = []

  for (const x of [bounds.min.x, bounds.max.x]) {
    for (const y of [bounds.min.y, bounds.max.y]) {
      for (const z of [bounds.min.z, bounds.max.z]) {
        corners.push(
          new THREE.Vector3(x, y, z)
        )
      }
    }
  }

  let requiredDistance = 0

  const offset = new THREE.Vector3()

  for (const corner of corners) {
    offset.copy(corner).sub(center)

    const horizontal = Math.abs(
      offset.dot(right)
    )

    const vertical = Math.abs(
      offset.dot(up)
    )

    const depth = offset.dot(viewDirection)

    const horizontalDistance =
      horizontal / horizontalTangent

    const verticalDistance =
      vertical / verticalTangent

    requiredDistance = Math.max(
      requiredDistance,
      depth +
        Math.max(
          horizontalDistance,
          verticalDistance
        ) * margin
    )
  }

  const distance = Math.max(
    requiredDistance,
    radius * 0.1,
    0.001
  )

  return { center, radius, viewDirection, distance }
}

function frameCamera({
  camera,
  controls,
  bounds,
  direction,
  margin = 1.18,
}) {
  if (!bounds || bounds.isEmpty()) {
    return false
  }

  const { center, radius, viewDirection, distance } =
    calculateCameraFit({ camera, bounds, direction, margin })

  camera.position
    .copy(center)
    .addScaledVector(
      viewDirection,
      distance
    )

  camera.near = Math.max(
    radius / 1000,
    0.00001
  )

  camera.far = Math.max(
    distance + radius * 100,
    10
  )

  camera.zoom = 1

  camera.lookAt(center)
  camera.updateProjectionMatrix()

  if (controls) {
    controls.target.copy(center)

    controls.minDistance = Math.max(
      radius * 0.015,
      0.0001
    )

    controls.maxDistance = Math.max(
      distance * 15,
      radius * 30
    )

    controls.update()
  }

  return true
}

/* =========================================================
   ANATOMICAL MODEL
========================================================= */

function AnatomyModel({
  modelUrl,
  selectedIds,
  isolatedIds,
  hiddenIds,
  opacity,
  onStructureSelect,
  onModelReady,
  onModelDispose,

  landmarkCaptureEnabled,
  landmarkAssetId,
  landmarkAssetVersion,
  landmarkUnits,
  onLandmarkCapture,
}) {
  const { scene } = useGLTF(
    modelUrl,
    false,
    true
  )

  const invalidate = useThree(
    (state) => state.invalidate
  )

  const model = useMemo(() => {
    return scene.clone(true)
  }, [scene])

  const meshInventory = useMemo(
    () => createMeshInventory(model),
    [model]
  )

  const fullBounds = useMemo(
    () => getStructureBounds(model),
    [model]
  )

  /* Create independent, shared material variants.
     Source geometry remains unchanged. */

  useLayoutEffect(() => {
    const originalMaterials = new Map()

    const normalMaterial =
      new THREE.MeshStandardMaterial({
        color: ENGINE_CONFIG.boneColor,
        roughness: 0.85,
        metalness: 0,
      })

    const selectedMaterial =
      new THREE.MeshStandardMaterial({
        color: ENGINE_CONFIG.selectedColor,
        roughness: 0.7,
        metalness: 0,
      })

    model.traverse((object) => {
      if (!object.isMesh) return

      originalMaterials.set(
        object,
        object.material
      )

      object.material = normalMaterial

      object.userData.anatomyMaterials = {
        normal: normalMaterial,
        selected: selectedMaterial,
      }

      object.castShadow = false
      object.receiveShadow = false
    })

    return () => {
      originalMaterials.forEach(
        (material, object) => {
          object.material = material

          delete object.userData.anatomyMaterials
        }
      )

      normalMaterial.dispose()
      selectedMaterial.dispose()
    }
  }, [model])

  /* Apply selection, isolation and visibility */

  useLayoutEffect(() => {
    const selected = new Set(selectedIds)
    const isolated = new Set(isolatedIds)
    const hidden = new Set(hiddenIds)

    model.traverse((object) => {
      if (!object.isMesh) return

      const structureId = object.name

      const isSelected =
        selected.has(structureId)

      const isIsolated =
        isolated.size === 0 ||
        isolated.has(structureId)

      object.visible =
        isIsolated &&
        !hidden.has(structureId)

      const materials =
        object.userData.anatomyMaterials

      if (!materials) return

      object.material = isSelected
        ? materials.selected
        : materials.normal

      const material = object.material

      const transparent = opacity < 1

      if (
        material.transparent !== transparent
      ) {
        material.transparent = transparent
        material.needsUpdate = true
      }

      material.opacity = opacity
      material.depthWrite = !transparent
    })

    invalidate()
  }, [
    model,
    selectedIds,
    isolatedIds,
    hiddenIds,
    opacity,
    invalidate,
  ])

  /* Register actual browser-loaded geometry */

  useEffect(() => {
    onModelReady({
      model,
      meshInventory,
      fullBounds,
    })

    return () => {
      onModelDispose(model)
    }
  }, [
    model,
    meshInventory,
    fullBounds,
    onModelReady,
    onModelDispose,
  ])

  /* Direct anatomical selection */

  function handleSelection(event) {
    if (event.delta > 5) return

    const object = event.object

    if (!object?.isMesh) return

    if (!object.visible) return

    let parent = object.parent

    while (parent) {
      if (!parent.visible) return

      parent = parent.parent
    }

    event.stopPropagation()

    if (landmarkCaptureEnabled) {
      const geometry = captureLandmarkGeometry(
        event,
        {
          assetId: landmarkAssetId,
          assetVersion: landmarkAssetVersion,
          units: landmarkUnits,
        }
      )

      if (geometry) {
        onLandmarkCapture?.({
          meshId: object.name,
          name: formatStructureName(object.name),
          geometry,
          type: 'landmark-surface-capture',
        })
      }

      return
    }

    onStructureSelect?.({
      id: object.name,
      name: formatStructureName(
        object.name
      ),
      type: 'anatomical-structure',
    })
  }

  return (
    <primitive
      object={model}
      dispose={null}
      onClick={handleSelection}
    />
  )
}

/* =========================================================
   CAMERA CONTROLLER
========================================================= */

function AnatomyCameraController({
  modelDataRef,
  controlsRef,
  resetKey,
  focusKey,
  focusIds,
  modelRevision,
}) {
  const camera = useThree(
    (state) => state.camera
  )

  const invalidate = useThree(
    (state) => state.invalidate
  )

  const width = useThree(
    (state) => state.size.width
  )

  const height = useThree(
    (state) => state.size.height
  )

  const initialViewRef = useRef(null)
  const framingRef = useRef(null)
  const previousAspectRef = useRef(null)

  const previousResetRef = useRef(resetKey)
  const previousFocusRef = useRef(focusKey)

  /* Frame model when geometry becomes available */

  useEffect(() => {
    const data = modelDataRef.current
    const controls = controlsRef.current

    if (!data || !controls) return

    if (width <= 0 || height <= 0) return

    if (
      initialViewRef.current?.model ===
      data.model
    ) {
      return
    }

    const success = frameCamera({
      camera,
      controls,
      bounds: data.fullBounds,
      direction: new THREE.Vector3(0, 0, 1),
      margin: 1.18,
    })

    if (!success) return

    framingRef.current = { bounds: data.fullBounds, margin: 1.18 }
    previousAspectRef.current = width / height

    initialViewRef.current = {
      model: data.model,
      position: camera.position.clone(),
      target: controls.target.clone(),
      zoom: camera.zoom,
      near: camera.near,
      far: camera.far,
      minDistance: controls.minDistance,
      maxDistance: controls.maxDistance,
    }

    previousResetRef.current = resetKey
    previousFocusRef.current = focusKey

    invalidate()
  }, [
    modelRevision,
    camera,
    controlsRef,
    modelDataRef,
    width,
    height,
    resetKey,
    focusKey,
    invalidate,
  ])

  /* Preserve rotation, pan and relative zoom when the real canvas
     changes aspect (including when a panel opens). */
  useEffect(() => {
    if (width <= 0 || height <= 0) return

    const aspect = width / height
    const previousAspect = previousAspectRef.current
    previousAspectRef.current = aspect

    const controls = controlsRef.current
    const frame = framingRef.current

    if (
      !controls || !frame || !previousAspect ||
      Math.abs(aspect - previousAspect) < 0.0001 ||
      previousResetRef.current !== resetKey ||
      previousFocusRef.current !== focusKey
    ) return

    const offset = camera.position.clone().sub(controls.target)
    if (offset.lengthSq() < 0.000001) return

    const direction = offset.clone().normalize()
    const previousFit = calculateCameraFit({
      camera, ...frame, direction, aspect: previousAspect,
    })
    const nextFit = calculateCameraFit({
      camera, ...frame, direction, aspect,
    })
    const newDistance = offset.length() * nextFit.distance / previousFit.distance
    if (!Number.isFinite(newDistance) || newDistance <= 0) return

    controls.maxDistance = Math.max(controls.maxDistance, newDistance * 2)
    camera.far = Math.max(camera.far, newDistance + nextFit.radius * 100)
    camera.position.copy(controls.target).addScaledVector(
      direction,
      Math.max(controls.minDistance, newDistance)
    )
    camera.updateProjectionMatrix()
    controls.update()
    invalidate()
  }, [width, height, camera, controlsRef, resetKey, focusKey, invalidate])

  /* Restore complete model framing */

  useEffect(() => {
    if (
      previousResetRef.current === resetKey
    ) {
      return
    }

    previousResetRef.current = resetKey

    const initial = initialViewRef.current
    const controls = controlsRef.current
    const data = modelDataRef.current

    if (!initial || !controls || !data) {
      return
    }

    const direction = initial.position
      .clone()
      .sub(initial.target)
      .normalize()

    frameCamera({
      camera,
      controls,
      bounds: data.fullBounds,
      direction,
      margin: 1.18,
    })

    framingRef.current = { bounds: data.fullBounds, margin: 1.18 }
    invalidate()
  }, [
    resetKey,
    camera,
    controlsRef,
    modelDataRef,
    invalidate,
  ])

  /* Focus individual structures or regions */

  useEffect(() => {
    if (
      previousFocusRef.current === focusKey
    ) {
      return
    }

    previousFocusRef.current = focusKey

    const data = modelDataRef.current
    const controls = controlsRef.current

    if (!data || !controls) return

    if (focusIds.length === 0) return

    const bounds = getStructureBounds(
      data.model,
      focusIds
    )

    if (bounds.isEmpty()) return

    const direction = camera.position
      .clone()
      .sub(controls.target)
      .normalize()

    frameCamera({
      camera,
      controls,
      bounds,
      direction,
      margin: 1.22,
    })

    framingRef.current = { bounds, margin: 1.22 }
    invalidate()
  }, [
    focusKey,
    focusIds,
    camera,
    controlsRef,
    modelDataRef,
    invalidate,
  ])

  return null
}

/* =========================================================
   ORBIT CONTROLS
========================================================= */

function AnatomyControls({ controlsRef }) {
  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableRotate
      enableZoom
      enablePan
      enableDamping
      dampingFactor={0.08}
      rotateSpeed={0.65}
      zoomSpeed={0.85}
      panSpeed={0.7}
      minDistance={0.0001}
      maxDistance={1000}
      autoRotate={false}
      mouseButtons={{
        LEFT: THREE.MOUSE.ROTATE,
        MIDDLE: THREE.MOUSE.DOLLY,
        RIGHT: THREE.MOUSE.PAN,
      }}
      touches={{
        ONE: THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_PAN,
      }}
    />
  )
}

/* =========================================================
   SCENE LIGHTING
========================================================= */

function AnatomyLighting() {
  return (
    <>
      <ambientLight
        intensity={
          ENGINE_CONFIG.ambientIntensity
        }
      />

      <directionalLight
        position={[4, 6, 5]}
        intensity={
          ENGINE_CONFIG.directionalIntensity
        }
      />

      <directionalLight
        position={[-4, 2, -3]}
        intensity={0.8}
        color="#DCCBE9"
      />

      <hemisphereLight
        args={[
          '#FAF8F4',
          '#49345F',
          0.6,
        ]}
      />
    </>
  )
}

/* =========================================================
   LANDMARK DRAFT PREVIEW

   Temporary, non-interactive surface marker.
   Never writes to the landmark registry.
========================================================= */

const DRAFT_PREVIEW_CONFIG = Object.freeze({
  colour: '#75E0CF',
  centreColour: '#D9FFF7',
  radiusPixels: 8,
  minimumScale: 0.000001,
  maximumScale: 100,
  occlusionTolerancePixels: 1.5,
})

function LandmarkDraftPreview({
  active = true,
  model,
  geometry,
  assetId,
  assetVersion,
  units,
  selectedIds,
  enabled,
}) {
  const markerRef = useRef(null)

  const invalidate = useThree(
    state => state.invalidate
  )

  const targetMesh = useMemo(() => {
    if (
      !enabled ||
      !model ||
      !geometry ||
      geometry.assetId !== assetId ||
      geometry.assetVersion !== assetVersion ||
      geometry.units !== units ||
      geometry.coordinateSpace !== 'mesh-local' ||
      !selectedIds.includes(geometry.meshId) ||
      !Array.isArray(geometry.position) ||
      geometry.position.length !== 3 ||
      !geometry.position.every(Number.isFinite)
    ) {
      return null
    }

    return findLandmarkMesh(
      model,
      geometry.meshId
    )
  }, [
    model,
    geometry,
    assetId,
    assetVersion,
    units,
    selectedIds,
    enabled,
  ])

  const cameraSpace = useMemo(
    () => new THREE.Vector3(),
    []
  )

  const projected = useMemo(
    () => new THREE.Vector3(),
    []
  )

  const raycaster = useMemo(
    () => new THREE.Raycaster(),
    []
  )

  const direction = useMemo(
    () => new THREE.Vector3(),
    []
  )

  const intersections = useMemo(
    () => [],
    []
  )

  useEffect(() => {
    invalidate()
  }, [
    geometry,
    targetMesh,
    enabled,
    invalidate,
  ])

  useFrame(({ camera, size }) => {
    const marker = markerRef.current

    if (!marker) return

    marker.visible = false

    if (
      !enabled ||
      !targetMesh ||
      !geometry ||
      size.height <= 0
    ) {
      return
    }

    let object = targetMesh

    while (object) {
      if (!object.visible) return
      object = object.parent
    }

    const position = localToWorldPosition(
      targetMesh,
      geometry.position
    )

    if (!position) return

    camera.updateMatrixWorld()

    cameraSpace
      .copy(position)
      .applyMatrix4(
        camera.matrixWorldInverse
      )

    const depth = -cameraSpace.z

    if (
      !Number.isFinite(depth) ||
      depth <= 0
    ) {
      return
    }

    let unitsPerPixel = null

    if (camera.isPerspectiveCamera) {
      const fov = THREE.MathUtils.degToRad(
        camera.getEffectiveFOV()
      )

      unitsPerPixel =
        (2 * depth * Math.tan(fov / 2)) /
        size.height
    } else if (camera.isOrthographicCamera) {
      unitsPerPixel =
        (camera.top - camera.bottom) /
        camera.zoom /
        size.height
    }

    if (
      !Number.isFinite(unitsPerPixel) ||
      unitsPerPixel <= 0
    ) {
      return
    }

    projected
      .copy(position)
      .project(camera)

    if (
      Math.abs(projected.x) > 1 ||
      Math.abs(projected.y) > 1 ||
      Math.abs(projected.z) > 1
    ) {
      return
    }

    // Only anatomical geometry can occlude
    // the draft preview.

    raycaster.setFromCamera(
      projected,
      camera
    )

    direction
      .copy(position)
      .sub(raycaster.ray.origin)

    const targetDistance = direction.dot(
      raycaster.ray.direction
    )

    if (targetDistance <= 0) return

    raycaster.near = 0

    raycaster.far = Math.max(
      0,
      targetDistance -
        unitsPerPixel *
          DRAFT_PREVIEW_CONFIG.occlusionTolerancePixels
    )

    intersections.length = 0

    raycaster.intersectObject(
      model,
      true,
      intersections
    )

    const blocked = intersections.some(
      intersection => {
        if (!intersection.object.isMesh) {
          return false
        }

        let ancestor = intersection.object

        while (ancestor) {
          if (!ancestor.visible) {
            return false
          }

          ancestor = ancestor.parent
        }

        return true
      }
    )

    if (blocked) return

    const scale = THREE.MathUtils.clamp(
      unitsPerPixel *
        (active ? DRAFT_PREVIEW_CONFIG.radiusPixels : 5),
      DRAFT_PREVIEW_CONFIG.minimumScale,
      DRAFT_PREVIEW_CONFIG.maximumScale
    )

    marker.position.copy(position)

    // Orient the preview ring towards
    // the camera for consistent readability.

    marker.quaternion.copy(
      camera.quaternion
    )

    marker.scale.setScalar(scale)

    marker.visible = true
  })

  if (!targetMesh) return null

  return (
    <group
      ref={markerRef}
      name="landmark-draft-preview"
      visible={false}
      scale={0.000001}
    >
      <mesh
        renderOrder={100}
        raycast={() => {}}
      >
        <ringGeometry
          args={[0.76, 1, 48]}
        />

        <meshBasicMaterial
          color={active ? '#D9FFF7' : DRAFT_PREVIEW_CONFIG.colour}
          side={THREE.DoubleSide}
          transparent
          opacity={0.95}
          depthTest={false}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <mesh
        renderOrder={101}
        raycast={() => {}}
      >
        <circleGeometry
          args={[0.29, 32]}
        />

        <meshBasicMaterial
          color={DRAFT_PREVIEW_CONFIG.centreColour}
          side={THREE.DoubleSide}
          depthTest={false}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <mesh
        renderOrder={99}
        raycast={() => {}}
      >
        <circleGeometry
          args={[1.35, 48]}
        />

        <meshBasicMaterial
          color={active ? '#D9FFF7' : DRAFT_PREVIEW_CONFIG.colour}
          side={THREE.DoubleSide}
          transparent
          opacity={0.12}
          depthTest={false}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

/* =========================================================
   INTERNAL ANATOMICAL SCENE
========================================================= */

function AnatomyScene({
  modelUrl,
  selectedIds,
  isolatedIds,
  hiddenIds,
  opacity,
  resetKey,
  focusKey,
  focusIds,
  onStructureSelect,
  onGeometryReady,

  landmarkRegistrations,
  landmarkAssetId,
  landmarkAssetVersion,
  landmarkUnits,

  landmarksEnabled,
  landmarkCaptureEnabled,
  landmarkDraftGeometry,
  landmarkDrafts,
  activeDraftLandmarkId,
  selectedLandmarkKey,

  showLandmarkLabels,
  showLandmarkReviewStatus,
  verifiedLandmarksOnly,
  landmarkMarkerSize,
  landmarkSurfaceTolerance,

  onLandmarkSelect,
  onLandmarkHover,
  onLandmarkCapture,
  onLandmarksResolved,
}) {
  const controlsRef = useRef(null)
  const modelDataRef = useRef(null)

  const [activeModel, setActiveModel] =
    useState(null)

  const [modelRevision, setModelRevision] =
    useState(0)

  const [visibilityRevision, setVisibilityRevision] =
    useState(0)

  useLayoutEffect(() => {
    setVisibilityRevision(
      revision => revision + 1
    )
  }, [
    activeModel,
    hiddenIds,
    isolatedIds,
  ])

  const invalidate = useThree(
    (state) => state.invalidate
  )

  const geometryCallbackRef = useRef(
    onGeometryReady
  )

  useEffect(() => {
    geometryCallbackRef.current =
      onGeometryReady
  }, [onGeometryReady])

  // Model readiness is now tracked reactively.

  const handleModelReady = useCallback(
    (data) => {
      modelDataRef.current = data

      setActiveModel(data.model)

      setModelRevision(
        revision => revision + 1
      )

      const controls = controlsRef.current

      if (controls) {
        frameCamera({
          camera: controls.object,
          controls,
          bounds: data.fullBounds,
          direction: new THREE.Vector3(
            0,
            0,
            1
          ),
          margin: 1.18,
        })
      }

      geometryCallbackRef.current?.({
        modelUrl,
        meshCount: data.meshInventory.length,
        meshNames: data.meshInventory.map(
          (mesh) => mesh.id
        ),
        meshes: data.meshInventory,
      })

      invalidate()
    },
    [modelUrl, invalidate]
  )

  const handleModelDispose = useCallback(
    (model) => {
      if (
        modelDataRef.current?.model === model
      ) {
        modelDataRef.current = null

        setActiveModel(current =>
          current === model
            ? null
            : current
        )
      }
    },
    []
  )

  return (
    <>
      <color
        attach="background"
        args={[ENGINE_CONFIG.background]}
      />

      <AnatomyLighting />

      <AnatomyControls
        controlsRef={controlsRef}
      />

      <Suspense fallback={null}>
        <AnatomyModel
          modelUrl={modelUrl}
          selectedIds={selectedIds}
          isolatedIds={isolatedIds}
          hiddenIds={hiddenIds}
          opacity={opacity}
          onStructureSelect={
            onStructureSelect
          }
          onModelReady={handleModelReady}
          onModelDispose={
            handleModelDispose
          }

          landmarkCaptureEnabled={
            landmarkCaptureEnabled
          }

          landmarkAssetId={
            landmarkAssetId
          }

          landmarkAssetVersion={
            landmarkAssetVersion
          }

          landmarkUnits={
            landmarkUnits
          }

          onLandmarkCapture={
            onLandmarkCapture
          }
        />

        <LandmarkLayer
          model={activeModel}

          registrations={
            landmarkRegistrations
          }

          assetId={
            landmarkAssetId
          }

          assetVersion={
            landmarkAssetVersion
          }

          enabled={
            landmarksEnabled &&
            !landmarkCaptureEnabled
          }

          selectedLandmarkKey={
            selectedLandmarkKey
          }

          hiddenStructures={
            hiddenIds
          }

          isolatedStructures={
            isolatedIds
          }

          showLabels={
            showLandmarkLabels
          }

          showReviewStatus={
            showLandmarkReviewStatus
          }

          verifiedOnly={
            verifiedLandmarksOnly
          }

          markerSize={
            landmarkMarkerSize
          }

          surfaceTolerance={
            landmarkSurfaceTolerance
          }

          visibilityRevision={
            visibilityRevision
          }

          onLandmarkSelect={
            onLandmarkSelect
          }

          onLandmarkHover={
            onLandmarkHover
          }

          onLandmarksResolved={
            onLandmarksResolved
          }
        />

        {Array.isArray(landmarkDrafts) ? (
          landmarkDrafts.map((draft) => (
            <LandmarkDraftPreview
              key={draft.key}
              active={
                draft.landmarkId === activeDraftLandmarkId
              }
              model={activeModel}
              geometry={draft.geometry}
              assetId={landmarkAssetId}
              assetVersion={landmarkAssetVersion}
              units={landmarkUnits}
              selectedIds={selectedIds}
              enabled={
                landmarksEnabled &&
                !verifiedLandmarksOnly &&
                Boolean(draft.geometry)
              }
            />
          ))
        ) : (
          <LandmarkDraftPreview
            model={activeModel}
            geometry={landmarkDraftGeometry}
            assetId={landmarkAssetId}
            assetVersion={landmarkAssetVersion}
            units={landmarkUnits}
            selectedIds={selectedIds}
            enabled={
              landmarksEnabled &&
              !verifiedLandmarksOnly &&
              Boolean(landmarkDraftGeometry)
            }
          />
        )}

        <AnatomyCameraController
          modelDataRef={modelDataRef}
          controlsRef={controlsRef}
          resetKey={resetKey}
          focusKey={focusKey}
          focusIds={focusIds}
          modelRevision={
            modelRevision
          }
        />
      </Suspense>
    </>
  )
}

/* =========================================================
   PUBLIC ANATOMY CANVAS

   Backward-compatible properties:
   selectedStructure
   isolatedStructure

   New multi-mesh properties:
   selectedStructures
   isolatedStructures
   focusStructures
   focusKey
   onGeometryReady
========================================================= */

function AnatomyCanvas({
  modelUrl = DEFAULT_MODEL_URL,
  minHeight = 300,
  renderQuality = 'balanced',

  selectedStructure = null,
  selectedStructures = null,

  isolatedStructure = null,
  isolatedStructures = null,

  hiddenStructures = EMPTY_STRUCTURES,

  opacity = 1,

  resetKey = 0,

  focusKey = 0,
  focusStructures = EMPTY_STRUCTURES,

  onStructureSelect,
  onGeometryReady,

  landmarkRegistrations = EMPTY_LANDMARKS,

  landmarkAssetId = null,
  landmarkAssetVersion = null,
  landmarkUnits = null,

  landmarksEnabled = false,
  landmarkCaptureEnabled = false,
  landmarkDraftGeometry = null,
  landmarkDrafts = null,
  activeDraftLandmarkId = null,

  selectedLandmarkKey = null,

  showLandmarkLabels = true,
  showLandmarkReviewStatus = true,
  verifiedLandmarksOnly = false,

  landmarkMarkerSize = 1,
  landmarkSurfaceTolerance = null,

  onLandmarkSelect,
  onLandmarkHover,
  onLandmarkCapture,
  onLandmarksResolved,
}) {
  const selectedIds = useMemo(
    () =>
      normaliseStructureIds(
        selectedStructures ??
          selectedStructure
      ),
    [
      selectedStructures,
      selectedStructure,
    ]
  )

  const isolatedIds = useMemo(
    () =>
      normaliseStructureIds(
        isolatedStructures ??
          isolatedStructure
      ),
    [
      isolatedStructures,
      isolatedStructure,
    ]
  )

  const hiddenIds = useMemo(
    () =>
      normaliseStructureIds(
        hiddenStructures
      ),
    [hiddenStructures]
  )

  const focusIds = useMemo(
    () =>
      normaliseStructureIds(
        focusStructures
      ),
    [focusStructures]
  )

  const [loadedModelUrl, setLoadedModelUrl] =
    useState(null)

  const geometryReadyCallbackRef =
    useRef(onGeometryReady)

  useEffect(() => {
    geometryReadyCallbackRef.current =
      onGeometryReady
  }, [onGeometryReady])

  const handleCanvasGeometryReady = useCallback(
    data => {
      setLoadedModelUrl(data.modelUrl)

      geometryReadyCallbackRef.current?.(data)
    },
    []
  )

  const safeOpacity = Number.isFinite(opacity)
    ? Math.max(0, Math.min(1, opacity))
    : 1

  return (
    <div
      aria-label="Interactive three-dimensional anatomy viewer"
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight,
        overflow: 'hidden',
        background: ENGINE_CONFIG.background,
        touchAction: 'none',
      }}
    >
      <AnatomyErrorBoundary
        key={modelUrl}
        modelUrl={modelUrl}
      >
        <Canvas
          frameloop="demand"
          dpr={renderQuality === 'low' ? 1 : renderQuality === 'high' ? [1, 2] : [1, 1.5]}
          shadows={false}
          camera={{
            position: [0, 0, 4],
            fov: 40,
            near: 0.001,
            far: 10000,
          }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'low-power',
          }}
          fallback={
            <div
              style={{
                padding: '24px',
                color: '#FAF8F4',
                textAlign: 'center',
              }}
            >
              Your browser does not support
              the required 3D rendering
              environment.
            </div>
          }
          onPointerMissed={(event) => {
            if (event.button !== 0) return

            if (landmarkCaptureEnabled) {
              return
            }

            onStructureSelect?.(null)
          }}
        >
          <AnatomyScene
            key={modelUrl}
            modelUrl={modelUrl}
            selectedIds={selectedIds}
            isolatedIds={isolatedIds}
            hiddenIds={hiddenIds}
            opacity={safeOpacity}
            resetKey={resetKey}
            focusKey={focusKey}
            focusIds={focusIds}
            onStructureSelect={
              onStructureSelect
            }
            onGeometryReady={
              handleCanvasGeometryReady
            }

            landmarkRegistrations={
              landmarkRegistrations
            }

            landmarkAssetId={
              landmarkAssetId
            }

            landmarkAssetVersion={
              landmarkAssetVersion
            }

            landmarkUnits={
              landmarkUnits
            }

            landmarksEnabled={
              landmarksEnabled
            }

            landmarkCaptureEnabled={
              landmarkCaptureEnabled
            }

            landmarkDraftGeometry={
              landmarkDraftGeometry
            }

            landmarkDrafts={landmarkDrafts}

            activeDraftLandmarkId={
              activeDraftLandmarkId
            }

            selectedLandmarkKey={
              selectedLandmarkKey
            }

            showLandmarkLabels={
              showLandmarkLabels
            }

            showLandmarkReviewStatus={
              showLandmarkReviewStatus
            }

            verifiedLandmarksOnly={
              verifiedLandmarksOnly
            }

            landmarkMarkerSize={
              landmarkMarkerSize
            }

            landmarkSurfaceTolerance={
              landmarkSurfaceTolerance
            }

            onLandmarkSelect={
              onLandmarkSelect
            }

            onLandmarkHover={
              onLandmarkHover
            }

            onLandmarkCapture={
              onLandmarkCapture
            }

            onLandmarksResolved={
              onLandmarksResolved
            }
          />
        </Canvas>

        {loadedModelUrl !== modelUrl && (
          <AnatomyLoader />
        )}
      </AnatomyErrorBoundary>
    </div>
  )
}

export default AnatomyCanvas
