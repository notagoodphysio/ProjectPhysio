
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import './AnatomyExplorer.css'

import Header from '../../../components/navigation/Header'

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Activity,
  Bone,
  Brain,
  CircleDot,
  Network,
  HeartPulse,
  Search,
  X,
  Layers3,
  Scan,
  Crosshair,
  Move3D,
  Scissors,
  Stethoscope,
  Compass,
  Globe,
  Box,
  ChevronRight,
} from 'lucide-react'

/* =========================================================
   NOTAGOODPHYSIO — 3D ANATOMY EXPLORER

   THE HUMAN ATLAS

   Six anatomical divisions.
   Five advanced exploration capabilities.
   One shared anatomy architecture.

   This page is intentionally lightweight.

   No Three.js imports.
   No WebGL rendering.
   No anatomical model downloads.
========================================================= */

/* =========================================================
   ANATOMICAL SYSTEMS
========================================================= */

const anatomySystems = [
  {
    id: 'osteology',
    number: '01',
    title: 'Osteology',
    subtitle: 'Skeletal System',
    category: 'THE FRAMEWORK OF LIFE',

    description:
      'Explore individual bones, anatomical landmarks, surfaces, processes, foramina and articulations that form the structural foundation of the human body.',

    features: [
      'Individual bones',
      'Anatomical landmarks',
      'Articulations',
      'Clinical significance',
    ],

    keywords:
      'bone bones skeleton skeletal skull spine vertebra femur tibia pelvis humerus osteology',

    icon: Bone,

    route: '/anatomy/explorer/osteology',

    status: 'In development',

    priority: true,
    workspaceAvailable: true,
  },

  {
    id: 'myology',
    number: '02',
    title: 'Myology',
    subtitle: 'Muscular System',
    category: 'THE ARCHITECTURE OF MOVEMENT',

    description:
      'Discover individual muscles, their attachments, actions, innervation and functional relationships throughout the human body.',

    features: [
      'Individual muscles',
      'Origin and insertion',
      'Muscle actions',
      'Functional anatomy',
    ],

    keywords:
      'muscle muscles muscular tendon tendons origin insertion action movement myology',

    icon: Activity,

    route: '/anatomy/explorer/myology',

    status: 'In development',

    workspaceAvailable: true,
  },

  {
    id: 'neurology',
    number: '03',
    title: 'Neurology',
    subtitle: 'Nervous System',
    category: 'THE NETWORK OF CONTROL',

    description:
      'Investigate the central and peripheral nervous systems, neural pathways, nerve plexuses and their anatomical relationships.',

    features: [
      'Brain and spinal cord',
      'Peripheral nerves',
      'Neural pathways',
      'Dermatomes and myotomes',
    ],

    keywords:
      'nerve nerves nervous brain spinal cord plexus plexuses dermatome myotome neurology neuroanatomy',

    icon: Brain,

    route: '/anatomy/explorer/neurology',

    status: 'In development',

    workspaceAvailable: true,
  },

  {
    id: 'arthrology',
    number: '04',
    title: 'Arthrology',
    subtitle: 'Joints and Ligaments',
    category: 'THE MECHANICS OF CONNECTION',

    description:
      'Understand joint architecture, articular surfaces, capsules, ligaments and the anatomical foundations of stability and mobility.',

    features: [
      'Individual joints',
      'Ligaments',
      'Joint capsules',
      'Joint biomechanics',
    ],

    keywords:
      'joint joints ligament ligaments capsule cartilage articulation stability mobility arthrology',

    icon: CircleDot,

    route: '/anatomy/explorer/arthrology',

    status: 'In development',

    workspaceAvailable: true,
  },

  {
    id: 'angiology',
    number: '05',
    title: 'Angiology',
    subtitle: 'Vascular and Lymphatic Systems',
    category: 'THE PATHWAYS OF LIFE',

    description:
      'Explore arteries, veins, vascular networks and lymphatic structures, including their courses and anatomical relationships.',

    features: [
      'Arterial anatomy',
      'Venous anatomy',
      'Vascular relationships',
      'Lymphatic structures',
    ],

    keywords:
      'artery arteries vein veins blood vessel vessels vascular cardiovascular lymph lymphatic angiology',

    icon: Network,

    route: '/anatomy/explorer/angiology',

    status: 'In development',

    workspaceAvailable: true,
  },

  {
    id: 'splanchnology',
    number: '06',
    title: 'Splanchnology',
    subtitle: 'Internal Organs',
    category: 'THE ANATOMY WITHIN',

    description:
      'Discover the internal organs and their spatial relationships across the major visceral systems of the human body.',

    features: [
      'Respiratory system',
      'Digestive system',
      'Urinary system',
      'Reproductive and endocrine systems',
    ],

    keywords:
      'organ organs viscera heart lungs liver kidney stomach digestive respiratory urinary reproductive endocrine splanchnology',

    icon: HeartPulse,

    route: '/anatomy/explorer/splanchnology',

    status: 'Planned',

    workspaceAvailable: false,
  },
]

/* =========================================================
   ADVANCED CROSS-SYSTEM CAPABILITIES

   These are shared capabilities, not separate
   anatomical divisions or independent 3D engines.
========================================================= */

const explorationCapabilities = [
  {
    id: 'relationships',
    number: '01',

    title: 'Anatomical Relationship Explorer',

    description:
      'Discover how bones, muscles, nerves, vessels and other structures connect through anatomical relationships.',

    icon: Network,
  },

  {
    id: 'functional',
    number: '02',

    title: 'Functional Anatomy Mode',

    description:
      'Understand movement through muscle actions, joint mechanics, anatomical interactions and functional biomechanics.',

    icon: Move3D,
  },

  {
    id: 'dissection',
    number: '03',

    title: 'Interactive Dissection',

    description:
      'Explore anatomical layers and sectional relationships through planned interactive dissection and adjustable viewing planes.',

    icon: Scissors,
  },

  {
    id: 'clinical',
    number: '04',

    title: 'Physiotherapy Clinical Anatomy',

    description:
      'Connect anatomical structures with palpation, clinical examination, injury mechanisms and rehabilitation principles.',

    icon: Stethoscope,
  },

  {
    id: 'landmarks',
    number: '05',

    title: 'Landmark-Level Exploration',

    description:
      'Investigate individual anatomical landmarks, attachment sites, surfaces and clinically important structural details.',

    icon: Crosshair,
  },
]

/* =========================================================
   LIGHTWEIGHT HERO ARTWORK

   Decorative anatomical exploration graphic.
   No 3D models or external image assets.
========================================================= */

function ExplorerArtwork() {
  const artworkNodes = [
    {
      id: 'bone',
      icon: Bone,
      label: 'OSTEOLOGY',
      className: 'ae-node-one',
    },

    {
      id: 'muscle',
      icon: Activity,
      label: 'MYOLOGY',
      className: 'ae-node-two',
    },

    {
      id: 'nerve',
      icon: Brain,
      label: 'NEUROLOGY',
      className: 'ae-node-three',
    },

    {
      id: 'joint',
      icon: CircleDot,
      label: 'ARTHROLOGY',
      className: 'ae-node-four',
    },

    {
      id: 'vessel',
      icon: Network,
      label: 'ANGIOLOGY',
      className: 'ae-node-five',
    },

    {
      id: 'organ',
      icon: HeartPulse,
      label: 'SPLANCHNOLOGY',
      className: 'ae-node-six',
    },
  ]

  return (
    <div
      className="ae-artwork"
      aria-hidden="true"
    >
      <div className="ae-artwork-grid" />

      <div className="ae-artwork-heading">
        <span>ANATOMICAL NETWORK</span>
        <span>FIG. 002</span>
      </div>

      <div className="ae-atlas-diagram">

        <div className="ae-atlas-ring ae-ring-one" />

        <div className="ae-atlas-ring ae-ring-two" />

        <div className="ae-atlas-ring ae-ring-three" />

        <div className="ae-atlas-axis ae-axis-horizontal" />

        <div className="ae-atlas-axis ae-axis-vertical" />

        <div className="ae-atlas-core">

          <div className="ae-core-inner">
            <Box
              size={65}
              strokeWidth={0.8}
            />

            <span>HUMAN</span>

            <strong>ATLAS</strong>
          </div>

        </div>

        {artworkNodes.map((node) => {
          const Icon = node.icon

          return (
            <div
              key={node.id}
              className={`
                ae-atlas-node
                ${node.className}
              `}
            >
              <div className="ae-node-icon">
                <Icon
                  size={24}
                  strokeWidth={1.3}
                />
              </div>

              <span>{node.label}</span>
            </div>
          )
        })}

      </div>

      <div className="ae-artwork-footer">
        <span>06 SYSTEMS / 01 HUMAN BODY</span>

        <Scan
          size={19}
          strokeWidth={1.2}
        />
      </div>
    </div>
  )
}

/* =========================================================
   EXPLORER HERO
========================================================= */

function ExplorerHero() {
  return (
    <section className="ae-hero">

      <div className="ae-container">

        <nav
          className="ae-breadcrumb"
          aria-label="Breadcrumb"
        >
          <Link to="/anatomy">
            <ArrowLeft size={15} />
            Anatomy Lab
          </Link>

          <ChevronRight size={13} />

          <span aria-current="page">
            3D Anatomy Explorer
          </span>
        </nav>

        <div className="ae-hero-layout">

          <div className="ae-hero-content">

            <div className="ae-eyebrow ae-eyebrow-light">
              <span className="ae-status-dot" />
              NOTAGOODPHYSIO / 3D ANATOMY
            </div>

            <div className="ae-hero-edition">
              THE HUMAN ATLAS
              <span />
              VOLUME 01
            </div>

            <h1>
              Discover anatomy.

              <em>
                Beyond the surface.
              </em>
            </h1>

            <p className="ae-hero-description">
              Explore the extraordinary organisation
              of the human body through six connected
              anatomical divisions. Discover structures,
              relationships and the science behind
              human movement.
            </p>

            <div className="ae-hero-actions">

              <a
                href="#anatomical-systems"
                className="ae-primary-button"
              >
                Explore anatomical systems

                <span>
                  <ArrowRight size={20} />
                </span>
              </a>

              <a
                href="#exploration-capabilities"
                className="ae-secondary-button"
              >
                Discover our approach

                <ArrowUpRight size={16} />
              </a>

            </div>

            <div className="ae-hero-meta">

              <div>
                <strong>06</strong>
                <span>Anatomical divisions</span>
              </div>

              <div>
                <strong>05</strong>
                <span>Planned exploration capabilities</span>
              </div>

              <div>
                <strong>01</strong>
                <span>Connected human body</span>
              </div>

            </div>

          </div>

          <ExplorerArtwork />

        </div>

        <div className="ae-hero-footer">

          <span>
            THE HUMAN ATLAS / NOTAGOODPHYSIO
          </span>

          <span>
            STRUCTURE · RELATIONSHIP · FUNCTION
          </span>

        </div>

      </div>

    </section>
  )
}

/* =========================================================
   REUSABLE ANATOMICAL SYSTEM CARD
========================================================= */

function AnatomySystemCard({
  system,
  onSelect,
}) {
  const Icon = system.icon

  return (
    <button
      type="button"
      className={`
        ae-system-card
        ae-system-${system.id}
        ${system.priority ? 'ae-system-priority' : ''}
      `}
      onClick={() => onSelect(system)}
      aria-label={
        system.workspaceAvailable
          ? `Open ${system.title} workstation`
          : `View ${system.title} details`
      }
    >

      <div className="ae-system-watermark">
        <Icon
          size={230}
          strokeWidth={0.35}
        />
      </div>

      <div className="ae-system-top">

        <div className="ae-system-number">
          {system.number}

          <span>/ 06</span>
        </div>

        <div className="ae-system-icon">
          <Icon
            size={32}
            strokeWidth={1.35}
          />
        </div>

      </div>

      <div className="ae-system-content">

        <span className="ae-system-category">
          {system.category}
        </span>

        <h3>{system.title}</h3>

        <div className="ae-system-subtitle">
          {system.subtitle}
        </div>

        <p>{system.description}</p>

        <div className="ae-system-features">

          {system.features.map((feature) => (
            <span key={feature}>
              {feature}
            </span>
          ))}

        </div>

      </div>

      <div className="ae-system-footer">

        <div className="ae-system-action">

          <strong>
            {system.workspaceAvailable
              ? 'Open workstation'
              : 'Explore system'}
          </strong>

          <span className="ae-system-status">
            <i />
            {system.status}
          </span>

        </div>

        <div className="ae-system-arrow">
          <ArrowUpRight size={23} />
        </div>

      </div>

    </button>
  )
}

/* =========================================================
   SELECTED SYSTEM PREVIEW

   Temporary inline information panel for anatomical
   systems whose workstations are not yet available.
========================================================= */

function SystemPreview({
  system,
  onClose,
}) {
  if (!system) {
    return null
  }

  const Icon = system.icon

  return (
    <section
      className={`
        ae-system-preview
        ae-system-${system.id}
      `}
      aria-label={`${system.title} overview`}
      aria-live="polite"
    >

      <div className="ae-preview-top">

        <div className="ae-preview-icon">
          <Icon
            size={35}
            strokeWidth={1.3}
          />
        </div>

        <button
          type="button"
          className="ae-preview-close"
          onClick={onClose}
          aria-label="Close system overview"
        >
          <X size={22} />
        </button>

      </div>

      <div className="ae-preview-content">

        <span className="ae-eyebrow">
          ANATOMICAL DIVISION {system.number}
        </span>

        <h3>{system.title}</h3>

        <p>{system.description}</p>

        <div className="ae-preview-features">

          {system.features.map((feature) => (
            <div key={feature}>

              <Layers3
                size={18}
                strokeWidth={1.5}
              />

              <span>{feature}</span>

            </div>
          ))}

        </div>

        <div className="ae-preview-notice">

          <Box
            size={24}
            strokeWidth={1.3}
          />

          <div>

            <strong>
              Future anatomical workspace
            </strong>

            <p>
              This anatomical division will be
              connected to our shared 3D anatomy
              engine during its dedicated
              development phase.
            </p>

          </div>

        </div>

      </div>

    </section>
  )
}

/* =========================================================
   ANATOMICAL SYSTEM SELECTION

   Available workstations open their dedicated routes.
   Unavailable workstations retain inline previews.
========================================================= */

function AnatomySystemsSection() {
  const navigate = useNavigate()

  const [searchQuery, setSearchQuery] = useState('')

  const [selectedSystem, setSelectedSystem] =
    useState(null)

  const filteredSystems = useMemo(() => {
    const query = searchQuery
      .trim()
      .toLowerCase()

    if (!query) {
      return anatomySystems
    }

    return anatomySystems.filter((system) => {
      const searchableContent = [
        system.title,
        system.subtitle,
        system.category,
        system.description,
        system.keywords,
        ...system.features,
      ]
        .join(' ')
        .toLowerCase()

      return searchableContent.includes(query)
    })
  }, [searchQuery])

  /* =====================================================
     SYSTEM NAVIGATION
  ===================================================== */

  function handleSystemSelect(system) {
    if (system.workspaceAvailable && system.route) {
      setSelectedSystem(null)

      navigate(system.route)

      return
    }

    setSelectedSystem(system)
  }

  function handleSearchChange(event) {
    setSearchQuery(event.target.value)
    setSelectedSystem(null)
  }

  function clearSearch() {
    setSearchQuery('')
    setSelectedSystem(null)
  }

  return (
    <section
      id="anatomical-systems"
      className="ae-systems-section"
    >

      <div className="ae-container">

        <div className="ae-section-heading">

          <div>

            <div className="ae-eyebrow">
              <span className="ae-status-dot" />
              THE ANATOMICAL COLLECTION
            </div>

            <h2>
              Six systems.

              <em>Infinite connections.</em>
            </h2>

          </div>

          <p>
            Choose an anatomical division to begin
            exploring the structures, organisation
            and relationships that make the human
            body an extraordinary connected system.
          </p>

        </div>

        <div className="ae-search-toolbar">

          <div className="ae-search-field">

            <Search
              size={21}
              strokeWidth={1.6}
            />

            <input
              type="search"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Find an anatomical system..."
              aria-label="Search anatomical systems"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
              >
                <X size={19} />
              </button>
            )}

          </div>

          <div
            className="ae-search-count"
            aria-live="polite"
          >
            <Layers3 size={17} />

            <span>
              {filteredSystems.length} of{' '}
              {anatomySystems.length} systems
            </span>
          </div>

        </div>

        {filteredSystems.length > 0 ? (

          <div className="ae-system-grid">

            {filteredSystems.map((system) => (
              <AnatomySystemCard
                key={system.id}
                system={system}
                onSelect={handleSystemSelect}
              />
            ))}

          </div>

        ) : (

          <div className="ae-empty-state">

            <Search
              size={42}
              strokeWidth={1.2}
            />

            <h3>
              No matching anatomical systems
            </h3>

            <p>
              Try searching for bones, muscles,
              nerves, joints, vessels or organs.
            </p>

            <button
              type="button"
              onClick={clearSearch}
            >
              Show all systems
            </button>

          </div>

        )}

        <SystemPreview
          system={selectedSystem}
          onClose={() => setSelectedSystem(null)}
        />

      </div>

    </section>
  )
}

/* =========================================================
   ADVANCED EXPLORATION CAPABILITIES
========================================================= */

function ExplorationCapabilities() {
  return (
    <section
      id="exploration-capabilities"
      className="ae-capabilities-section"
    >

      <div className="ae-container">

        <div className="ae-capabilities-heading">

          <div className="ae-eyebrow ae-eyebrow-light">
            <span className="ae-status-dot" />
            BEYOND THREE-DIMENSIONAL VISUALISATION
          </div>

          <h2>
            Anatomy is more than

            <em>
              individual structures.
            </em>
          </h2>

          <p>
            Our vision is to build a connected
            anatomical learning environment where
            structures, movement, relationships
            and clinical understanding come together.
          </p>

          <div className="ae-capabilities-label">
            PLANNED SHARED EXPLORATION CAPABILITIES
          </div>

        </div>

        <div className="ae-capabilities-grid">

          {explorationCapabilities.map((capability) => {
            const Icon = capability.icon

            return (
              <article
                key={capability.id}
                className="ae-capability-card"
              >

                <div className="ae-capability-top">

                  <span>
                    MODE / {capability.number}
                  </span>

                  <div className="ae-capability-icon">

                    <Icon
                      size={28}
                      strokeWidth={1.3}
                    />

                  </div>

                </div>

                <h3>{capability.title}</h3>

                <p>{capability.description}</p>

                <div className="ae-capability-bottom">

                  <span>
                    Planned capability
                  </span>

                  <Layers3
                    size={18}
                    strokeWidth={1.3}
                  />

                </div>

              </article>
            )
          })}

        </div>

        <div className="ae-connected-engine">

          <div className="ae-engine-icon">

            <Box
              size={34}
              strokeWidth={1.1}
            />

          </div>

          <div>

            <h3>
              One connected anatomy environment.
            </h3>

            <p>
              All six anatomical divisions will
              share a common 3D engine, anatomical
              database and interactive learning
              architecture.
            </p>

          </div>

          <div className="ae-engine-signature">
            06 / 01
          </div>

        </div>

      </div>

    </section>
  )
}

/* =========================================================
   EDUCATIONAL MISSION
========================================================= */

function ExplorerMission() {
  return (
    <section className="ae-mission-section">

      <div className="ae-container">

        <div className="ae-mission-inner">

          <div className="ae-mission-icon">

            <Globe
              size={38}
              strokeWidth={1.1}
            />

          </div>

          <div className="ae-mission-content">

            <div className="ae-eyebrow">
              ANATOMY WITHOUT BARRIERS
            </div>

            <h2>
              Understanding the human body
              should be accessible to everyone.
            </h2>

            <p>
              The Human Atlas is part of our
              commitment to building meaningful,
              accessible and clinically relevant
              anatomy education for students and
              healthcare professionals.
            </p>

          </div>

          <Compass
            className="ae-mission-compass"
            size={90}
            strokeWidth={0.6}
          />

        </div>

      </div>

    </section>
  )
}

/* =========================================================
   EXPLORER FOOTER
========================================================= */

function ExplorerFooter() {
  return (
    <footer className="ae-footer">

      <div className="ae-container ae-footer-inner">

        <div className="ae-footer-brand">

          <span>
            notagood<strong>physio</strong>
          </span>

          <small>
            THE HUMAN ATLAS
          </small>

        </div>

        <Link
          to="/anatomy"
          className="ae-footer-link"
        >
          <ArrowLeft size={16} />

          Return to Anatomy Lab
        </Link>

        <span className="ae-footer-edition">
          VOL. 01 / 3D ANATOMY
        </span>

      </div>

    </footer>
  )
}

/* =========================================================
   MAIN 3D ANATOMY EXPLORER PAGE
========================================================= */

function AnatomyExplorer() {
  return (
    <>

      <Header />

      <main className="anatomy-explorer-page">

        <ExplorerHero />

        <AnatomySystemsSection />

        <ExplorationCapabilities />

        <ExplorerMission />

        <ExplorerFooter />

      </main>

    </>
  )
}

export default AnatomyExplorer
