import LandmarkWorkspaceStatus from '../../engine/landmarks/LandmarkWorkspaceStatus.jsx'
import { useLandmarkMetadata } from '../../engine/landmarks/LandmarkMetadataProvider.jsx'

import useLandmarkWorkspace from '../../engine/landmarks/useLandmarkWorkspace.js'

import {
  createLandmarkRegistration as createBatchLandmarkRecord,
} from '../../engine/landmarks/landmarkRegistry.js'


import {
  useState,
  useMemo,
  useRef,
  useEffect,
} from 'react'

import { Link } from 'react-router'

import AnatomyCanvas from '../../engine/AnatomyCanvas'
import AnatomySourceCredits from '../../engine/AnatomySourceCredits.jsx'
import BoneInformation from './components/BoneInformation'

import LandmarkCaptureTool from '../../engine/landmarks/LandmarkCaptureTool.jsx'

import {
  createDraftCollection,
  createLandmarkDraft,
  upsertLandmarkDraft,
  getLandmarkDraft,
  getContextLandmarkDrafts,
  updateLandmarkDraftMetadata,
  removeLandmarkDraft,
  clearContextLandmarkDrafts,
  hasUnsavedLandmarkDrafts,
  getLandmarkDraftProgress,
  prepareLandmarkDraftBatch,
} from '../../engine/landmarks/landmarkDraftManager.js'

import {
  registerLandmark,
  getAllLandmarkRegistrations,
} from '../../engine/landmarks/landmarkRegistry.js'

import {
  loadBoneContext,
} from './data/boneRegistry.js'

import './Osteology.css'
import { getMeshIdsForBone, getBoneIdFromMesh, getMeshMetadata, getMeshDisplayName, validateHierarchy, validateSourceGeometry } from './skeletalMapping'

import {
  ArrowLeft,
  ArrowRight,
  Bone,
  Search,
  X,
  ChevronDown,
  ChevronRight,
  PanelLeft,
  PanelRight,
  Maximize,
  Minimize,
  RotateCcw,
  Compass,
  Layers3,
  Crosshair,
  Eye,
  EyeOff,
  Ruler,
  Scissors,
  Activity,
  Stethoscope,
  Scan,
  BookOpen,
  GraduationCap,
  Info,
  Box,
  CircleDot,
  Network,
  Bookmark,
  Settings,
  Focus,
  Ellipsis,
} from 'lucide-react'

/* =========================================================
   NOTAGOODPHYSIO — OSTEOLOGY LAB
   Interactive skeletal anatomy workstation
   Foundation v0.3
========================================================= */

/* =========================================================
   EXPLORATION MODES
========================================================= */

const LANDMARK_DEVELOPMENT_ENABLED =
  import.meta.env.DEV

const OSTEOLOGY_LANDMARK_ASSET = Object.freeze({
  id: 'mskmap-osteology-skeleton',
  version: 'sha256:ace5c3f298b34abfdef820d3a80da4571c564f58cd8ec3ad5b7bb9a0dedf51ff',
  units: 'm',
})

// Model provenance is explicit and independent of the landmark identity.
// Keep the distributed model's original licence file and notices intact.
const OSTEOLOGY_MODEL_SOURCE = Object.freeze({
  title: 'Skeletal model',
  attribution: 'Z-Anatomy (CC BY-SA 4.0), based on BodyParts3D © DBCLS (CC BY 4.0), adapted by MSK Map.',
  sources: [
    { label: 'MSK Map model credits and modifications', url: 'https://mskmap.com/credits/' },
    { label: 'Z-Anatomy', url: 'https://github.com/LluisV/Z-Anatomy', licence: {
      label: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/',
    } },
    { label: 'BodyParts3D / DBCLS', url: 'https://dbarchive.biosciencedbc.jp/', licence: {
      label: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/',
    } },
  ],
  licence: { label: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  licenceFile: `${import.meta.env.BASE_URL}models/anatomy/osteology/LICENSE.md`,
  reuseNotice: 'Attribution and ShareAlike conditions apply to redistribution and adaptations of this model.',
  modificationNotice: 'MSK Map adapted the source geometry for web use; its credits page documents those changes. NOTAGOODPHYSIO uses its own viewer, selection controls and academic data overlays. No geometry changes are made by this interface update.',
  reviewNotice: 'Prototype geometry. Anatomical verification is ongoing. Not a clinically validated diagnostic model.',
})

const EMPTY_LANDMARK_ITEMS = Object.freeze([])

// Keep this breakpoint synchronized with Responsive Workspace V4 in Osteology.css.
const COMPACT_WORKSPACE_QUERY =
  '(max-width: 599px), (max-width: 1199px) and (max-height: 500px)'

function isCompactWorkspace() {
  return window.matchMedia(COMPACT_WORKSPACE_QUERY).matches
}

const explorationModes = [
  {
    id: 'explore',
    label: 'Explore',
    icon: Box,
    description:
      'Explore individual bones and skeletal regions.',
  },
  {
    id: 'landmarks',
    label: 'Landmarks',
    icon: Crosshair,
    description:
      'Discover anatomical landmarks and surface features.',
  },
  {
    id: 'attachments',
    label: 'Attachments',
    icon: Network,
    description:
      'Explore muscular, ligamentous and capsular attachments.',
  },
  {
    id: 'section',
    label: 'Section',
    icon: Scissors,
    description:
      'Investigate internal and sectional bone anatomy.',
  },
  {
    id: 'function',
    label: 'Function',
    icon: Activity,
    description:
      'Understand movement, articulations and biomechanics.',
  },
  {
    id: 'clinical',
    label: 'Clinical',
    icon: Stethoscope,
    description:
      'Connect skeletal anatomy with clinical practice.',
  },
  {
    id: 'imaging',
    label: 'Imaging',
    icon: Scan,
    description:
      'Correlate anatomy with radiological imaging.',
  },
  {
    id: 'quiz',
    label: 'Quiz',
    icon: GraduationCap,
    description:
      'Test anatomical identification and understanding.',
  },
]

/* =========================================================
   SKELETAL HIERARCHY
========================================================= */

function createBone(id, name, side = null) {
  return {
    id,
    name,
    side,
    type: 'bone',
    count: 1,
  }
}

function pairedBones(id, name) {
  return [
    createBone(`${id}-right`, name, 'Right'),
    createBone(`${id}-left`, name, 'Left'),
  ]
}

function createGroup(id, name, children) {
  return {
    id,
    name,
    type: 'group',
    count: children.reduce(
      (sum, child) => sum + child.count,
      0
    ),
    children,
  }
}

const carpalNames = [
  'Scaphoid',
  'Lunate',
  'Triquetrum',
  'Pisiform',
  'Trapezium',
  'Trapezoid',
  'Capitate',
  'Hamate',
]

const tarsalNames = [
  'Talus',
  'Calcaneus',
  'Navicular',
  'Cuboid',
  'Medial cuneiform',
  'Intermediate cuneiform',
  'Lateral cuneiform',
]

function createNamedBones(names, prefix, side) {
  return names.map((name) =>
    createBone(
      `${prefix}-${name.toLowerCase().replaceAll(' ', '-')}-${side.toLowerCase()}`,
      name,
      side
    )
  )
}

function createNumberedBones(prefix, name, count, side) {
  return Array.from({ length: count }, (_, index) =>
    createBone(
      `${prefix}-${index + 1}-${side.toLowerCase()}`,
      `${name} ${index + 1}`,
      side
    )
  )
}

function createPhalanges(region, side) {
  return [1, 2, 3, 4, 5].flatMap((digit) => {
    const segments =
      digit === 1
        ? ['Proximal', 'Distal']
        : ['Proximal', 'Middle', 'Distal']

    return segments.map((segment) =>
      createBone(
        `${region}-digit-${digit}-${segment.toLowerCase()}-${side.toLowerCase()}`,
        `${segment} phalanx — Digit ${digit}`,
        side
      )
    )
  })
}

function createUpperLimb(side) {
  const suffix = side.toLowerCase()

  return createGroup(
    `upper-limb-${suffix}`,
    `${side} upper limb`,
    [
      createBone(`humerus-${suffix}`, 'Humerus', side),
      createBone(`radius-${suffix}`, 'Radius', side),
      createBone(`ulna-${suffix}`, 'Ulna', side),

      createGroup(
        `carpals-${suffix}`,
        'Carpal bones',
        createNamedBones(carpalNames, 'carpal', side)
      ),

      createGroup(
        `metacarpals-${suffix}`,
        'Metacarpals',
        createNumberedBones(
          'metacarpal',
          'Metacarpal',
          5,
          side
        )
      ),

      createGroup(
        `hand-phalanges-${suffix}`,
        'Hand phalanges',
        createPhalanges('hand', side)
      ),
    ]
  )
}

function createLowerLimb(side) {
  const suffix = side.toLowerCase()

  return createGroup(
    `lower-limb-${suffix}`,
    `${side} lower limb`,
    [
      createBone(`femur-${suffix}`, 'Femur', side),
      createBone(`patella-${suffix}`, 'Patella', side),
      createBone(`tibia-${suffix}`, 'Tibia', side),
      createBone(`fibula-${suffix}`, 'Fibula', side),

      createGroup(
        `tarsals-${suffix}`,
        'Tarsal bones',
        createNamedBones(tarsalNames, 'tarsal', side)
      ),

      createGroup(
        `metatarsals-${suffix}`,
        'Metatarsals',
        createNumberedBones(
          'metatarsal',
          'Metatarsal',
          5,
          side
        )
      ),

      createGroup(
        `foot-phalanges-${suffix}`,
        'Foot phalanges',
        createPhalanges('foot', side)
      ),
    ]
  )
}

const skeletalHierarchy = [
  createGroup('axial', 'Axial skeleton', [
    createGroup('skull', 'Skull', [
      createGroup('cranial', 'Cranial bones', [
        createBone('frontal', 'Frontal bone'),
        ...pairedBones('parietal', 'Parietal bone'),
        ...pairedBones('temporal', 'Temporal bone'),
        createBone('occipital', 'Occipital bone'),
        createBone('sphenoid', 'Sphenoid'),
        createBone('ethmoid', 'Ethmoid'),
      ]),

      createGroup('facial', 'Facial bones', [
        ...pairedBones('maxilla', 'Maxilla'),
        ...pairedBones('zygomatic', 'Zygomatic bone'),
        ...pairedBones('nasal', 'Nasal bone'),
        ...pairedBones('lacrimal', 'Lacrimal bone'),
        ...pairedBones('palatine', 'Palatine bone'),
        ...pairedBones(
          'inferior-nasal-concha',
          'Inferior nasal concha'
        ),
        createBone('vomer', 'Vomer'),
        createBone('mandible', 'Mandible'),
      ]),
    ]),

    createGroup(
      'auditory-ossicles',
      'Auditory ossicles',
      [
        ...pairedBones('malleus', 'Malleus'),
        ...pairedBones('incus', 'Incus'),
        ...pairedBones('stapes', 'Stapes'),
      ]
    ),

    createBone('hyoid', 'Hyoid bone'),

    createGroup(
      'vertebral-column',
      'Vertebral column',
      [
        createGroup(
          'cervical',
          'Cervical vertebrae',
          Array.from({ length: 7 }, (_, index) =>
            createBone(
              `c${index + 1}`,
              index === 0
                ? 'C1 — Atlas'
                : index === 1
                  ? 'C2 — Axis'
                  : `C${index + 1}`
            )
          )
        ),

        createGroup(
          'thoracic-vertebrae',
          'Thoracic vertebrae',
          Array.from({ length: 12 }, (_, index) =>
            createBone(`t${index + 1}`, `T${index + 1}`)
          )
        ),

        createGroup(
          'lumbar',
          'Lumbar vertebrae',
          Array.from({ length: 5 }, (_, index) =>
            createBone(`l${index + 1}`, `L${index + 1}`)
          )
        ),

        createBone('sacrum', 'Sacrum'),
        createBone('coccyx', 'Coccyx'),
      ]
    ),

    createGroup('thoracic-cage', 'Thoracic cage', [
      createGroup(
        'ribs',
        'Ribs',
        Array.from({ length: 12 }, (_, index) =>
          pairedBones(
            `rib-${index + 1}`,
            `Rib ${index + 1}`
          )
        ).flat()
      ),

      createBone('sternum', 'Sternum'),
    ]),
  ]),

  createGroup('appendicular', 'Appendicular skeleton', [
    createGroup('pectoral-girdles', 'Pectoral girdles', [
      ...pairedBones('clavicle', 'Clavicle'),
      ...pairedBones('scapula', 'Scapula'),
    ]),

    createGroup('upper-limbs', 'Upper limbs', [
      createUpperLimb('Right'),
      createUpperLimb('Left'),
    ]),

    createGroup('pelvic-girdle', 'Pelvic girdle', [
      ...pairedBones('hip-bone', 'Hip bone'),
    ]),

    createGroup('lower-limbs', 'Lower limbs', [
      createLowerLimb('Right'),
      createLowerLimb('Left'),
    ]),
  ]),
]

/* =========================================================
   HIERARCHY UTILITIES
========================================================= */

function flattenBones(nodes, ancestors = []) {
  return nodes.flatMap((node) => {
    if (node.children) {
      return flattenBones(
        node.children,
        [...ancestors, node.name]
      )
    }

    return [
      {
        ...node,
        ancestry: ancestors,
      },
    ]
  })
}

const allBones = flattenBones(skeletalHierarchy)
const totalBones = allBones.length

function getBoneLabel(bone) {
  return bone.side
    ? `${bone.side} ${bone.name}`
    : bone.name
}

/* =========================================================
   GEOMETRY IDENTIFIER BRIDGE

   Only explicitly inspected names are treated as
   confirmed mappings.

   Additional mappings will be validated against
   MSKMap_SkeletalCatalogue.csv.
========================================================= */

const hierarchyValidation = validateHierarchy(allBones.map(bone => bone.id))
if (!hierarchyValidation.valid) console.error('Hierarchy mismatch', hierarchyValidation)

function getBoneFromMesh(meshId) {
  return allBones.find(bone => bone.id === getBoneIdFromMesh(meshId)) || null
}

function findAncestorIds(nodes, id, parents = []) {
  for (const node of nodes) {
    if (node.id === id) return parents
    if (node.children) {
      const result = findAncestorIds(node.children, id, [...parents, node.id])
      if (result) return result
    }
  }
  return null
}

/* =========================================================
   INFORMATION CATEGORIES
========================================================= */



/* =========================================================
   WORKSPACE HEADER
========================================================= */

function WorkspaceHeader({
  leftPanelOpen,
  rightPanelOpen,
  onToggleLeft,
  onToggleRight,
  fullscreen,
  onFullscreen,
}) {
  return (
    <header className="ost-workspace-header">
      <div className="ost-header-identity">
        <Link
          to="/anatomy/explorer"
          className="ost-back-button"
          aria-label="Return to Anatomy Explorer"
          title="Return to Anatomy Explorer"
        >
          <ArrowLeft size={19} />
        </Link>

        <div className="ost-brand-icon">
          <Bone size={24} strokeWidth={1.6} />
        </div>

        <div className="ost-header-title">
          <span>NOTAGOODPHYSIO · ANATOMY LAB</span>
          <h1>Osteology</h1>
          <p>The skeletal anatomy workstation</p>
        </div>
      </div>

      <div className="ost-header-actions">
        <span className="ost-development-status">
          <CircleDot size={13} />
          3D Prototype
        </span>

        <button
          type="button"
          className={`ost-icon-button ${
            leftPanelOpen ? 'is-active' : ''
          }`}
          onClick={onToggleLeft}
          title="Toggle skeletal hierarchy"
          aria-label="Toggle skeletal hierarchy"
          aria-pressed={leftPanelOpen}
        >
          <PanelLeft size={19} />
        </button>

        <button
          type="button"
          className={`ost-icon-button ${
            rightPanelOpen ? 'is-active' : ''
          }`}
          onClick={onToggleRight}
          title="Toggle information panel"
          aria-label="Toggle information panel"
          aria-pressed={rightPanelOpen}
        >
          <PanelRight size={19} />
        </button>

        <button
          type="button"
          className="ost-icon-button"
          onClick={onFullscreen}
          title={
            fullscreen
              ? 'Exit fullscreen'
              : 'Enter fullscreen'
          }
          aria-label={
            fullscreen
              ? 'Exit fullscreen'
              : 'Enter fullscreen'
          }
        >
          {fullscreen ? (
            <Minimize size={19} />
          ) : (
            <Maximize size={19} />
          )}
        </button>
      </div>
    </header>
  )
}

/* =========================================================
   EXPLORATION MODE BAR
========================================================= */

function ModeBar({ activeMode, onModeChange }) {
  return (
    <nav
      className="ost-mode-bar"
      aria-label="Osteology exploration modes"
    >
      <label className="ost-mode-picker">
        <span>Mode</span>
        <select
          aria-label="Exploration mode"
          value={activeMode}
          onChange={event => onModeChange(event.target.value)}
        >
          {explorationModes.map(mode => (
            <option key={mode.id} value={mode.id}>
              {mode.label}
            </option>
          ))}
        </select>
      </label>
      {explorationModes.map((mode) => {
        const Icon = mode.icon

        return (
          <button
            key={mode.id}
            type="button"
            className={`ost-mode-button ${
              activeMode === mode.id
                ? 'is-active'
                : ''
            }`}
            onClick={() => onModeChange(mode.id)}
            aria-pressed={activeMode === mode.id}
            title={mode.description}
          >
            <Icon size={17} strokeWidth={1.7} />
            <span>{mode.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

/* Mobile workspace navigation. The same mode IDs and callbacks are used by
   the desktop tabs, mobile study controls and the existing information panel. */
const studyModes = explorationModes.filter(mode =>
  mode.id !== 'explore' && mode.id !== 'landmarks'
)

function MobileWorkspaceNavigation({
  activeMode,
  onSelectMode,
  onSetLayout,
  rightPanelOpen,
  sheetExpanded,
  modelOnly,
  renderQuality,
  onRenderQualityChange,
  isolatedMesh,
  hasSelection,
  opacity,
  onToggleIsolation,
  onHideSelected,
  onRevealAll,
  onToggleOpacity,
  onResetCamera,
  onResetWorkspace,
  landmarkCaptureEnabled,
}) {
  const studyRef = useRef(null)
  const moreRef = useRef(null)

  useEffect(() => {
    const media = window.matchMedia(COMPACT_WORKSPACE_QUERY)
    const closeOnWide = event => {
      if (!event.matches) {
        if (studyRef.current?.open) studyRef.current.close()
        if (moreRef.current?.open) moreRef.current.close()
      }
    }
    media.addEventListener('change', closeOnWide)
    return () => media.removeEventListener('change', closeOnWide)
  }, [])

  const inStudy = studyModes.some(mode => mode.id === activeMode)
  const open = ref => {
    if (ref.current && !ref.current.open) ref.current.showModal()
  }
  const chooseStudy = mode => {
    studyRef.current?.close()
    onSelectMode(mode)
  }
  const chooseLayout = layout => {
    moreRef.current?.close()
    onSetLayout(layout)
  }
  const act = callback => {
    moreRef.current?.close()
    callback()
  }

  return (
    <nav className="ost-mobile-nav" aria-label="Mobile anatomy workspace">
      <button type="button" aria-pressed={activeMode === 'explore'}
        onClick={() => onSelectMode('explore')}>
        <Box size={20} aria-hidden="true" /><span>Explore</span>
      </button>
      <button type="button" aria-pressed={activeMode === 'landmarks'}
        onClick={() => onSelectMode('landmarks')}>
        <Crosshair size={20} aria-hidden="true" /><span>Landmarks</span>
      </button>
      <button type="button" aria-pressed={inStudy} aria-haspopup="dialog"
        onClick={() => open(studyRef)}>
        <BookOpen size={20} aria-hidden="true" /><span>Study</span>
      </button>
      <button type="button" aria-haspopup="dialog"
        onClick={() => open(moreRef)}>
        <Ellipsis size={20} aria-hidden="true" /><span>More</span>
      </button>

      <dialog ref={studyRef} className="ost-mobile-dialog" aria-label="Study modes">
        <div className="ost-mobile-dialog-heading">
          <h2>Study</h2>
          <button type="button" className="ost-mobile-close" aria-label="Close study menu"
            onClick={() => studyRef.current?.close()}><X size={20} /></button>
        </div>
        <div className="ost-mobile-dialog-content">
          {studyModes.map(mode => {
            const Icon = mode.icon
            return (
              <button key={mode.id} type="button" className="ost-mobile-menu-row"
                aria-pressed={activeMode === mode.id} onClick={() => chooseStudy(mode.id)}>
                <span className="ost-mobile-menu-icon"><Icon size={21} aria-hidden="true" /></span>
                <span><strong>{mode.label}</strong><small>{mode.description}</small></span>
                <ChevronRight size={17} aria-hidden="true" />
              </button>
            )
          })}
        </div>
      </dialog>

      <dialog ref={moreRef} className="ost-mobile-dialog" aria-label="Workspace options">
        <div className="ost-mobile-dialog-heading">
          <h2>Workspace options</h2>
          <button type="button" className="ost-mobile-close" aria-label="Close workspace options"
            onClick={() => moreRef.current?.close()}><X size={20} /></button>
        </div>
        <div className="ost-mobile-dialog-content">
          <h3>Workspace layout</h3>
          <div className="ost-mobile-option-grid">
            <button type="button" aria-pressed={!rightPanelOpen && !modelOnly}
              disabled={landmarkCaptureEnabled} onClick={() => chooseLayout('explore')}>Exploration</button>
            <button type="button" aria-pressed={rightPanelOpen && !sheetExpanded}
              onClick={() => chooseLayout('split')}>Interactive study</button>
            <button type="button" aria-pressed={rightPanelOpen && sheetExpanded}
              disabled={landmarkCaptureEnabled} onClick={() => chooseLayout('read')}>Full reading</button>
            <button type="button" aria-pressed={modelOnly}
              disabled={landmarkCaptureEnabled} onClick={() => chooseLayout('model')}>Full model</button>
          </div>
          <h3>Model controls</h3>
          <div className="ost-mobile-option-grid">
            <button type="button" disabled={!hasSelection && !isolatedMesh}
              onClick={() => act(onToggleIsolation)}><Focus size={17} />{isolatedMesh ? 'Exit isolation' : 'Isolate'}</button>
            <button type="button" disabled={!hasSelection}
              onClick={() => act(onHideSelected)}><EyeOff size={17} />Hide selected</button>
            <button type="button" onClick={() => act(onRevealAll)}><Eye size={17} />Reveal all</button>
            <button type="button" disabled={landmarkCaptureEnabled} aria-pressed={opacity < 1}
              onClick={() => act(onToggleOpacity)}><Layers3 size={17} />Transparency</button>
            <button type="button" onClick={() => act(onResetCamera)}><Compass size={17} />Reset camera</button>
            <button type="button" onClick={() => act(onResetWorkspace)}><RotateCcw size={17} />Reset workspace</button>
          </div>
          <label className="ost-mobile-quality">
            <span>Graphics quality</span>
            <select value={renderQuality}
              onChange={event => onRenderQualityChange(event.target.value)}>
              <option value="low">Low — fewer rendered pixels</option>
              <option value="balanced">Balanced (default)</option>
              <option value="high">High — sharper on dense displays</option>
            </select>
          </label>
          <details className="ost-mobile-gesture-help">
            <summary>Gesture guide</summary>
            <p>Drag to rotate, pinch to zoom, use two fingers to pan, and tap a bone to select it.</p>
          </details>
          <div className="ost-mobile-sources">
            <AnatomySourceCredits model={OSTEOLOGY_MODEL_SOURCE} />
          </div>
        </div>
      </dialog>
    </nav>
  )
}

/* =========================================================
   RECURSIVE ANATOMICAL TREE
========================================================= */

function TreeNode({
  node,
  depth,
  expanded,
  selectedId,
  onToggle,
  onSelect,
}) {
  const isGroup = Boolean(node.children)
  const isExpanded = expanded.has(node.id)
  const isSelected = selectedId === node.id

  return (
    <div className="ost-tree-node">
      <button
        type="button"
        className={`ost-tree-row ${
          isSelected ? 'is-selected' : ''
        } ${isGroup ? 'is-group' : 'is-bone'}`}
        style={{
          paddingInlineStart: `${12 + depth * 14}px`,
        }}
        onClick={() =>
          isGroup
            ? onToggle(node.id)
            : onSelect(node.id)
        }
        aria-expanded={
          isGroup ? isExpanded : undefined
        }
        aria-pressed={
          !isGroup ? isSelected : undefined
        }
      >
        {isGroup ? (
          isExpanded ? (
            <ChevronDown size={15} />
          ) : (
            <ChevronRight size={15} />
          )
        ) : (
          <Bone size={15} strokeWidth={1.6} />
        )}

        <span className="ost-tree-label">
          {node.name}

          {!isGroup && node.side && (
            <small>{node.side}</small>
          )}
        </span>

        {isGroup && (
          <span className="ost-tree-count">
            {node.count}
          </span>
        )}
      </button>

      {isGroup && isExpanded && (
        <div className="ost-tree-children">
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              depth={depth + 1}
              expanded={expanded}
              selectedId={selectedId}
              onToggle={onToggle}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  )
}

/* =========================================================
   SKELETAL HIERARCHY PANEL
========================================================= */

function SkeletalPanel({
  selectedBone,
  onSelect,
  onReset,
  onClose,
}) {
  const [search, setSearch] = useState('')

  const [expanded, setExpanded] = useState(
    () => new Set(['axial', 'appendicular'])
  )

  useEffect(() => {
    if (!selectedBone) return
    const parents = findAncestorIds(skeletalHierarchy, selectedBone.id) || []
    setExpanded(previous => new Set([...previous, ...parents]))
  }, [selectedBone])

  const filteredBones = useMemo(() => {
    const query = search.trim().toLowerCase()

    if (!query) return []

    const words = query.split(/\s+/)

    return allBones.filter((bone) => {
      const searchableText = [
        getBoneLabel(bone),
        bone.name,
        bone.side,
        bone.id,
        ...bone.ancestry,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      return words.every((word) =>
        searchableText.includes(word)
      )
    })
  }, [search])

  function toggleGroup(id) {
    setExpanded((previous) => {
      const next = new Set(previous)

      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }

      return next
    })
  }

  return (
    <aside
      className="ost-skeletal-panel"
      aria-label="Skeletal structure browser"
    >
      <div className="ost-panel-heading">
        <div>
          <span className="ost-panel-eyebrow">
            STRUCTURE BROWSER
          </span>
          <h2>Skeletal atlas</h2>
        </div>

        <button
          type="button"
          className="ost-icon-button"
          onClick={onClose}
          aria-label="Close skeletal panel"
        >
          <X size={17} />
        </button>
      </div>

      <div className="ost-search-wrapper">
        <Search size={17} />

        <input
          type="search"
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
          placeholder="Search bones..."
          aria-label="Search skeletal structures"
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch('')}
            aria-label="Clear search"
          >
            <X size={15} />
          </button>
        )}
      </div>

      <div className="ost-skeleton-summary">
        <div>
          <strong>{totalBones}</strong>
          <span>Standard adult bones</span>
        </div>

        <Bone size={27} strokeWidth={1.2} />
      </div>

      <button
        type="button"
        className={`ost-full-skeleton-button ${
          !selectedBone ? 'is-selected' : ''
        }`}
        onClick={onReset}
      >
        <Box size={17} />
        <span>Complete skeleton</span>
        <ArrowRight size={14} />
      </button>

      <div className="ost-tree-heading">
        <span>
          {search.trim()
            ? 'SEARCH RESULTS'
            : 'ANATOMICAL HIERARCHY'}
        </span>

        <span>
          {search.trim()
            ? filteredBones.length
            : totalBones}
        </span>
      </div>

      <div className="ost-tree-scroll">
        {search.trim() ? (
          filteredBones.length > 0 ? (
            filteredBones.map((bone) => (
              <button
                key={bone.id}
                type="button"
                className={`ost-search-result ${
                  selectedBone?.id === bone.id
                    ? 'is-selected'
                    : ''
                }`}
                onClick={() => onSelect(bone.id)}
              >
                <Bone size={16} />

                <div>
                  <strong>
                    {getBoneLabel(bone)}
                  </strong>

                  <small>
                    {bone.ancestry
                      .slice(-2)
                      .join(' / ')}
                  </small>
                </div>
              </button>
            ))
          ) : (
            <div className="ost-empty-search">
              <Search size={24} />
              <strong>No structures found</strong>
              <p>Try another anatomical term.</p>
            </div>
          )
        ) : (
          skeletalHierarchy.map((node) => (
            <TreeNode
              key={node.id}
              node={node}
              depth={0}
              expanded={expanded}
              selectedId={selectedBone?.id}
              onToggle={toggleGroup}
              onSelect={onSelect}
            />
          ))
        )}
      </div>

      <div className="ost-panel-footer">
        <Info size={15} />
        <span>
          Standard adult skeletal classification
        </span>
      </div>
    </aside>
  )
}

/* =========================================================
   VIEWPORT TOOL BUTTON
========================================================= */

function ViewportTool({
  icon: Icon,
  label,
  onClick,
  active = false,
  disabled = false,
}) {
  return (
    <button
      type="button"
      className={`ost-view-tool ${
        active ? 'is-active' : ''
      }`}
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      aria-pressed={active}
      style={
        active
          ? {
              background: '#70518D',
              color: '#FFFFFF',
              borderColor: '#B58BE3',
            }
          : undefined
      }
    >
      <Icon size={19} strokeWidth={1.6} />
    </button>
  )
}

/* =========================================================
   INTERACTIVE 3D VIEWPORT
========================================================= */

function AnatomyViewport({
  selectedBone,
  selectedMesh,
  activeMode,
  onStructureSelect,
  isolatedMesh,
  onToggleIsolation,
  hiddenStructures,
  onHideSelected,
  onRevealAll,
  opacity,
  onOpacityChange,
  resetKey,
  onResetCamera,
  focusKey,
  focusStructures,
  onGeometryReady,
  onReset,
  onOpenDetails,
  onExitModelOnly,
  renderQuality,
  rightPanelOpen,

  landmarkRegistrations,
  landmarkCaptureEnabled,
  landmarkDraftGeometry,
  landmarkDrafts,
  activeDraftLandmarkId,
  selectedLandmarkKey,
  onLandmarkCapture,
  onLandmarkSelect,
}) {
  const mode = explorationModes.find(
    (item) => item.id === activeMode
  )

  const structureName = selectedBone
    ? getBoneLabel(selectedBone)
    : selectedMesh?.name || 'Human skeleton'

  return (
    <section
      className="ost-viewport"
      aria-label="Anatomical model viewport"
    >
      <div className="ost-viewport-top">
        <div className="ost-viewport-identity">
          <span>
            OSTEOLOGY / {mode.label.toUpperCase()}
          </span>

          <h2>{structureName}</h2>
          <span className="ost-mobile-geometry-status">3D geometry · Review pending</span>

          <p>
            {selectedBone
              ? selectedBone.ancestry.join(' / ')
              : selectedMesh
                ? 'Source mesh selection'
                : 'Interactive skeletal anatomy'}
          </p>
        </div>

        <div className="ost-gesture-guide">
          <span className="ost-mouse-guide">
            Drag to rotate · Scroll to zoom · Right-drag to pan
          </span>
          <span className="ost-touch-guide">
            Rotate · Pinch to zoom · Two-finger pan
          </span>
          <span className={landmarkCaptureEnabled ? 'ost-capture-hint' : 'ost-select-hint'}>
            {landmarkCaptureEnabled
              ? 'Tap or click to position draft'
              : 'Tap or click to select'}
          </span>
        </div>
      </div>

      <div className="ost-viewport-stage">
        <AnatomyCanvas
          minHeight={0}
          renderQuality={renderQuality}
          selectedStructures={selectedMesh?.meshIds || []}
          onStructureSelect={onStructureSelect}
          isolatedStructures={isolatedMesh}
          focusKey={focusKey}
          focusStructures={focusStructures}
          onGeometryReady={onGeometryReady}
          hiddenStructures={hiddenStructures}
          opacity={opacity}
          resetKey={resetKey}

          landmarkRegistrations={
            landmarkRegistrations
          }

          landmarkAssetId={
            OSTEOLOGY_LANDMARK_ASSET.id
          }

          landmarkAssetVersion={
            OSTEOLOGY_LANDMARK_ASSET.version
          }

          landmarkUnits={
            OSTEOLOGY_LANDMARK_ASSET.units
          }

          landmarksEnabled={
            activeMode === 'landmarks'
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

          showLandmarkLabels={true}

          showLandmarkReviewStatus={true}

          verifiedLandmarksOnly={
            !LANDMARK_DEVELOPMENT_ENABLED
          }

          onLandmarkCapture={
            onLandmarkCapture
          }

          onLandmarkSelect={
            onLandmarkSelect
          }
        />
      </div>

      <div className="ost-viewport-tools" role="group" aria-label="3D model controls">
        <ViewportTool
          icon={Compass}
          label="Reset camera"
          onClick={onResetCamera}
        />

        <ViewportTool
          icon={Focus}
          label={
            isolatedMesh
              ? 'Exit isolation'
              : 'Isolate selected structure'
          }
          active={Boolean(isolatedMesh)}
          disabled={!selectedMesh && !isolatedMesh}
          onClick={onToggleIsolation}
        />

        <ViewportTool
          icon={EyeOff}
          label="Hide selected structure"
          disabled={!selectedMesh}
          onClick={onHideSelected}
        />

        <ViewportTool
          icon={Eye}
          label="Reveal all structures"
          onClick={onRevealAll}
        />

        <ViewportTool
          icon={Layers3}
          label="Toggle transparency"
          active={opacity < 1}
          onClick={() =>
            onOpacityChange(
              opacity === 1 ? 0.35 : 1
            )
          }
        />

        <ViewportTool
          icon={Ruler}
          label="Measurement — in development"
          disabled
        />

        <ViewportTool
          icon={Scissors}
          label="Sectioning — in development"
          disabled
        />
      </div>

      {selectedBone && !selectedMesh && (
        <div role="status" className="ost-geometry-warning">
          Geometry mapping for this bone is awaiting verification.
        </div>
      )}

      <div className="ost-viewport-bottom">
        <div>
          <span className="ost-viewport-bottom-label">
            ACTIVE MODE
          </span>
          <strong>{mode.label}</strong>
        </div>

        <div>
          <span className="ost-viewport-bottom-label">
            SELECTION
          </span>

          <strong>
            {isolatedMesh
              ? 'Isolated structure'
              : selectedMesh
                ? 'Selected structure'
                : selectedBone
                  ? 'Atlas entry'
                  : 'Full skeleton'}
          </strong>
        </div>

        <button
          type="button"
          className="ost-reset-button"
          onClick={onReset}
          aria-label="Reset workspace"
          title="Reset workspace"
        >
          <RotateCcw size={15} />
          <span className="ost-reset-label">Reset workspace</span>
        </button>
      </div>

      <div className="ost-mobile-summary">
        <div className="ost-mobile-summary-text">
          <strong>{structureName}</strong>
          <span>{selectedBone ? 'Individual bone' : selectedMesh ? 'Source geometry' : 'Tap a bone to study it'}{selectedBone?.side ? ' · ' + selectedBone.side : ''}</span>
        </div>
        <button type="button" onClick={onOpenDetails} aria-expanded={rightPanelOpen}>
          <BookOpen size={16} aria-hidden="true" /> Details
        </button>
      </div>
      <button type="button" className="ost-mobile-exit-model"
        onClick={onExitModelOnly} aria-label="Exit full model view">
        <Minimize size={18} aria-hidden="true" /> Return
      </button>

      <div className="ost-model-credit">
        <span>3D geometry · Review pending</span>
        <AnatomySourceCredits model={OSTEOLOGY_MODEL_SOURCE} />
      </div>
    </section>
  )
}

/* =========================================================
   ANATOMICAL INFORMATION PANEL
========================================================= */

function InformationPanel({
  persistentLandmarkWorkspace,
  metadataBuffers,
  setMetadataBuffers,
  metadataSaving,
  setMetadataSaving,
  metadataError,
  setMetadataError,
  selectedBone,
  selectedMesh,
  activeMode,
  onClose,
  sheetExpanded = false,
  onToggleSheetSize,
  onStudyModeChange,

  landmarkContext,
  landmarkContextStatus,
  landmarkCaptureOpen,
  landmarkCaptureEnabled,
  capturedLandmarkGeometry,
  landmarkRegistrations,
  activeDraftLandmarkId,
  onDraftLandmarkChange,
  activeLandmarkDraft,
  landmarkDraftProgress,
  currentLandmarkDrafts,
  onRegisterLandmarkBatch,
  onDraftMetadataChange,

  onOpenLandmarkCapture,
  onCloseLandmarkCapture,
  onLandmarkCaptureModeChange,
  onClearLandmarkCapture,
  onSaveLandmarkRegistration,
}) {
  const mode = explorationModes.find(
    (item) => item.id === activeMode
  )

  const hasSelection = Boolean(
    selectedBone || selectedMesh
  )

  const structureName = selectedBone
    ? getBoneLabel(selectedBone)
    : selectedMesh?.name || 'Skeletal system'

  const informationScrollRef = useRef(null)
  useEffect(() => {
    if (isCompactWorkspace() && informationScrollRef.current) {
      informationScrollRef.current.scrollTop = 0
    }
  }, [activeMode, selectedBone?.id, selectedMesh?.id])

  return (
    <aside
      className={[
        'ost-information-panel',
        sheetExpanded && !landmarkCaptureEnabled ? 'is-sheet-expanded' : '',
        landmarkCaptureEnabled ? 'is-capturing' : '',
      ].filter(Boolean).join(' ')}
      aria-label="Anatomical information"
    >
      <div className="ost-panel-heading">
        <div className="ost-information-title">
          <span className="ost-panel-eyebrow">
            ANATOMICAL INTELLIGENCE
          </span>
          <h2>Structure details</h2>
        </div>
        <div className="ost-mobile-study-switch">
          <select aria-label="Switch anatomical study mode" value={activeMode}
            onChange={event => onStudyModeChange(event.target.value)}>
            {explorationModes.map(item => (
              <option key={item.id} value={item.id}>{item.label}</option>
            ))}
          </select>
        </div>

        <div className="ost-information-heading-actions">
          <button
            type="button"
            className="ost-icon-button ost-sheet-size-button"
            aria-label={sheetExpanded && !landmarkCaptureEnabled
              ? 'Reduce structure details' : 'Expand structure details'}
            title={sheetExpanded && !landmarkCaptureEnabled ? 'Reduce details' : 'Expand details'}
            aria-pressed={sheetExpanded && !landmarkCaptureEnabled}
            disabled={landmarkCaptureEnabled}
            onClick={onToggleSheetSize}
          >
            {sheetExpanded && !landmarkCaptureEnabled
              ? <Minimize size={17} /> : <Maximize size={17} />}
          </button>
          <button
            type="button"
            className="ost-icon-button"
            onClick={onClose}
            aria-label="Close information panel"
          >
            <X size={17} />
          </button>
        </div>
      </div>

      <div className="ost-information-scroll" ref={informationScrollRef}>
        {LANDMARK_DEVELOPMENT_ENABLED && (
          <div className={`ost-detail-workspace-status${activeMode === 'landmarks' ? ' is-landmarks' : ''}`} style={{
            marginBottom: '14px',
            minWidth: 0,
          }}>
            <LandmarkWorkspaceStatus
              workspace={persistentLandmarkWorkspace}
              metadataSaving={metadataSaving}
              bufferedMetadataCount={
                Object.keys(metadataBuffers || {}).length
              }
            />
          </div>
        )}

        <div className="ost-structure-card ost-detail-selection-card">
          <div className="ost-structure-icon">
            <Bone size={30} strokeWidth={1.3} />
          </div>

          <span className="ost-panel-eyebrow">
            {hasSelection
              ? 'SELECTED STRUCTURE'
              : 'CURRENT SYSTEM'}
          </span>

          <h3>{structureName}</h3>

          <p>
            {selectedBone
              ? selectedBone.ancestry.join(' / ')
              : selectedMesh
                ? (selectedMesh.category || 'Unclassified source geometry')
                : 'Axial and appendicular skeleton'}
          </p>

          <div className="ost-structure-tags">
            <span>
              {selectedBone
                ? 'Individual bone'
                : selectedMesh
                  ? (selectedMesh.category || 'Source mesh')
                  : '206 bones'}
            </span>

            {selectedBone?.side && (
              <span>{selectedBone.side}</span>
            )}

            <span>Osteology</span>
          </div>

          {selectedMesh && (
            <p
              style={{
                marginTop: '12px',
                fontSize: '11px',
                overflowWrap: 'anywhere',
              }}
            >
              Geometry IDs: {selectedMesh.meshIds.join(', ')}
            </p>
          )}
        </div>

        <div className="ost-active-mode-card ost-detail-mode-card">
          <span>ACTIVE EXPLORATION MODE</span>
          <strong>{mode.label}</strong>
          <p>{mode.description}</p>
        </div>

        {LANDMARK_DEVELOPMENT_ENABLED &&
          activeMode === 'landmarks' &&
          selectedBone && (
            <div
              style={{
                display: 'grid',
                gap: '12px',
                marginTop: '16px',
                marginBottom: '16px',
                minWidth: 0,
              }}
            >
              {!landmarkCaptureOpen && (
                <button
                  type="button"
                  onClick={onOpenLandmarkCapture}
                  disabled={
                    landmarkContextStatus !== 'ready' ||
                    !landmarkContext?.record?.landmarks?.length
                  }
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    minHeight: '44px',
                    padding: '10px 14px',
                    border: '1px solid #70518D',
                    borderRadius: '9px',
                    background: '#70518D',
                    color: '#FFFFFF',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor:
                      landmarkContextStatus === 'ready' &&
                      landmarkContext?.record?.landmarks?.length
                        ? 'pointer'
                        : 'not-allowed',
                    opacity:
                      landmarkContextStatus === 'ready' &&
                      landmarkContext?.record?.landmarks?.length
                        ? 1
                        : 0.5,
                  }}
                >
                  <Crosshair size={17} />
                  Open landmark registration
                </button>
              )}

              {landmarkContextStatus === 'loading' && (
                <p
                  role="status"
                  style={{
                    fontSize: '12px',
                    color: '#70518D',
                  }}
                >
                  Loading academic landmarks...
                </p>
              )}

              {landmarkContextStatus === 'unavailable' && (
                <p
                  style={{
                    fontSize: '12px',
                    color: '#82788B',
                  }}
                >
                  Academic landmark records are not
                  available for this structure yet.
                </p>
              )}

              {landmarkContextStatus === 'error' && (
                <p role="alert">
                  Unable to load academic landmarks.
                </p>
              )}

              <LandmarkCaptureTool
                metadataBuffers={metadataBuffers}
                setMetadataBuffers={setMetadataBuffers}
                metadataSaving={metadataSaving}
                setMetadataSaving={setMetadataSaving}
                metadataError={metadataError}
                setMetadataError={setMetadataError}
                key={selectedBone.id}

                open={landmarkCaptureOpen}

                system="osteology"

                structureId={selectedBone.id}

                structureName={
                  getBoneLabel(selectedBone)
                }

                academicId={
                  landmarkContext?.academicEntry?.id ||
                  null
                }

                side={
                  selectedBone.side?.toLowerCase() ||
                  null
                }

                landmarks={
                  landmarkContext?.record?.landmarks ||
                  EMPTY_LANDMARK_ITEMS
                }

                allowedMeshIds={
                  selectedMesh?.meshIds ||
                  EMPTY_LANDMARK_ITEMS
                }

                assetId={
                  OSTEOLOGY_LANDMARK_ASSET.id
                }

                assetVersion={
                  OSTEOLOGY_LANDMARK_ASSET.version
                }

                units={
                  OSTEOLOGY_LANDMARK_ASSET.units
                }

                captureEnabled={
                  landmarkCaptureEnabled
                }

                capturedGeometry={
                  capturedLandmarkGeometry
                }

                selectedLandmarkId={
                  activeDraftLandmarkId
                }

                onSelectedLandmarkChange={
                  onDraftLandmarkChange
                }

                activeDraft={
                  activeLandmarkDraft
                }

                landmarkProgress={
                  landmarkDraftProgress
                }

                batchDrafts={
                  currentLandmarkDrafts
                }

                onRegisterBatch={
                  onRegisterLandmarkBatch
                }

                onDraftMetadataChange={
                  onDraftMetadataChange
                }

                existingRegistrations={
                  landmarkRegistrations
                }

                onCaptureModeChange={
                  onLandmarkCaptureModeChange
                }

                onClearCapture={
                  onClearLandmarkCapture
                }

                onSaveRegistration={
                  onSaveLandmarkRegistration
                }

                onClose={
                  onCloseLandmarkCapture
                }
              />
            </div>
          )}

        {hasSelection ? (
          <>
            <div className="ost-information-heading">
              <BookOpen size={16} />
              <span>ANATOMICAL KNOWLEDGE</span>
            </div>

            {selectedBone ? (
              <BoneInformation
                boneId={selectedBone.id}
                activeMode={activeMode}
              />
            ) : (
              <div className="ost-information-content">
                <p>
                  This supplementary structure is not part of the
                  standard 206-bone academic registry. Its detailed
                  academic information is not yet available.
                </p>
              </div>
            )}
          </>
        ) : (
          <div className="ost-system-overview">
            <h4>Understanding the skeleton</h4>

            <p>
              The standard adult human skeleton
              consists of 206 bones, organised
              into axial and appendicular
              divisions.
            </p>

            <div className="ost-system-stat">
              <span>Axial skeleton</span>
              <strong>80</strong>
            </div>

            <div className="ost-system-stat">
              <span>Appendicular skeleton</span>
              <strong>126</strong>
            </div>

            <div className="ost-selection-guide">
              <Crosshair size={20} />

              <p>
                Select a structure directly on the
                3D model or through the skeletal
                hierarchy.
              </p>
            </div>
          </div>
        )}

        <p className="ost-mobile-academic-notice">
          <Info size={14} aria-hidden="true" />
          Referenced anatomical content in development
        </p>
      </div>

      <div className="ost-panel-footer ost-information-review-footer">
        <Info size={15} />
        <span>
          Referenced anatomical content in development
        </span>
      </div>
    </aside>
  )
}

/* =========================================================
   WORKSPACE STATUS BAR
========================================================= */

function WorkspaceStatusBar({
  selectedBone,
  selectedMesh,
  activeMode,
  hiddenCount,
}) {
  return (
    <footer className="ost-workspace-footer">
      <div className="ost-footer-identity">
        <span className="ost-footer-dot" />
        <strong>Osteology Lab</strong>
        <span>Foundation v0.3</span>
      </div>

      <div className="ost-footer-selection">
        <span>
          {selectedBone
            ? getBoneLabel(selectedBone)
            : selectedMesh?.name ||
              'Complete skeleton'}
        </span>

        <span className="ost-footer-divider" />

        <span>
          {
            explorationModes.find(
              (mode) => mode.id === activeMode
            )?.label
          }
        </span>

        {hiddenCount > 0 && (
          <>
            <span className="ost-footer-divider" />
            <span>{hiddenCount} hidden</span>
          </>
        )}
      </div>

      <div className="ost-footer-actions">
        <button
          type="button"
          disabled
          title="Saved views — planned"
          aria-label="Saved views — not yet available"
        >
          <Bookmark size={15} />
        </button>

        <button
          type="button"
          disabled
          title="Workspace settings — planned"
          aria-label="Workspace settings — not yet available"
        >
          <Settings size={15} />
        </button>
      </div>
    </footer>
  )
}

/* =========================================================
   MAIN OSTEOLOGY WORKSTATION
========================================================= */

function Osteology() {

  const landmarkExpectedAssets = useMemo(
    () => ({
      osteology: OSTEOLOGY_LANDMARK_ASSET,
    }),
    []
  )

  const persistentLandmarkWorkspace =
    useLandmarkWorkspace({
      enabled: LANDMARK_DEVELOPMENT_ENABLED,
      expectedAssets: landmarkExpectedAssets,
    })

  useEffect(() => {
    if (!LANDMARK_DEVELOPMENT_ENABLED) return

    console.info(
      '[NOTAGOODPHYSIO] Landmark workspace:',
      {
        status: persistentLandmarkWorkspace.status,
        initialized: persistentLandmarkWorkspace.initialized,
        writable: persistentLandmarkWorkspace.writable,
        errors: persistentLandmarkWorkspace.errors,
      }
    )
  }, [
    persistentLandmarkWorkspace.status,
    persistentLandmarkWorkspace.initialized,
    persistentLandmarkWorkspace.writable,
    persistentLandmarkWorkspace.errors,
  ])

  const workspaceRef = useRef(null)

  const [selectedId, setSelectedId] =
    useState(null)

  const [selectedMesh, setSelectedMesh] =
    useState(null)

  const [activeMode, setActiveMode] =
    useState('explore')

  const [landmarkCaptureOpen, setLandmarkCaptureOpen] =
    useState(false)

  const [landmarkCaptureEnabled, setLandmarkCaptureEnabled] =
    useState(false)


  // Independent landmark drafts.

  const landmarkDrafts =
    persistentLandmarkWorkspace.collection

  const landmarkWriteInProgress = useRef(false)

  const {
    metadataBuffers,
    setMetadataBuffers,
    metadataSaving,
    setMetadataSaving,
    metadataError,
    setMetadataError,
  } = useLandmarkMetadata()



  const [activeDraftLandmarkId, setActiveDraftLandmarkId] =
    useState('')

  const [landmarkContext, setLandmarkContext] =
    useState(null)

  const [landmarkContextStatus, setLandmarkContextStatus] =
    useState('idle')

  const landmarkRegistrations =
    LANDMARK_DEVELOPMENT_ENABLED
      ? persistentLandmarkWorkspace.registrations
      : getAllLandmarkRegistrations()

  const [selectedLandmarkKey, setSelectedLandmarkKey] =
    useState(null)

  const [isolatedMesh, setIsolatedMesh] =
    useState(null)

  const [hiddenStructures, setHiddenStructures] =
    useState([])

  const [opacity, setOpacity] = useState(1)

  const [resetKey, setResetKey] = useState(0)
  const [focusKey, setFocusKey] = useState(0)
  const [focusStructures, setFocusStructures] = useState([])

  function handleGeometryReady({ meshNames }) {
    const result = validateSourceGeometry(meshNames)
    console.info('Osteology runtime geometry validation:', result)
    if (!result.valid) setWorkspaceNotice('Runtime geometry identifiers differ from the catalogue. See browser console.')
  }

  function focusMeshes(ids) {
    setFocusStructures(ids)
    setFocusKey(previous => previous + 1)
  }

  const [leftPanelOpen, setLeftPanelOpen] =
    useState(() => window.matchMedia('(min-width: 1200px)').matches)

  const [rightPanelOpen, setRightPanelOpen] =
    useState(() => window.matchMedia('(min-width: 1200px)').matches)

  const [sheetExpanded, setSheetExpanded] = useState(false)
  const [modelOnly, setModelOnly] = useState(false)
  const [renderQuality, setRenderQuality] = useState('balanced')

  const [fullscreen, setFullscreen] =
    useState(false)

  const [workspaceNotice, setWorkspaceNotice] =
    useState('')

  const selectedBone = useMemo(
    () =>
      allBones.find(
        (bone) => bone.id === selectedId
      ) || null,
    [selectedId]
  )

  /* =====================================================
     MULTI-LANDMARK DRAFT FOUNDATION
  ===================================================== */

  const landmarkDraftContext = useMemo(
    () => ({
      system: 'osteology',
      structureId: selectedId,
      academicId:
        landmarkContext?.academicEntry?.id || null,
      assetId: OSTEOLOGY_LANDMARK_ASSET.id,
      assetVersion: OSTEOLOGY_LANDMARK_ASSET.version,
    }),
    [selectedId, landmarkContext]
  )

  const currentLandmarkDrafts = useMemo(
    () => {
      if (!selectedId) return EMPTY_LANDMARK_ITEMS

      return getContextLandmarkDrafts(
        landmarkDrafts,
        landmarkDraftContext
      )
    },
    [
      landmarkDrafts,
      landmarkDraftContext,
      selectedId,
    ]
  )

  const activeLandmarkDraft = useMemo(
    () => {
      if (!selectedId || !activeDraftLandmarkId) {
        return null
      }

      return getLandmarkDraft(
        landmarkDrafts,
        {
          ...landmarkDraftContext,
          landmarkId: activeDraftLandmarkId,
        }
      )
    },
    [
      landmarkDrafts,
      landmarkDraftContext,
      activeDraftLandmarkId,
      selectedId,
    ]
  )

  const capturedLandmarkGeometry =
    activeLandmarkDraft?.geometry || null

  const hasPendingLandmarkDrafts =
    currentLandmarkDrafts.length > 0

  const landmarkDraftProgress = useMemo(
    () => {
      if (!selectedId) return null

      return getLandmarkDraftProgress({
        landmarks:
          landmarkContext?.record?.landmarks ||
          EMPTY_LANDMARK_ITEMS,
        collection: landmarkDrafts,
        registrations: landmarkRegistrations,
        context: landmarkDraftContext,
      })
    },
    [
      selectedId,
      landmarkContext,
      landmarkDrafts,
      landmarkRegistrations,
      landmarkDraftContext,
    ]
  )

  /* Academic landmark context */

  useEffect(() => {
    let cancelled = false

    setLandmarkContext(null)
    setActiveDraftLandmarkId('')
    setLandmarkCaptureOpen(false)
    setLandmarkCaptureEnabled(false)
    setSelectedLandmarkKey(null)

    if (
      !LANDMARK_DEVELOPMENT_ENABLED ||
      !selectedId ||
      activeMode !== 'landmarks'
    ) {
      setLandmarkContextStatus('idle')
      return
    }

    setLandmarkContextStatus('loading')

    loadBoneContext(selectedId)
      .then(context => {
        if (cancelled) return

        setLandmarkContext(context)

        setLandmarkContextStatus(
          context?.record?.landmarks?.length
            ? 'ready'
            : 'unavailable'
        )
      })
      .catch(error => {
        if (cancelled) return

        console.error(
          'Landmark context loading failed:',
          error
        )

        setLandmarkContextStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [selectedId, activeMode])

  useEffect(() => {
    if (!rightPanelOpen) {
      setLandmarkCaptureOpen(false)
      setLandmarkCaptureEnabled(false)
      setSheetExpanded(false)
    }
  }, [rightPanelOpen])

  function closeLandmarkCapture() {
    setLandmarkCaptureOpen(false)
    setLandmarkCaptureEnabled(false)
  }

  async function executeLandmarkWrite(operation) {
    if (
      !persistentLandmarkWorkspace.canEdit ||
      landmarkWriteInProgress.current
    ) {
      const message =
        'Workspace is read-only, initializing, or saving.'

      setWorkspaceNotice(message)

      return {
        success: false,
        errors: [message],
      }
    }

    landmarkWriteInProgress.current = true

    try {
      const result = await operation()

      if (!result.success) {
        setWorkspaceNotice(
          result.errors?.join(' ') ||
          'Anatomical changes could not be saved.'
        )
      }

      return result
    } catch (error) {
      const message =
        error?.message || 'Workspace operation failed.'

      setWorkspaceNotice(message)

      return {
        success: false,
        errors: [message],
      }
    } finally {
      landmarkWriteInProgress.current = false
    }
  }

  async function clearLandmarkCapture() {
    setLandmarkCaptureEnabled(false)

    if (!activeLandmarkDraft) return

    const result = await executeLandmarkWrite(
      () => persistentLandmarkWorkspace.deleteDraft(
        activeLandmarkDraft.key
      )
    )

    if (result.success) {
      setWorkspaceNotice(
        'Selected landmark draft permanently discarded.'
      )
    }

    return result
  }

  async function handleDraftMetadataChange(metadata) {
    if (
      !LANDMARK_DEVELOPMENT_ENABLED ||
      !landmarkCaptureOpen ||
      activeMode !== 'landmarks' ||
      !activeLandmarkDraft ||
      !metadata ||
      typeof metadata !== 'object'
    ) {
      return
    }

    const draftKey = activeLandmarkDraft.key

    const changes = {}

    if (typeof metadata.registeredBy === 'string') {
      changes.registeredBy = metadata.registeredBy
    }

    if (typeof metadata.notes === 'string') {
      changes.notes = metadata.notes
    }

    if (Object.keys(changes).length === 0) {
      return
    }

    const update = updateLandmarkDraftMetadata(
      landmarkDrafts,
      draftKey,
      changes
    )

    if (!update.success) {
      setWorkspaceNotice(update.errors.join(' '))
      return update
    }

    const result = await executeLandmarkWrite(
      () => persistentLandmarkWorkspace.saveDraft(
        update.draft
      )
    )

    if (result.success) {
      setWorkspaceNotice(
        'Landmark metadata saved.'
      )
    }

    return result
  }

  function handleDraftLandmarkChange(landmarkId) {
    if (landmarkId === activeDraftLandmarkId) {
      return
    }

    if (
      landmarkId &&
      !landmarkContext?.record?.landmarks?.some(
        item => item.id === landmarkId
      )
    ) {
      return
    }

    setLandmarkCaptureEnabled(false)
    setActiveDraftLandmarkId(landmarkId)

    const draft = landmarkId
      ? getLandmarkDraft(
          landmarkDrafts,
          {
            ...landmarkDraftContext,
            landmarkId,
          }
        )
      : null

    setWorkspaceNotice(
      draft
        ? 'Existing landmark draft restored.'
        : ''
    )
  }

  function openLandmarkCapture() {
    if (!persistentLandmarkWorkspace.canEdit) {
      setWorkspaceNotice(
        persistentLandmarkWorkspace.message ||
        'Anatomical workspace is not writable.'
      )
      return
    }

    if (
      !LANDMARK_DEVELOPMENT_ENABLED ||
      activeMode !== 'landmarks' ||
      !selectedBone ||
      !selectedMesh?.meshIds?.length ||
      landmarkContextStatus !== 'ready' ||
      landmarkContext?.instance?.id !== selectedId
    ) {
      return
    }

    const meshIds = selectedMesh.meshIds

    setHiddenStructures(previous =>
      previous.filter(id => !meshIds.includes(id))
    )

    setIsolatedMesh(meshIds)
    setOpacity(1)

    focusMeshes(meshIds)

    setActiveDraftLandmarkId('')
    setSheetExpanded(false)
    setLandmarkCaptureEnabled(false)
    setLandmarkCaptureOpen(true)
  }

  function handleLandmarkCaptureModeChange(enabled) {
    if (
      enabled &&
      !persistentLandmarkWorkspace.canEdit
    ) {
      setWorkspaceNotice(
        'Anatomical workspace is not writable.'
      )
      return
    }

    if (!enabled) {
      setLandmarkCaptureEnabled(false)

      if (capturedLandmarkGeometry) {
        setWorkspaceNotice(
          'Capture finished. Review the draft coordinates before registration.'
        )
      } else {
        setWorkspaceNotice('')
      }

      return
    }

    if (
      !LANDMARK_DEVELOPMENT_ENABLED ||
      !landmarkCaptureOpen ||
      !rightPanelOpen ||
      activeMode !== 'landmarks' ||
      !selectedBone ||
      !selectedMesh?.meshIds?.length
    ) {
      return
    }

    const meshIds = selectedMesh.meshIds

    setHiddenStructures(previous =>
      previous.filter(id => !meshIds.includes(id))
    )

    setIsolatedMesh(meshIds)
    setOpacity(1)

    // Preserve the current draft until
    // another valid surface point is captured.

    setSheetExpanded(false)
    setLandmarkCaptureEnabled(true)

    setWorkspaceNotice(
      'Surface capture active. Click or tap the bone to position the draft.'
    )
  }

  async function handleLandmarkCapture(payload) {
    if (
      !LANDMARK_DEVELOPMENT_ENABLED ||
      !landmarkCaptureOpen ||
      !landmarkCaptureEnabled ||
      activeMode !== 'landmarks'
    ) {
      return
    }

    const geometry = payload?.geometry

    if (
      !geometry ||
      !selectedMesh?.meshIds?.includes(
        geometry.meshId
      ) ||
      geometry.assetId !==
        OSTEOLOGY_LANDMARK_ASSET.id ||
      geometry.assetVersion !==
        OSTEOLOGY_LANDMARK_ASSET.version ||
      geometry.units !==
        OSTEOLOGY_LANDMARK_ASSET.units ||
      geometry.coordinateSpace !== 'mesh-local' ||
      !Array.isArray(geometry.position) ||
      geometry.position.length !== 3 ||
      !geometry.position.every(Number.isFinite)
    ) {
      setWorkspaceNotice(
        'Capture rejected: select a valid surface on the active bone.'
      )

      return
    }

    const landmark =
      landmarkContext?.record?.landmarks?.find(
        item => item.id === activeDraftLandmarkId
      )

    if (
      !landmark ||
      landmarkContext?.instance?.id !== selectedId
    ) {
      setWorkspaceNotice(
        'Select a valid anatomical landmark before capturing coordinates.'
      )
      return
    }

    const alreadyRegistered =
      landmarkRegistrations.some(record =>
        record.system === 'osteology' &&
        record.structureId === selectedId &&
        record.landmarkId === landmark.id &&
        record.geometry?.assetId ===
          OSTEOLOGY_LANDMARK_ASSET.id &&
        record.geometry?.assetVersion ===
          OSTEOLOGY_LANDMARK_ASSET.version
      )

    if (alreadyRegistered) {
      setWorkspaceNotice(
        'This landmark already has a registration.'
      )
      return
    }

    const result = createLandmarkDraft({
      ...landmarkDraftContext,
      landmarkId: landmark.id,
      name: landmark.name,
      region: landmark.region || null,
      side: landmarkContext?.instance?.side || null,
      units: OSTEOLOGY_LANDMARK_ASSET.units,
      geometry,
      registeredBy:
        activeLandmarkDraft?.registeredBy ?? '',
      notes:
        activeLandmarkDraft?.notes ?? '',
    })

    if (!result.success) {
      setWorkspaceNotice(
        result.errors.join(' ')
      )
      return
    }

    const allowedMeshIds = selectedMesh.meshIds

    const existing = getLandmarkDraft(
      landmarkDrafts,
      result.draft.key
    )

    const update = upsertLandmarkDraft(
      landmarkDrafts,
      {
        ...result.draft,
        registeredBy:
          existing?.registeredBy ??
          result.draft.registeredBy,
        notes:
          existing?.notes ??
          result.draft.notes,
      },
      { allowedMeshIds }
    )

    if (!update.success) {
      setWorkspaceNotice(update.errors.join(' '))
      return update
    }

    const saved = await executeLandmarkWrite(
      () => persistentLandmarkWorkspace.saveDraft(
        update.draft
      )
    )

    if (saved.success) {
      setWorkspaceNotice(
        'Draft surface captured and saved to database.'
      )
    }

    return saved
  }

  async function handleSaveLandmarkRegistration(record) {
    if (
      !LANDMARK_DEVELOPMENT_ENABLED ||
      !landmarkCaptureOpen ||
      activeMode !== 'landmarks' ||
      landmarkCaptureEnabled ||
      record?.structureId !== selectedId ||
      record?.landmarkId !== activeDraftLandmarkId ||
      !activeLandmarkDraft ||
      record?.academicId !== landmarkContext?.academicEntry?.id ||
      !landmarkContext?.record?.landmarks?.some(
        item => item.id === record?.landmarkId
      ) ||
      !selectedMesh?.meshIds?.includes(
        record?.geometry?.meshId
      ) ||
      record?.geometry?.assetId !==
        OSTEOLOGY_LANDMARK_ASSET.id ||
      record?.geometry?.assetVersion !==
        OSTEOLOGY_LANDMARK_ASSET.version ||
      record?.geometry?.units !==
        OSTEOLOGY_LANDMARK_ASSET.units ||
      !capturedLandmarkGeometry ||
      JSON.stringify(record.geometry.position) !==
        JSON.stringify(capturedLandmarkGeometry.position)
    ) {
      return {
        success: false,
        errors: [
          'Registration does not match the active capture context.',
        ],
      }
    }

    const result = await executeLandmarkWrite(
      () => persistentLandmarkWorkspace.registerDraft({
        registration: record,
        draft: activeLandmarkDraft,
      })
    )

    if (result.success) {
      setLandmarkCaptureEnabled(false)

      setSelectedLandmarkKey(null)

      setWorkspaceNotice(
        'Landmark saved permanently to the local database. Anatomical review pending.'
      )
    }

    return result
  }

  async function handleRegisterLandmarkBatch() {
    const failure = (errors, rejected = []) => ({
      success: false,
      registeredCount: 0,
      errors,
      rejected,
    })

    if (
      !LANDMARK_DEVELOPMENT_ENABLED ||
      !landmarkCaptureOpen ||
      !rightPanelOpen ||
      landmarkCaptureEnabled ||
      activeMode !== 'landmarks' ||
      !selectedId ||
      !selectedBone ||
      !selectedMesh ||
      landmarkContextStatus !== 'ready' ||
      landmarkContext?.instance?.id !== selectedId
    ) {
      return failure([
        'The selected landmark workspace is not ready for batch registration.',
      ])
    }

    const academicId =
      landmarkContext?.academicEntry?.id

    const academicLandmarks =
      landmarkContext?.record?.landmarks ||
      EMPTY_LANDMARK_ITEMS

    const allowedMeshIds =
      selectedMesh?.meshIds ||
      EMPTY_LANDMARK_ITEMS

    if (
      !academicId ||
      !academicLandmarks.length ||
      !allowedMeshIds.length
    ) {
      return failure([
        'Academic or geometry context is unavailable.',
      ])
    }

    const prepared =
      prepareLandmarkDraftBatch(
        landmarkDrafts,
        landmarkDraftContext
      )

    if (!prepared.success) {
      return failure(
        prepared.errors,
        prepared.rejectedDrafts || []
      )
    }

    const records = []
    const rejected = []

    for (const draft of prepared.drafts) {
      const errors = []

      const academicLandmark =
        academicLandmarks.find(
          item => item.id === draft.landmarkId
        )

      const geometry = draft.geometry

      if (
        draft.system !== 'osteology' ||
        draft.structureId !== selectedId ||
        draft.academicId !== academicId
      ) {
        errors.push(
          'Draft does not belong to the selected bone.'
        )
      }

      if (!academicLandmark) {
        errors.push(
          'Academic landmark could not be identified.'
        )
      }

      if (
        draft.assetId !==
          OSTEOLOGY_LANDMARK_ASSET.id ||
        draft.assetVersion !==
          OSTEOLOGY_LANDMARK_ASSET.version ||
        draft.units !==
          OSTEOLOGY_LANDMARK_ASSET.units
      ) {
        errors.push(
          'Draft asset identity or units do not match.'
        )
      }

      if (
        !geometry ||
        !allowedMeshIds.includes(
          geometry.meshId
        ) ||
        geometry.assetId !==
          OSTEOLOGY_LANDMARK_ASSET.id ||
        geometry.assetVersion !==
          OSTEOLOGY_LANDMARK_ASSET.version ||
        geometry.units !==
          OSTEOLOGY_LANDMARK_ASSET.units ||
        geometry.coordinateSpace !==
          'mesh-local' ||
        !Array.isArray(geometry.position) ||
        geometry.position.length !== 3 ||
        !geometry.position.every(
          Number.isFinite
        )
      ) {
        errors.push(
          'Captured geometry is invalid for the selected bone.'
        )
      }

      if (
        typeof draft.registeredBy !== 'string' ||
        !draft.registeredBy.trim()
      ) {
        errors.push(
          'Registration author is required.'
        )
      }

      if (errors.length > 0) {
        rejected.push({
          landmarkId: draft.landmarkId,
          errors,
        })

        continue
      }

      try {
        const record =
          createBatchLandmarkRecord({
            landmarkId:
              academicLandmark.id,

            structureId: selectedId,
            academicId,
            system: 'osteology',

            name: academicLandmark.name,

            region:
              academicLandmark.region || '',

            side:
              selectedBone.side?.toLowerCase() ||
              null,

            displayType: 'point',

            geometry: {
              ...geometry,
            },

            registration: {
              status: 'pending-review',

              method:
                'interactive-surface-raycast',

              registeredBy:
                draft.registeredBy.trim(),

              registeredAt:
                new Date().toISOString(),

              reviewedBy: '',
              reviewedAt: null,

              notes:
                typeof draft.notes === 'string'
                  ? draft.notes
                  : '',
            },

            referenceIds:
              academicLandmark.referenceIds ||
              EMPTY_LANDMARK_ITEMS,

            relatedStructureIds:
              academicLandmark.relatedStructureIds ||
              EMPTY_LANDMARK_ITEMS,

            attachmentIds:
              academicLandmark.attachmentIds ||
              EMPTY_LANDMARK_ITEMS,
          })

        records.push(record)
      } catch (error) {
        rejected.push({
          landmarkId: draft.landmarkId,

          errors: [
            error?.message ||
              'Unable to prepare registration.',
          ],
        })
      }
    }

    if (
      rejected.length > 0 ||
      records.length !== prepared.drafts.length
    ) {
      return failure(
        rejected.flatMap(item =>
          item.errors.map(
            error =>
              `${item.landmarkId}: ${error}`
          )
        ),
        rejected
      )
    }

    // Prepare draft removal without mutating state.
    // If preparation fails, nothing is registered.

    const result = await executeLandmarkWrite(
      () => persistentLandmarkWorkspace.registerBatch({
        registrations: records,
        drafts: prepared.drafts,
      })
    )

    if (!result.success) {
      return result
    }

    setLandmarkCaptureEnabled(false)
    setSelectedLandmarkKey(null)

    const registeredCount =
      result.registrationCount ?? records.length

    setWorkspaceNotice(
      `${registeredCount} landmarks saved to the database. Anatomical review pending.`
    )

    return {
      ...result,
      registeredCount,
    }
  }

  function handleLandmarkSelect(landmark) {
    setSelectedLandmarkKey(
      landmark?.key || null
    )

    if (landmark) {
      setWorkspaceNotice(
        `${landmark.name} - ${
          landmark.verified
            ? 'Anatomically verified'
            : 'Anatomical review pending'
        }`
      )
    }
  }

  function handleModeChange(mode) {
    if (mode === activeMode) return


    closeLandmarkCapture()
    setSelectedLandmarkKey(null)
    setActiveMode(mode)
  }

  /* Fullscreen synchronisation */

  useEffect(() => {
    function handleFullscreenChange() {
      setFullscreen(
        document.fullscreenElement ===
          workspaceRef.current
      )
    }

    document.addEventListener(
      'fullscreenchange',
      handleFullscreenChange
    )

    return () => {
      document.removeEventListener(
        'fullscreenchange',
        handleFullscreenChange
      )
    }
  }, [])

  /* Respond only to breakpoint transitions, not every viewport resize.
     Keep information (and active capture) available when narrowing. */

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1200px)')

    function handleBreakpointChange(event) {
      if (!event.matches && rightPanelOpen && leftPanelOpen) {
        setLeftPanelOpen(false)
      }
    }

    desktop.addEventListener('change', handleBreakpointChange)
    return () => {
      desktop.removeEventListener('change', handleBreakpointChange)
    }
  }, [leftPanelOpen, rightPanelOpen])

  function openInformationPanel() {
    setModelOnly(false)
    if (!rightPanelOpen) setSheetExpanded(false)
    setRightPanelOpen(true)

    if (!window.matchMedia('(min-width: 1200px)').matches) {
      setLeftPanelOpen(false)
    }
  }

  // A selection does not resize or automatically cover the compact 3D stage.
  // The explicit Details button and header panel toggle can open the sheet.
  function revealSelectionInformation() {
    if (isCompactWorkspace()) {
      setLeftPanelOpen(false)
      return
    }
    openInformationPanel()
  }

  function handleMobileModeChange(mode) {
    if (!explorationModes.some(item => item.id === mode)) return
    setModelOnly(false)
    setLeftPanelOpen(false)
    handleModeChange(mode)
    setSheetExpanded(false)
    if (mode === 'explore') {
      closeLandmarkCapture()
      setRightPanelOpen(false)
    } else {
      setRightPanelOpen(true)
    }
  }

  function handleMobilePanelModeChange(mode) {
    if (!explorationModes.some(item => item.id === mode)) return
    handleModeChange(mode)
    if (mode === 'landmarks') setSheetExpanded(false)
  }

  function handleMobileLayout(layout) {
    if (landmarkCaptureEnabled && layout !== 'split') return
    setLeftPanelOpen(false)
    setModelOnly(layout === 'model')
    setSheetExpanded(layout === 'read')
    const showDetails = layout === 'split' || layout === 'read'
    if (!showDetails) closeLandmarkCapture()
    setRightPanelOpen(showDetails)
  }

  function changeOpacity(value) {
    if (landmarkCaptureEnabled) {
      setWorkspaceNotice('Finish surface capture before changing transparency.')
      return
    }
    setOpacity(value)
  }

  /* Hierarchy-to-geometry selection */

  function handleSelect(id) {
    const bone = allBones.find(item => item.id === id)
    if (!bone) return

    if (
      landmarkCaptureOpen &&
      activeMode === 'landmarks'
    ) {
      if (id === selectedId) {
        openInformationPanel()
        return
      }


    }

    closeLandmarkCapture()
    setSelectedLandmarkKey(null)
    const meshIds = getMeshIdsForBone(id)
    setSelectedId(id)
    setIsolatedMesh(null)
    setSelectedMesh(meshIds.length ? { id: meshIds[0], meshIds, name: getBoneLabel(bone), category: 'standard-bone' } : null)
    setHiddenStructures(previous => previous.filter(item => !meshIds.includes(item)))
    if (meshIds.length) focusMeshes(meshIds)
    revealSelectionInformation()
  }

  function handleStructureSelect(structure) {
    // Clicking the current bone or empty
    // viewport must not discard an active draft.

    if (
      landmarkCaptureOpen &&
      activeMode === 'landmarks'
    ) {
      if (
        !structure ||
        selectedMesh?.meshIds?.includes(
          structure.id
        )
      ) {
        return
      }


    }

    closeLandmarkCapture()
    setSelectedLandmarkKey(null)

    if (!structure) {
      setSelectedId(null)
      setSelectedMesh(null)
      return
    }
    const bone = getBoneFromMesh(structure.id)
    const metadata = getMeshMetadata(structure.id)
    const meshIds = bone ? getMeshIdsForBone(bone.id) : [structure.id]
    setSelectedId(bone?.id || null)
    setSelectedMesh({ ...structure, meshIds, name: bone ? getBoneLabel(bone) : getMeshDisplayName(structure.id), category: metadata?.category || 'Unclassified' })
    setHiddenStructures(previous => previous.filter(item => !meshIds.includes(item)))
    revealSelectionInformation()
  }

  function toggleIsolation() {
    closeLandmarkCapture()

    if (isolatedMesh) {
      setIsolatedMesh(null)
      resetCamera()
      return
    }
    if (!selectedMesh) return
    const ids = selectedMesh.meshIds
    setHiddenStructures(previous => previous.filter(item => !ids.includes(item)))
    setIsolatedMesh(ids)
    focusMeshes(ids)
  }

  function hideSelectedStructure() {
    if (!selectedMesh) return

    closeLandmarkCapture()
    setSelectedLandmarkKey(null)
    setHiddenStructures(previous => [...new Set([...previous, ...selectedMesh.meshIds])])
    setSelectedMesh(null)
    setSelectedId(null)
    setIsolatedMesh(null)
  }

  function revealAllStructures() {
    closeLandmarkCapture()
    setHiddenStructures([])
    setIsolatedMesh(null)
    resetCamera()
  }

  function resetCamera() {
    setResetKey((previous) => previous + 1)
  }

  function handleReset() {
    closeLandmarkCapture()
    setSelectedLandmarkKey(null)
    setActiveMode('explore')
    setModelOnly(false)
    setSheetExpanded(false)
    if (isCompactWorkspace()) {
      setLeftPanelOpen(false)
      setRightPanelOpen(false)
    }
    setSelectedId(null)
    setSelectedMesh(null)
    setIsolatedMesh(null)
    setHiddenStructures([])
    setOpacity(1)
    setResetKey((previous) => previous + 1)
  }

  /* Panel controls */

  function toggleLeftPanel() {
    const opening = !leftPanelOpen
    setLeftPanelOpen(opening)

    if (opening && !window.matchMedia('(min-width: 1200px)').matches) {
      setRightPanelOpen(false)
    }
  }

  function toggleRightPanel() {
    const opening = !rightPanelOpen
    if (opening) setSheetExpanded(false)
    setRightPanelOpen(opening)

    if (opening && !window.matchMedia('(min-width: 1200px)').matches) {
      setLeftPanelOpen(false)
    }
  }

  async function toggleFullscreen() {
    setWorkspaceNotice('')

    try {
      if (
        document.fullscreenElement ===
        workspaceRef.current
      ) {
        await document.exitFullscreen()
      } else if (
        workspaceRef.current?.requestFullscreen
      ) {
        await workspaceRef.current.requestFullscreen()
      } else {
        setWorkspaceNotice(
          'Fullscreen is not supported by this browser.'
        )
      }
    } catch {
      setWorkspaceNotice(
        'Fullscreen could not be activated.'
      )
    }
  }

  return (
    <main
      ref={workspaceRef}
      className={`ost-workspace${modelOnly ? ' is-model-only' : ''}`}
    >
      <WorkspaceHeader
        leftPanelOpen={leftPanelOpen}
        rightPanelOpen={rightPanelOpen}
        onToggleLeft={toggleLeftPanel}
        onToggleRight={toggleRightPanel}
        fullscreen={fullscreen}
        onFullscreen={toggleFullscreen}
      />

      <ModeBar
        activeMode={activeMode}
        onModeChange={handleModeChange}
      />

      {workspaceNotice && (
        <div
          className="ost-workspace-notice"
          role="status"
        >
          <Info size={16} />

          <span>{workspaceNotice}</span>

          <button
            type="button"
            onClick={() =>
              setWorkspaceNotice('')
            }
            aria-label="Dismiss notification"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <div
        className={[
          'ost-workspace-body',
          leftPanelOpen ? 'has-left-panel' : '',
          rightPanelOpen ? 'has-right-panel' : '',
          rightPanelOpen && sheetExpanded && !landmarkCaptureEnabled ? 'is-reading' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {leftPanelOpen && (
          <SkeletalPanel
            selectedBone={selectedBone}
            onSelect={handleSelect}
            onReset={handleReset}
            onClose={() =>
              setLeftPanelOpen(false)
            }
          />
        )}

        <AnatomyViewport
          selectedBone={selectedBone}
          selectedMesh={selectedMesh}
          activeMode={activeMode}
          onStructureSelect={handleStructureSelect}
          isolatedMesh={isolatedMesh}
          onToggleIsolation={toggleIsolation}
          hiddenStructures={hiddenStructures}
          onHideSelected={hideSelectedStructure}
          onRevealAll={revealAllStructures}
          opacity={opacity}
          onOpacityChange={changeOpacity}
          resetKey={resetKey}
          onResetCamera={resetCamera}
          focusKey={focusKey}
          focusStructures={focusStructures}
          onGeometryReady={handleGeometryReady}
          onReset={handleReset}
          onOpenDetails={openInformationPanel}
          onExitModelOnly={() => setModelOnly(false)}
          renderQuality={renderQuality}
          rightPanelOpen={rightPanelOpen}

          landmarkRegistrations={
            landmarkRegistrations
          }

          landmarkCaptureEnabled={
            LANDMARK_DEVELOPMENT_ENABLED &&
            landmarkCaptureEnabled &&
            landmarkCaptureOpen &&
            rightPanelOpen &&
            activeMode === 'landmarks'
          }

          landmarkDraftGeometry={
            LANDMARK_DEVELOPMENT_ENABLED &&
            landmarkCaptureOpen &&
            rightPanelOpen &&
            activeMode === 'landmarks'
              ? capturedLandmarkGeometry
              : null
          }

          landmarkDrafts={
            LANDMARK_DEVELOPMENT_ENABLED &&
            activeMode === 'landmarks'
              ? currentLandmarkDrafts
              : EMPTY_LANDMARK_ITEMS
          }

          activeDraftLandmarkId={
            landmarkCaptureOpen &&
            rightPanelOpen
              ? activeDraftLandmarkId
              : null
          }

          selectedLandmarkKey={
            selectedLandmarkKey
          }

          onLandmarkCapture={
            handleLandmarkCapture
          }

          onLandmarkSelect={
            handleLandmarkSelect
          }
        />

        {rightPanelOpen && (
          <InformationPanel
              persistentLandmarkWorkspace={persistentLandmarkWorkspace}
            metadataBuffers={metadataBuffers}
            setMetadataBuffers={setMetadataBuffers}
            metadataSaving={metadataSaving}
            setMetadataSaving={setMetadataSaving}
            metadataError={metadataError}
            setMetadataError={setMetadataError}
            selectedBone={selectedBone}
            selectedMesh={selectedMesh}
            activeMode={activeMode}
            sheetExpanded={sheetExpanded}
            onToggleSheetSize={() => setSheetExpanded(previous => !previous)}
            onStudyModeChange={handleMobilePanelModeChange}

            landmarkContext={
              landmarkContext
            }

            landmarkContextStatus={
              landmarkContextStatus
            }

            landmarkCaptureOpen={
              landmarkCaptureOpen
            }

            landmarkCaptureEnabled={
              landmarkCaptureEnabled
            }

            capturedLandmarkGeometry={
              capturedLandmarkGeometry
            }

            activeDraftLandmarkId={
              activeDraftLandmarkId
            }

            onDraftLandmarkChange={
              handleDraftLandmarkChange
            }

            activeLandmarkDraft={
              activeLandmarkDraft
            }

            landmarkDraftProgress={
              landmarkDraftProgress
            }

            currentLandmarkDrafts={
              currentLandmarkDrafts
            }

            onRegisterLandmarkBatch={
              handleRegisterLandmarkBatch
            }

            onDraftMetadataChange={
              handleDraftMetadataChange
            }

            landmarkRegistrations={
              landmarkRegistrations
            }

            onOpenLandmarkCapture={
              openLandmarkCapture
            }

            onCloseLandmarkCapture={
              closeLandmarkCapture
            }

            onLandmarkCaptureModeChange={
              handleLandmarkCaptureModeChange
            }

            onClearLandmarkCapture={
              clearLandmarkCapture
            }

            onSaveLandmarkRegistration={
              handleSaveLandmarkRegistration
            }

            onClose={() => {
              closeLandmarkCapture()
              setRightPanelOpen(false)
            }}
          />
        )}
      </div>

      <MobileWorkspaceNavigation
        activeMode={activeMode}
        onSelectMode={handleMobileModeChange}
        onSetLayout={handleMobileLayout}
        rightPanelOpen={rightPanelOpen}
        sheetExpanded={sheetExpanded}
        modelOnly={modelOnly}
        renderQuality={renderQuality}
        onRenderQualityChange={setRenderQuality}
        isolatedMesh={isolatedMesh}
        hasSelection={Boolean(selectedMesh)}
        opacity={opacity}
        onToggleIsolation={toggleIsolation}
        onHideSelected={hideSelectedStructure}
        onRevealAll={revealAllStructures}
        onToggleOpacity={() => changeOpacity(opacity === 1 ? 0.35 : 1)}
        onResetCamera={resetCamera}
        onResetWorkspace={handleReset}
        landmarkCaptureEnabled={landmarkCaptureEnabled}
      />

      <WorkspaceStatusBar
        selectedBone={selectedBone}
        selectedMesh={selectedMesh}
        activeMode={activeMode}
        hiddenCount={hiddenStructures.length}
      />
    </main>
  )
}

export default Osteology
