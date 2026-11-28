
import { Suspense, useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Html, OrbitControls, useGLTF } from '@react-three/drei'
import { Plane, Vector3 } from 'three'
import {
  Activity,
  Bone,
  RotateCcw,
  ZoomIn,
  X,
} from 'lucide-react'
import { ATTRIBUTION } from 'open-anatomy-3d'

import './HeroAnatomy.css'

const MODEL_PATH = '/models/anatomy-male.glb'

const systems = [
  {
    id: 'skeleton',
    name: 'Skeletal system',
    label: 'SKELETAL',
    icon: Bone,
    structures: [
      {
        id: 'femur_l',
        name: 'Femur',
        description:
          'The femur is the thigh bone. Its distal end forms part of the knee joint.',
        function: 'Weight bearing · Joint articulation',
      },
      {
        id: 'patella_l',
        name: 'Patella',
        description:
          'The patella is the kneecap. It protects the anterior knee and improves the leverage of the quadriceps.',
        function: 'Protection · Extensor mechanism',
      },
      {
        id: 'lower_leg_l',
        name: 'Lower leg bones',
        description:
          'The lower leg region connects with the femur at the knee and transmits forces towards the ankle.',
        function: 'Weight transfer · Stability',
      },
    ],
  },
  {
    id: 'muscles',
    name: 'Muscular system',
    label: 'MUSCULAR',
    icon: Activity,
    structures: [
      {
        id: 'quadriceps_l',
        name: 'Quadriceps',
        description:
          'The quadriceps muscle group extends the knee and contributes to lower-limb control.',
        function: 'Knee extension · Shock absorption',
      },
      {
        id: 'hamstrings_l',
        name: 'Hamstrings',
        description:
          'The hamstrings contribute to knee flexion and help control movement of the lower limb.',
        function: 'Knee flexion · Dynamic stability',
      },
      {
        id: 'calf_l',
        name: 'Calf muscles',
        description:
          'The calf muscles contribute to ankle plantarflexion and assist in lower-limb movement.',
        function: 'Plantarflexion · Propulsion',
      },
    ],
  },
]

function AnatomyModel({ selectedSystem, selectedStructure, rotation }) {
  const { scene } = useGLTF(MODEL_PATH, false, true)

  const model = useMemo(() => {
    const clonedScene = scene.clone(true)

    const clippingPlanes = [
      new Plane(new Vector3(0, 1, 0), 0.19),
      new Plane(new Vector3(0, -1, 0), 0.23),
    ]

    clonedScene.traverse((object) => {
      if (!object.isMesh) return

      if (Array.isArray(object.material)) {
        object.material = object.material.map((material) => {
          const clonedMaterial = material.clone()
          clonedMaterial.clippingPlanes = clippingPlanes
          return clonedMaterial
        })
      } else if (object.material) {
        object.material = object.material.clone()
        object.material.clippingPlanes = clippingPlanes
      }

      object.castShadow = true
      object.receiveShadow = true
    })

    return clonedScene
  }, [scene])

  const visibleStructures = systems.find(
    (system) => system.id === selectedSystem,
  )?.structures ?? []

  useMemo(() => {
    model.traverse((object) => {
      if (!object.isMesh) return

      const isSelectedSystemStructure = visibleStructures.some(
        (structure) => structure.id === object.name,
      )

      object.visible = selectedStructure
        ? object.name === selectedStructure
        : isSelectedSystemStructure
    })
  }, [model, visibleStructures, selectedStructure])

  return (
    <group
      position={[-0.082, -0.459, -0.011]}
      scale={1.5}
      rotation={[0, (rotation * Math.PI) / 180, 0]}
    >
      <primitive object={model} />
    </group>
  )
}

function ModelLoading() {
  return (
    <Html center>
      <div className="hero-model-loading">
        <span className="hero-loading-spinner" />
        <span>Loading knee anatomy...</span>
      </div>
    </Html>
  )
}

function HeroAnatomy() {
  const [selectedSystem, setSelectedSystem] = useState('skeleton')
  const [selectedStructure, setSelectedStructure] = useState(null)
  const [rotation, setRotation] = useState(0)
  const [showInfo, setShowInfo] = useState(false)

  const activeSystem = systems.find(
    (system) => system.id === selectedSystem,
  )

  const activeStructure = activeSystem.structures.find(
    (structure) => structure.id === selectedStructure,
  )

  const resetViewer = () => {
    setSelectedSystem('skeleton')
    setSelectedStructure(null)
    setRotation(0)
    setShowInfo(false)
  }

  const selectSystem = (systemId) => {
    setSelectedSystem(systemId)
    setSelectedStructure(null)
    setShowInfo(false)
  }

  const selectStructure = (structureId) => {
    setSelectedStructure(
      selectedStructure === structureId ? null : structureId,
    )
    setShowInfo(true)
  }

  return (
    <section
      className="hero-anatomy"
      aria-label="Interactive knee anatomy dashboard"
    >
      <div className="hero-anatomy-header">
        <div>
          <span className="hero-anatomy-eyebrow">
            <span className="hero-live-dot" />
            INTERACTIVE ANATOMY
          </span>

          <h2>
            Explore human
            <span>movement.</span>
          </h2>
        </div>

        <button
          type="button"
          className="hero-reset"
          onClick={resetViewer}
          aria-label="Reset anatomy viewer"
          title="Reset viewer"
        >
          <RotateCcw size={16} />
        </button>
      </div>

      <div className="hero-dashboard">
        <div className="hero-dashboard-top">
          <div>
            <span className="hero-dashboard-kicker">
              ANATOMICAL REGION
            </span>
            <strong>Knee joint</strong>
          </div>

          <span className="hero-model-status">
            <span />
            3D MODEL
          </span>
        </div>

        <div className="hero-anatomy-stage">
          <div className="hero-anatomy-grid" />

          <div className="hero-stage-label stage-label-top">
            LEFT KNEE / ANTERIOR REGION
          </div>

          <div className="hero-anatomy-center">
            <Canvas
              camera={{
                position: [0, 0, 1.65],
                fov: 34,
              }}
              dpr={[1, 1.5]}
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: 'high-performance',
                localClippingEnabled: true,
              }}
            >
              <ambientLight intensity={1.7} />

              <hemisphereLight
                args={['#fff8ef', '#70518d', 1.8]}
              />

              <directionalLight
                position={[3, 4, 5]}
                intensity={3}
              />

              <directionalLight
                position={[-3, 1, -3]}
                intensity={1.8}
              />

              <Suspense fallback={<ModelLoading />}>
                <AnatomyModel
                  selectedSystem={selectedSystem}
                  selectedStructure={selectedStructure}
                  rotation={rotation}
                />
              </Suspense>

              <OrbitControls
                makeDefault
                target={[0, 0, 0]}
                enablePan={false}
                enableZoom
                minDistance={0.9}
                maxDistance={2.8}
                rotateSpeed={0.65}
              />
            </Canvas>
          </div>

          <div className="hero-stage-label stage-label-bottom">
            DRAG TO ROTATE · SCROLL TO ZOOM
          </div>
        </div>

        <div className="hero-dashboard-controls">
          <div className="hero-system-selector">
            {systems.map((system) => {
              const Icon = system.icon

              return (
                <button
                  type="button"
                  key={system.id}
                  className={
                    selectedSystem === system.id ? 'selected' : ''
                  }
                  onClick={() => selectSystem(system.id)}
                  aria-pressed={selectedSystem === system.id}
                >
                  <Icon size={15} />
                  <span>{system.label}</span>
                </button>
              )
            })}
          </div>

          <button
            type="button"
            className="hero-rotate-button"
            onClick={() => setRotation((current) => current + 45)}
          >
            <RotateCcw size={14} />
            Rotate
          </button>
        </div>

        <div className="hero-structure-area">
          <div className="hero-structure-heading">
            <span>AVAILABLE STRUCTURES</span>
            <span>{activeSystem.structures.length} structures</span>
          </div>

          <div className="hero-structure-list">
            {activeSystem.structures.map((structure) => (
              <button
                type="button"
                key={structure.id}
                className={
                  selectedStructure === structure.id ? 'active' : ''
                }
                onClick={() => selectStructure(structure.id)}
                aria-pressed={selectedStructure === structure.id}
              >
                <span>{structure.name}</span>
                {selectedStructure === structure.id && (
                  <span className="hero-structure-indicator" />
                )}
              </button>
            ))}
          </div>
        </div>

        {showInfo && activeStructure && (
          <div className="hero-anatomy-info">
            <button
              type="button"
              className="hero-info-close"
              onClick={() => setShowInfo(false)}
              aria-label="Close structure information"
            >
              <X size={15} />
            </button>

            <span>SELECTED STRUCTURE</span>
            <h3>{activeStructure.name}</h3>
            <p>{activeStructure.description}</p>
            <small>{activeStructure.function}</small>
          </div>
        )}
      </div>

      <div className="hero-anatomy-bottom">
        <a href="#anatomy" className="hero-anatomy-link">
          Explore the complete Anatomy Lab
          <span>→</span>
        </a>

        <span
          className="hero-model-credit"
          title={ATTRIBUTION}
        >
          MODEL CREDITS
        </span>
      </div>
    </section>
  )
}

useGLTF.preload(MODEL_PATH)

export default HeroAnatomy
