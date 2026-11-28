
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
  Bone,
  Activity,
  Brain,
  Move3D,
  Orbit,
  Zap,
  RotateCcw,
} from 'lucide-react'

import './ScienceBehindMovement.css'

const scienceFeatures = [
  {
    number: '01',
    title: 'Anatomy',
    subtitle: 'THE STRUCTURAL FOUNDATION',
    description:
      'Explore the bones, muscles, joints and connective tissues that make human movement possible.',
    icon: Bone,
    tag: 'STRUCTURE',
    accent: 'anatomy',
  },
  {
    number: '02',
    title: 'Biomechanics',
    subtitle: 'THE MECHANICS OF MOTION',
    description:
      'Discover how forces, leverage and joint mechanics shape every movement we perform.',
    icon: Activity,
    tag: 'MOVEMENT',
    accent: 'biomechanics',
  },
  {
    number: '03',
    title: 'Neuroscience',
    subtitle: 'THE CONTROL CENTRE',
    description:
      'Understand how the brain, spinal cord and nerves coordinate movement and function.',
    icon: Brain,
    tag: 'CONTROL',
    accent: 'neuroscience',
  },
]

function HumanMovementModel() {
  const mountRef = useRef(null)
  const controlsRef = useRef(null)

  const [modelStatus, setModelStatus] = useState('loading')
  const [isRotating, setIsRotating] = useState(true)

  useEffect(() => {
    const mount = mountRef.current

    if (!mount) return

    let renderer
    let controls
    let animationFrame
    let resizeObserver
    let modelScene
    let disposed = false

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(
      32,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    )

    camera.position.set(0, 0.15, 5.6)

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
      renderer.toneMappingExposure = 1.2
      renderer.setClearColor(0x000000, 0)

      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = THREE.PCFSoftShadowMap

      mount.appendChild(renderer.domElement)

      controls = new OrbitControls(
        camera,
        renderer.domElement
      )

      controls.enableDamping = true
      controls.dampingFactor = 0.055
      controls.enablePan = false
      controls.enableZoom = true
      controls.minDistance = 2.8
      controls.maxDistance = 8
      controls.autoRotate = true
      controls.autoRotateSpeed = 0.65
      controls.maxPolarAngle = Math.PI * 0.88
      controls.target.set(0, 0, 0)
      controls.update()

      controlsRef.current = controls

      // STUDIO LIGHTING

      const ambientLight = new THREE.HemisphereLight(
        0xf4e9ff,
        0x30213f,
        2.0
      )

      scene.add(ambientLight)

      const keyLight = new THREE.DirectionalLight(
        0xffead8,
        3.2
      )

      keyLight.position.set(3, 5, 5)
      keyLight.castShadow = true
      scene.add(keyLight)

      const fillLight = new THREE.DirectionalLight(
        0xb990e5,
        2.4
      )

      fillLight.position.set(-4, 1, 3)
      scene.add(fillLight)

      const rimLight = new THREE.DirectionalLight(
        0xd9b8f0,
        3.5
      )

      rimLight.position.set(0, 4, -4)
      scene.add(rimLight)

      const lowerLight = new THREE.PointLight(
        0x9871c4,
        35,
        8
      )

      lowerLight.position.set(0, -2, 2)
      scene.add(lowerLight)

      // LOAD REAL ANATOMICAL MODEL

      const loader = new GLTFLoader()
        .setMeshoptDecoder(MeshoptDecoder)

      loader.load(
        modelUrl('male'),

        (gltf) => {
          if (disposed) return

          modelScene = gltf.scene

          // Display the internal anatomical systems.
          // Outer skin is hidden so the internal structures
          // remain visible together.

          const visibleSystems = [
            'skeleton',
            'muscles',
            'organs',
            'vessels',
            'nerves',
          ]

          const hiddenSystems = ['skin']

          hiddenSystems.forEach((systemName) => {
            const system = modelScene.getObjectByName(systemName)

            if (system) system.visible = false
          })

          visibleSystems.forEach((systemName) => {
            const system = modelScene.getObjectByName(systemName)

            if (system) system.visible = true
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

          // CENTRE AND SCALE THE MODEL

          const bounds = new THREE.Box3().setFromObject(modelScene)
          const size = bounds.getSize(new THREE.Vector3())
          const center = bounds.getCenter(new THREE.Vector3())

          const targetHeight = 3.65
          const scale = targetHeight / size.y

          modelScene.scale.setScalar(scale)

          modelScene.position.set(
            -center.x * scale,
            -center.y * scale,
            -center.z * scale
          )

          scene.add(modelScene)

          controls.target.set(0, 0, 0)
          controls.update()

          setModelStatus('ready')
        },

        undefined,

        (error) => {
          console.error('Anatomy model failed to load:', error)

          if (!disposed) {
            setModelStatus('error')
          }
        }
      )

      // RESPONSIVE RENDERING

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

      // ANIMATION LOOP

      const animate = () => {
        if (disposed) return

        animationFrame = requestAnimationFrame(animate)

        if (controls) {
          controls.update()
        }

        renderer.render(scene, camera)
      }

      animate()

    } catch (error) {
      console.error('3D viewer initialisation failed:', error)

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
    controlsRef.current.target.set(0, 0, 0)
    controlsRef.current.update()
  }

  return (
    <div className="movement-observatory">

      <div className="observatory-topline">
        <span>THE HUMAN MOVEMENT SYSTEM</span>
        <span>LIVE STUDY / 001</span>
      </div>

      <div className="observatory-stage">

        <div className="anatomy-platform">
          <div className="platform-ring platform-ring-one" />
          <div className="platform-ring platform-ring-two" />
          <div className="platform-ring platform-ring-three" />
          <div className="platform-center" />
        </div>

        <div className="anatomy-orbit orbit-one" />
        <div className="anatomy-orbit orbit-two" />
        <div className="anatomy-orbit orbit-three" />

        <div
          className="anatomy-model"
          ref={mountRef}
          aria-label="Interactive three-dimensional human anatomical model"
        />

        {modelStatus === 'loading' && (
          <div className="model-loading">
            <div className="model-loading-spinner" />
            <span>PREPARING ANATOMICAL MODEL</span>
            <small>Loading 3D human anatomy...</small>
          </div>
        )}

        {modelStatus === 'error' && (
          <div className="model-loading model-error">
            <Bone size={30} />
            <strong>Model could not be loaded</strong>
            <small>Check your internet connection and reload the page.</small>
          </div>
        )}

        <div className="model-label label-structure">
          <span className="model-label-dot" />
          <span>
            <small>01 / STRUCTURE</small>
            <strong>Musculoskeletal system</strong>
          </span>
        </div>

        <div className="model-label label-motion">
          <span className="model-label-dot" />
          <span>
            <small>02 / FUNCTION</small>
            <strong>Internal anatomy</strong>
          </span>
        </div>

        <div className="model-label label-control">
          <span className="model-label-dot" />
          <span>
            <small>03 / CONTROL</small>
            <strong>Neural pathways</strong>
          </span>
        </div>

        <div className="observatory-coordinate">
          <span>FIG. 001</span>
          <span>HUMAN / 01</span>
          <span>INTERACTIVE 3D STUDY</span>
        </div>

        <div className="observatory-floating-icon floating-icon-one">
          <Bone size={19} />
        </div>

        <div className="observatory-floating-icon floating-icon-two">
          <Brain size={19} />
        </div>

        <div className="observatory-floating-icon floating-icon-three">
          <Zap size={19} />
        </div>

        <div className="model-controls">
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

        <div className="model-interaction-hint">
          DRAG TO ROTATE · SCROLL TO ZOOM
        </div>

      </div>

      <div className="observatory-bottomline">
        <span>
          <span className="status-indicator" />
          {modelStatus === 'ready'
            ? 'ANATOMICAL MODEL LOADED'
            : 'ANATOMICAL SYSTEMS CONNECTING'}
        </span>

        <span>STRUCTURE · FUNCTION · PERFORMANCE</span>
      </div>

      <div className="anatomy-attribution" title={ATTRIBUTION}>
        3D ANATOMICAL MODEL ATTRIBUTION
        <span> · OPEN ANATOMY 3D / CC BY 4.0</span>
      </div>

    </div>
  )
}

function ScienceBehindMovement() {
  return (
    <section className="science-section">

      <div className="science-container">

        <div className="science-topline">
          <span>THE SCIENCE OF MOVEMENT</span>
          <span>BEYOND THE SURFACE · 002</span>
        </div>

        <div className="science-main">

          <div className="science-heading">

            <span className="science-eyebrow">
              UNDERSTANDING HUMAN MOVEMENT
            </span>

            <h2>
              Movement is
              <span>never just</span>
              <span className="science-heading-highlight">
                movement.
              </span>
            </h2>

            <p>
              Every movement is an extraordinary collaboration
              between the structures that support us, the forces
              that move us, and the nervous system that controls us.
            </p>

            <a href="#knowledge" className="science-discover-link">
              Explore the science
              <ArrowUpRight size={19} />
            </a>

            <div className="science-mini-facts">
              <div>
                <Move3D size={18} />
                <span>3D PERSPECTIVE</span>
              </div>

              <div>
                <Orbit size={18} />
                <span>CONNECTED SYSTEMS</span>
              </div>
            </div>

          </div>

          <HumanMovementModel />

        </div>

        <div className="science-features">

          {scienceFeatures.map((feature) => {
            const Icon = feature.icon

            return (
              <article
                className={`science-feature-card ${feature.accent}`}
                key={feature.number}
              >

                <div className="science-card-top">
                  <span className="science-card-number">
                    {feature.number}
                  </span>

                  <span className="science-card-icon">
                    <Icon size={24} strokeWidth={1.6} />
                  </span>
                </div>

                <span className="science-card-tag">
                  {feature.tag}
                </span>

                <h3>{feature.title}</h3>

                <span className="science-card-subtitle">
                  {feature.subtitle}
                </span>

                <p>{feature.description}</p>

                <div className="science-card-bottom">
                  <span>DISCOVER THE SYSTEM</span>
                  <ArrowUpRight size={18} />
                </div>

              </article>
            )
          })}

        </div>

      </div>

    </section>
  )
}

export default ScienceBehindMovement
