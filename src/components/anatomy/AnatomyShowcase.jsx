
import { useEffect, useRef, useState } from 'react'

import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

import {
  modelUrl,
  ATTRIBUTION,
} from 'open-anatomy-3d'

import {
  ArrowUpRight,
  Scan,
  Layers3,
  Activity,
  Move3D,
  Crosshair,
  Bone,
  RotateCcw,
  Orbit,
  PersonStanding,
} from 'lucide-react'

import './AnatomyShowcase.css'

const anatomyModes = [
  { id: 'surface', label: 'Surface' },
  { id: 'muscles', label: 'Muscles' },
  { id: 'skeleton', label: 'Skeleton' },
  { id: 'systems', label: 'Systems' },
]

function AnatomyModelViewer() {
  const mountRef = useRef(null)
  const modelRef = useRef(null)
  const controlsRef = useRef(null)
  const systemsRef = useRef({})

  const modeRef = useRef('surface')

  const [activeMode, setActiveMode] = useState('surface')
  const [modelStatus, setModelStatus] = useState('loading')
  const [isRotating, setIsRotating] = useState(true)

  const applyAnatomyMode = (mode) => {
    modeRef.current = mode

    const systems = systemsRef.current

    if (!systems.skin) return

    const visibility = {
      surface: {
        skin: true,
        muscles: false,
        skeleton: false,
        organs: false,
        vessels: false,
        nerves: false,
      },

      muscles: {
        skin: false,
        muscles: true,
        skeleton: false,
        organs: false,
        vessels: false,
        nerves: false,
      },

      skeleton: {
        skin: false,
        muscles: false,
        skeleton: true,
        organs: false,
        vessels: false,
        nerves: false,
      },

      systems: {
        skin: false,
        muscles: true,
        skeleton: true,
        organs: true,
        vessels: true,
        nerves: true,
      },
    }

    const selected = visibility[mode]

    Object.entries(selected).forEach(([name, visible]) => {
      if (systems[name]) {
        systems[name].visible = visible
      }
    })
  }

  const changeMode = (mode) => {
    setActiveMode(mode)
    applyAnatomyMode(mode)
  }

  useEffect(() => {
    const mount = mountRef.current

    if (!mount) return

    let renderer
    let controls
    let animationFrame
    let resizeObserver
    let modelScene
    let floorRing
    let disposed = false

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(
      34,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    )

    camera.position.set(0, 1.7, 5.8)

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })

      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, 2)
      )

      renderer.setSize(
        mount.clientWidth,
        mount.clientHeight
      )

      renderer.outputColorSpace = THREE.SRGBColorSpace
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.25
      renderer.setClearColor(0x000000, 0)

      mount.appendChild(renderer.domElement)

      // LIGHTING

      scene.add(
        new THREE.HemisphereLight(
          0xf7edff,
          0x30213f,
          2.1
        )
      )

      const keyLight = new THREE.DirectionalLight(
        0xffeadb,
        3.1
      )

      keyLight.position.set(3, 5, 5)
      scene.add(keyLight)

      const fillLight = new THREE.DirectionalLight(
        0xc3a1ee,
        2.5
      )

      fillLight.position.set(-4, 2, 3)
      scene.add(fillLight)

      const rimLight = new THREE.DirectionalLight(
        0xf0d8ff,
        3.4
      )

      rimLight.position.set(0, 4, -4)
      scene.add(rimLight)

      const lowerLight = new THREE.PointLight(
        0x9d73d0,
        24,
        8
      )

      lowerLight.position.set(0, 0.5, 2)
      scene.add(lowerLight)

      // EXAMINATION PLATFORM

      const platformMaterial = new THREE.MeshStandardMaterial({
        color: 0x70518d,
        metalness: 0.72,
        roughness: 0.3,
        transparent: true,
        opacity: 0.55,
      })

      floorRing = new THREE.Mesh(
        new THREE.RingGeometry(0.72, 1.2, 96),
        platformMaterial
      )

      floorRing.rotation.x = -Math.PI / 2
      floorRing.position.y = 0.035
      scene.add(floorRing)

      const platformCore = new THREE.Mesh(
        new THREE.CircleGeometry(0.7, 96),
        new THREE.MeshBasicMaterial({
          color: 0x70518d,
          transparent: true,
          opacity: 0.12,
        })
      )

      platformCore.rotation.x = -Math.PI / 2
      platformCore.position.y = 0.025
      scene.add(platformCore)

      // ORBIT CONTROLS

      controls = new OrbitControls(
        camera,
        renderer.domElement
      )

      controls.enableDamping = true
      controls.dampingFactor = 0.06
      controls.enablePan = false
      controls.enableZoom = true
      controls.minDistance = 3.4
      controls.maxDistance = 8
      controls.autoRotate = true
      controls.autoRotateSpeed = 0.5
      controls.minPolarAngle = Math.PI * 0.12
      controls.maxPolarAngle = Math.PI * 0.88
      controls.target.set(0, 1.65, 0)
      controls.update()

      controlsRef.current = controls

      // LOAD FEMALE ANATOMICAL MODEL

      const loader = new GLTFLoader()
        .setMeshoptDecoder(MeshoptDecoder)

      loader.load(
        modelUrl('female'),

        (gltf) => {
          if (disposed) return

          modelScene = gltf.scene

          const systemNames = [
            'skin',
            'muscles',
            'skeleton',
            'organs',
            'vessels',
            'nerves',
          ]

          systemNames.forEach((name) => {
            systemsRef.current[name] =
              modelScene.getObjectByName(name)
          })

          modelScene.traverse((object) => {
            if (object.isMesh) {
              object.castShadow = true
              object.receiveShadow = true

              if (object.material) {
                object.material.needsUpdate = true
              }
            }
          })

          // SCALE AND POSITION THE MODEL

          const bounds = new THREE.Box3().setFromObject(modelScene)

          const size = bounds.getSize(new THREE.Vector3())
          const center = bounds.getCenter(new THREE.Vector3())

          const targetHeight = 3.3
          const scale = targetHeight / size.y

          modelScene.scale.setScalar(scale)

          modelScene.position.set(
            -center.x * scale,
            -bounds.min.y * scale,
            -center.z * scale
          )

          scene.add(modelScene)

          modelRef.current = modelScene

          applyAnatomyMode(modeRef.current)

          setModelStatus('ready')
        },

        undefined,

        (error) => {
          console.error('Anatomy model loading failed:', error)

          if (!disposed) {
            setModelStatus('error')
          }
        }
      )

      // RESPONSIVE VIEWPORT

      resizeObserver = new ResizeObserver(() => {
        if (!renderer || !mount) return

        const width = mount.clientWidth
        const height = mount.clientHeight

        if (!width || !height) return

        camera.aspect = width / height
        camera.updateProjectionMatrix()

        renderer.setSize(width, height)
      })

      resizeObserver.observe(mount)

      // RENDER LOOP

      const animate = () => {
        if (disposed) return

        animationFrame = requestAnimationFrame(animate)

        if (controls) controls.update()

        renderer.render(scene, camera)
      }

      animate()

    } catch (error) {
      console.error('Anatomy viewer initialisation failed:', error)

      setModelStatus('error')
    }

    return () => {
      disposed = true

      cancelAnimationFrame(animationFrame)

      if (resizeObserver) {
        resizeObserver.disconnect()
      }

      if (controls) {
        controls.dispose()
      }

      controlsRef.current = null
      modelRef.current = null
      systemsRef.current = {}

      if (modelScene) {
        modelScene.traverse((object) => {
          if (object.isMesh) {
            object.geometry?.dispose()

            if (Array.isArray(object.material)) {
              object.material.forEach((material) => material.dispose())
            } else {
              object.material?.dispose()
            }
          }
        })
      }

      if (floorRing) {
        floorRing.geometry.dispose()
        floorRing.material.dispose()
      }

      if (renderer) {
        renderer.dispose()

        if (renderer.domElement.parentNode === mount) {
          mount.removeChild(renderer.domElement)
        }
      }
    }
  }, [])

  const toggleRotation = () => {
    const nextValue = !isRotating

    setIsRotating(nextValue)

    if (controlsRef.current) {
      controlsRef.current.autoRotate = nextValue
    }
  }

  const resetView = () => {
    if (!controlsRef.current) return

    controlsRef.current.reset()
    controlsRef.current.target.set(0, 1.65, 0)
    controlsRef.current.update()
  }

  return (
    <div className="anatomy-model-panel">

      <div className="anatomy-model-header">
        <div>
          <span className="anatomy-model-kicker">
            INTERACTIVE ANATOMY
          </span>

          <strong>Explore the human form</strong>
        </div>

        <span className="anatomy-live-status">
          <i />
          3D MODEL
        </span>
      </div>

      <div className="anatomy-model-stage">

        <div className="anatomy-stage-glow" />

        <div className="anatomy-stage-grid" />

        <div className="anatomy-stage-orbit anatomy-stage-orbit-one" />
        <div className="anatomy-stage-orbit anatomy-stage-orbit-two" />
        <div className="anatomy-stage-orbit anatomy-stage-orbit-three" />

        <div className="anatomy-stage-crosshair crosshair-top">
          <Crosshair size={17} />
        </div>

        <div className="anatomy-stage-crosshair crosshair-bottom">
          <Crosshair size={17} />
        </div>

        <div
          className="anatomy-model-canvas"
          ref={mountRef}
          aria-label="Interactive female 3D anatomical model"
        />

        {modelStatus === 'loading' && (
          <div className="anatomy-model-loading">
            <div className="anatomy-loading-ring" />
            <strong>Preparing the anatomy lab</strong>
            <span>Loading the 3D human model...</span>
          </div>
        )}

        {modelStatus === 'error' && (
          <div className="anatomy-model-loading anatomy-model-error">
            <Bone size={32} />
            <strong>Unable to load the 3D model</strong>
            <span>Check your connection and reload the page.</span>
          </div>
        )}

        <div className="anatomy-model-callout callout-head">
          <span className="callout-line" />
          <div>
            <small>01 / FORM</small>
            <strong>Human structure</strong>
          </div>
        </div>

        <div className="anatomy-model-callout callout-lower">
          <span className="callout-line" />
          <div>
            <small>02 / FUNCTION</small>
            <strong>Movement systems</strong>
          </div>
        </div>

        <div className="anatomy-model-coordinates">
          <span>ANATOMICAL REFERENCE</span>
          <strong>F / 001</strong>
          <span>360° EXPLORATION</span>
        </div>

        <div className="anatomy-stage-controls">
          <button
            type="button"
            onClick={toggleRotation}
            aria-label={isRotating ? 'Pause rotation' : 'Start rotation'}
            title={isRotating ? 'Pause rotation' : 'Start rotation'}
          >
            <Orbit size={16} />
            <span>{isRotating ? 'PAUSE' : 'ROTATE'}</span>
          </button>

          <button
            type="button"
            onClick={resetView}
            aria-label="Reset model view"
            title="Reset model view"
          >
            <RotateCcw size={16} />
          </button>
        </div>

        <div className="anatomy-model-hint">
          DRAG TO ROTATE <span>·</span> SCROLL TO ZOOM
        </div>

      </div>

      <div className="anatomy-model-toolbar">

        <div className="anatomy-mode-heading">
          <Layers3 size={16} />
          <span>EXPLORE BODY LAYERS</span>
        </div>

        <div className="anatomy-mode-buttons">
          {anatomyModes.map((mode) => (
            <button
              key={mode.id}
              type="button"
              className={activeMode === mode.id ? 'active' : ''}
              onClick={() => changeMode(mode.id)}
              aria-pressed={activeMode === mode.id}
            >
              {mode.label}
            </button>
          ))}
        </div>

      </div>

      <div className="anatomy-model-footer">
        <span>
          <PersonStanding size={15} />
          FEMALE ANATOMICAL MODEL
        </span>

        <span>EDUCATIONAL VISUALISATION</span>
      </div>

      <div className="anatomy-model-attribution" title={ATTRIBUTION}>
        3D MODEL CREDIT · OPEN ANATOMY 3D · CC BY 4.0
      </div>

    </div>
  )
}

function AnatomyShowcase() {
  return (
    <section className="anatomy-showcase" id="anatomy">

      <div className="anatomy-container">

        <div className="anatomy-section-topline">
          <span>ANATOMY / A NEW PERSPECTIVE</span>
          <span>01 — THE HUMAN BODY</span>
        </div>

        <div className="anatomy-intro">

          <span className="anatomy-eyebrow">
            DISCOVER THE HUMAN BODY
          </span>

          <h2>
            Anatomy is more than
            <span>what meets the eye.</span>
          </h2>

          <p>
            Look beyond the surface. Explore the structures,
            systems and connections that make the human body
            extraordinary.
          </p>

        </div>

        <div className="anatomy-feature">

          <div className="anatomy-feature-content">

            <span className="anatomy-feature-label">
              <Activity size={16} />
              THE ANATOMY LAB
            </span>

            <h3>
              Explore every layer.
              <span>Understand every movement.</span>
            </h3>

            <p>
              Move beyond static illustrations. Rotate the human
              body, switch anatomical layers and discover how
              different structures work together.
            </p>

            <div className="anatomy-capabilities">

              <div>
                <Scan size={19} />
                <span>Explore individual structures</span>
              </div>

              <div>
                <Layers3 size={19} />
                <span>Switch anatomical layers</span>
              </div>

              <div>
                <Move3D size={19} />
                <span>Rotate and inspect in 3D</span>
              </div>

            </div>

            <a
              href="#anatomy-lab"
              className="anatomy-explore-button"
            >
              Discover Anatomy Lab
              <ArrowUpRight size={19} />
            </a>

            <div className="anatomy-content-note">
              <span className="anatomy-note-mark">✳</span>
              <span>
                Built for curious minds and future movement specialists.
              </span>
            </div>

          </div>

          <AnatomyModelViewer />

        </div>

        <div className="anatomy-bottom-strip">

          <div>
            <span className="anatomy-strip-number">01</span>
            <span>STRUCTURE</span>
          </div>

          <span className="anatomy-strip-divider">×</span>

          <div>
            <span className="anatomy-strip-number">02</span>
            <span>FUNCTION</span>
          </div>

          <span className="anatomy-strip-divider">×</span>

          <div>
            <span className="anatomy-strip-number">03</span>
            <span>MOVEMENT</span>
          </div>

          <span className="anatomy-strip-divider">×</span>

          <div>
            <span className="anatomy-strip-number">04</span>
            <span>REHABILITATION</span>
          </div>

        </div>

      </div>

    </section>
  )
}

export default AnatomyShowcase
