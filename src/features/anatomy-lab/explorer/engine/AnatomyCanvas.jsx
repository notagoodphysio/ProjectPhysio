
import {
  Component,
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useCallback,
} from 'react'

import {
  Canvas,
  useThree,
} from '@react-three/fiber'

import {
  OrbitControls,
  useGLTF,
  Html,
} from '@react-three/drei'

import * as THREE from 'three'

/* =========================================================
   NOTAGOODPHYSIO
   SHARED ANATOMICAL RENDERING ENGINE
   Foundation v0.2
========================================================= */

const DEFAULT_MODEL_URL =
  `${import.meta.env.BASE_URL}models/anatomy/osteology/skeleton.glb`

const EMPTY_STRUCTURES = Object.freeze([])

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
            minHeight: '300px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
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
    <Html center>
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
    </Html>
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

function frameCamera({
  camera,
  controls,
  bounds,
  direction,
  margin = 1.25,
}) {
  if (!bounds || bounds.isEmpty()) {
    return false
  }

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

  const verticalFov =
    THREE.MathUtils.degToRad(camera.fov)

  const horizontalFov =
    2 *
    Math.atan(
      Math.tan(verticalFov / 2) *
        Math.max(camera.aspect, 0.01)
    )

  const limitingFov = Math.min(
    verticalFov,
    horizontalFov
  )

  const distance =
    (radius / Math.sin(limitingFov / 2)) *
    margin

  const viewDirection = direction
    ? direction.clone().normalize()
    : new THREE.Vector3(0, 0, 1)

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
      margin: 1.25,
    })

    if (!success) return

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
      margin: 1.25,
    })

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
      margin: 1.35,
    })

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
}) {
  const controlsRef = useRef(null)
  const modelDataRef = useRef(null)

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

  const revisionRef = useRef(0)

  const cameraControllerRef = useRef(null)

  const handleModelReady = useCallback(
    (data) => {
      modelDataRef.current = data

      revisionRef.current += 1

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
          margin: 1.25,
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

      <Suspense fallback={<AnatomyLoader />}>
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
        />

        <AnatomyCameraController
          ref={cameraControllerRef}
          modelDataRef={modelDataRef}
          controlsRef={controlsRef}
          resetKey={resetKey}
          focusKey={focusKey}
          focusIds={focusIds}
          modelRevision={
            revisionRef.current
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
        minHeight: '300px',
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
          dpr={[1, 1.5]}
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
              onGeometryReady
            }
          />
        </Canvas>
      </AnatomyErrorBoundary>
    </div>
  )
}

export default AnatomyCanvas
