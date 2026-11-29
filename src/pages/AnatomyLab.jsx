import { Link } from 'react-router'
import Header from '../components/navigation/Header'
import './AnatomyLab.css'

import {
  ArrowRight,
  ArrowUpRight,
  LayoutDashboard,
  Scan,
  BookOpen,
  Stethoscope,
  Compass,
  Globe,
} from 'lucide-react'

/* =========================================================
   NOTAGOODPHYSIO — ANATOMY LAB

   Lightweight landing page.

   Four independent workspaces.
   No 3D engine imports.
   No anatomical model imports.
   No internal anatomical system rendering.

   All workspaces will be developed independently.
========================================================= */

const anatomyWorkspaces = [
  {
    id: 'dashboard',
    number: '01',
    title: 'Anatomy Lab Dashboard',
    category: 'YOUR LEARNING SPACE',
    description:
      'Organise your learning, revisit anatomical structures and build a deeper understanding of the human body.',
    features: [
      'Learning journey',
      'Saved structures',
      'Revision',
    ],
    icon: LayoutDashboard,
    route: '/anatomy/dashboard',
    action: 'Open dashboard',
  },
  {
    id: 'explorer',
    number: '02',
    title: '3D Anatomy Explorer',
    category: 'THE INTERACTIVE HUMAN ATLAS',
    description:
      'Discover human anatomy in three dimensions. Explore individual structures, anatomical relationships, movement and clinical connections.',
    features: [
      'Interactive anatomy',
      'Individual structures',
      'Functional exploration',
    ],
    icon: Scan,
    route: '/anatomy/explorer',
    action: 'Enter the explorer',
    featured: true,
  },
  {
    id: 'modules',
    number: '03',
    title: 'Independent Anatomy Modules',
    category: 'THE ANATOMICAL LIBRARY',
    description:
      'Study anatomy systematically through structured academic modules, detailed explanations and original learning resources.',
    features: [
      'Regional anatomy',
      'Academic resources',
      'Structured learning',
    ],
    icon: BookOpen,
    route: '/anatomy/modules',
    action: 'Explore modules',
  },
  {
    id: 'clinical',
    number: '04',
    title: 'Clinical Anatomy',
    category: 'FROM KNOWLEDGE TO PRACTICE',
    description:
      'Connect anatomical knowledge with movement, palpation, clinical examination and physiotherapy practice.',
    features: [
      'Clinical reasoning',
      'Biomechanics',
      'Applied anatomy',
    ],
    icon: Stethoscope,
    route: '/anatomy/clinical',
    action: 'Explore clinical anatomy',
  },
]

/* =========================================================
   ORIGINAL DECORATIVE SVG ARTWORK

   Lightweight interface illustration.
   Not an educational anatomical model.
========================================================= */

function AnatomyIllustration() {
  return (
    <div className="al-illustration" aria-hidden="true">
      <div className="al-illustration-grid" />

      <div className="al-illustration-header">
        <span>THE HUMAN FORM</span>
        <span>FIG. 001</span>
      </div>

      <div className="al-illustration-stage">
        <svg
          className="al-human-art"
          viewBox="0 0 340 460"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="al-body-gradient"
              x1="0"
              y1="0"
              x2="340"
              y2="460"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#F2E3CB" />
              <stop offset="0.5" stopColor="#DCCBE9" />
              <stop offset="1" stopColor="#9975B8" />
            </linearGradient>

            <radialGradient id="al-body-glow">
              <stop
                offset="0"
                stopColor="#DCCBE9"
                stopOpacity=".18"
              />
              <stop
                offset="1"
                stopColor="#DCCBE9"
                stopOpacity="0"
              />
            </radialGradient>
          </defs>

          <circle
            cx="170"
            cy="220"
            r="150"
            fill="url(#al-body-glow)"
          />

          <g
            stroke="#DCCBE9"
            strokeWidth=".7"
            opacity=".25"
          >
            <circle cx="170" cy="220" r="85" />
            <circle cx="170" cy="220" r="120" />
            <circle cx="170" cy="220" r="155" />

            <path d="M170 15V445" />
            <path d="M10 220H330" />

            <rect
              x="30"
              y="30"
              width="280"
              height="400"
              rx="140"
            />
          </g>

          <g
            stroke="url(#al-body-gradient)"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <ellipse
              cx="170"
              cy="67"
              rx="27"
              ry="35"
            />

            <path d="M157 99L155 115" />
            <path d="M183 99L185 115" />

            <path
              d="
                M155 115
                C135 117 114 124 101 139
                C93 156 89 179 82 198
                L63 246
                L54 270
                L65 276
                L78 255
                L104 210
                L121 163
              "
            />

            <path
              d="
                M185 115
                C205 117 226 124 239 139
                C247 156 251 179 258 198
                L277 246
                L286 270
                L275 276
                L262 255
                L236 210
                L219 163
              "
            />

            <path
              d="
                M121 163
                C119 188 126 211 135 230
                C124 247 122 268 126 290
                L134 341
                L130 391
                L120 420
                L145 420
                L154 390
                L161 337
                L170 280
              "
            />

            <path
              d="
                M219 163
                C221 188 214 211 205 230
                C216 247 218 268 214 290
                L206 341
                L210 391
                L220 420
                L195 420
                L186 390
                L179 337
                L170 280
              "
            />

            <path d="M155 115L170 132L185 115" />
            <path d="M170 132V245" />

            <path d="M121 150Q145 140 170 157" />
            <path d="M219 150Q195 140 170 157" />

            <path d="M128 168Q149 186 170 177" />
            <path d="M212 168Q191 186 170 177" />

            <path d="M129 183Q150 200 170 190" />
            <path d="M211 183Q190 200 170 190" />

            <path d="M132 198Q150 213 170 203" />
            <path d="M208 198Q190 213 170 203" />

            <path d="M135 214Q150 228 170 218" />
            <path d="M205 214Q190 228 170 218" />

            <path d="M135 230Q170 255 205 230" />

            <path d="M140 250Q170 270 200 250" />

            <path d="M145 277L148 335L142 389" />
            <path d="M195 277L192 335L198 389" />
          </g>

          <g fill="#DCCBE9">
            <circle cx="170" cy="132" r="3" />
            <circle cx="121" cy="163" r="3" />
            <circle cx="219" cy="163" r="3" />
            <circle cx="170" cy="245" r="3" />
            <circle cx="148" cy="335" r="3" />
            <circle cx="192" cy="335" r="3" />
          </g>

          <g
            stroke="#D6C1A5"
            strokeWidth=".8"
            opacity=".8"
          >
            <path d="M185 115L242 91H320" />
            <path d="M121 163L65 148H15" />
            <path d="M205 230L260 251H325" />
            <path d="M148 335L65 355H15" />
          </g>

          <g
            fill="#D6C1A5"
            fontSize="8"
            letterSpacing="1"
          >
            <text x="248" y="84">
              STRUCTURE
            </text>

            <text x="15" y="141">
              FORM
            </text>

            <text x="264" y="244">
              CONNECTION
            </text>

            <text x="15" y="348">
              MOVEMENT
            </text>
          </g>
        </svg>

        <span className="al-coordinate al-coordinate-top">
          X / 00
        </span>

        <span className="al-coordinate al-coordinate-bottom">
          Y / 01
        </span>
      </div>

      <div className="al-illustration-footer">
        <span>FORM — FUNCTION — CONNECTION</span>
        <Scan size={18} strokeWidth={1.2} />
      </div>
    </div>
  )
}

/* =========================================================
   LANDING PAGE HERO
========================================================= */

function AnatomyHero() {
  return (
    <section className="al-hero">
      <div className="al-container al-hero-layout">
        <div className="al-hero-content">
          <div className="al-eyebrow al-eyebrow-light">
            <span className="al-status-dot" />
            NOTAGOODPHYSIO / ANATOMY LAB
          </div>

          <div className="al-hero-edition">
            <span>VOLUME 01</span>
            <i />
            <span>THE HUMAN ANATOMY INITIATIVE</span>
          </div>

          <h1>
            The extraordinary
            <em>architecture of us.</em>
          </h1>

          <p className="al-hero-description">
            Explore the human body beyond its surface.
            Discover anatomical structures, understand
            their connections and experience anatomy
            through the science of human movement.
          </p>

          <div className="al-hero-actions">
            <Link
              to="/anatomy/explorer"
              className="al-primary-action"
            >
              Enter the 3D Explorer

              <span>
                <ArrowUpRight size={21} />
              </span>
            </Link>

            <a
              href="#anatomy-workspaces"
              className="al-secondary-action"
            >
              Discover Anatomy Lab
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="al-hero-note">
            <Globe size={17} strokeWidth={1.4} />

            <span>
              Built for curious minds.
              Designed for accessible education.
            </span>
          </div>
        </div>

        <AnatomyIllustration />
      </div>

      <div className="al-hero-bottom al-container">
        <span>HUMAN ANATOMY / NOTAGOODPHYSIO</span>
        <span>EXPLORE · UNDERSTAND · APPLY</span>
      </div>
    </section>
  )
}

/* =========================================================
   REUSABLE WORKSPACE CARD
========================================================= */

function WorkspaceCard({ workspace }) {
  const Icon = workspace.icon

  return (
    <Link
      to={workspace.route}
      className={`
        al-workspace-card
        al-card-${workspace.id}
        ${workspace.featured ? 'al-card-featured' : ''}
      `}
    >
      <div className="al-card-top">
        <span className="al-card-index">
          {workspace.number} / 04
        </span>

        <div className="al-card-icon">
          <Icon size={29} strokeWidth={1.35} />
        </div>
      </div>

      <div className="al-card-watermark">
        <Icon size={220} strokeWidth={0.35} />
      </div>

      <div className="al-card-content">
        <span className="al-card-category">
          {workspace.category}
        </span>

        <h3>{workspace.title}</h3>

        <p>{workspace.description}</p>

        <div className="al-card-features">
          {workspace.features.map((feature) => (
            <span key={feature}>
              {feature}
            </span>
          ))}
        </div>
      </div>

      <div className="al-card-footer">
        <span>{workspace.action}</span>

        <div className="al-card-arrow">
          <ArrowUpRight size={21} />
        </div>
      </div>
    </Link>
  )
}

/* =========================================================
   FOUR MAIN WORKSPACES
========================================================= */

function AnatomyWorkspaces() {
  return (
    <section
      id="anatomy-workspaces"
      className="al-workspaces"
    >
      <div className="al-container">
        <div className="al-section-heading">
          <div>
            <div className="al-eyebrow">
              <span className="al-status-dot" />
              YOUR ANATOMY ENVIRONMENT
            </div>

            <h2>
              Four perspectives.
              <em>One human body.</em>
            </h2>
          </div>

          <p>
            Four distinct learning environments,
            connected by one purpose: understanding
            human anatomy in greater depth.
          </p>
        </div>

        <div className="al-workspace-grid">
          {anatomyWorkspaces.map((workspace) => (
            <WorkspaceCard
              key={workspace.id}
              workspace={workspace}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

/* =========================================================
   EDUCATIONAL MISSION
========================================================= */

function AnatomyMission() {
  return (
    <section className="al-mission">
      <div className="al-container">
        <div className="al-mission-inner">
          <div className="al-mission-icon">
            <Compass size={38} strokeWidth={1.1} />
          </div>

          <div className="al-mission-content">
            <div className="al-eyebrow">
              ANATOMY WITHOUT BARRIERS
            </div>

            <h2>
              Knowledge belongs to everyone.
            </h2>

            <p>
              Our mission is to build an accessible,
              meaningful and connected anatomy learning
              environment for students, educators and
              healthcare professionals.
            </p>
          </div>

          <div
            className="al-mission-signature"
            aria-hidden="true"
          >
            <span>NGP</span>
            <small>ANATOMY INITIATIVE</small>
          </div>
        </div>
      </div>
    </section>
  )
}

/* =========================================================
   MAIN ANATOMY LAB PAGE
========================================================= */

function AnatomyLab() {
  return (
    <>
      <Header />

      <main className="anatomy-page">
        <AnatomyHero />
        <AnatomyWorkspaces />
        <AnatomyMission />

        <footer className="al-footer">
          <div className="al-container al-footer-inner">
            <div className="al-footer-brand">
              <span>
                notagood<strong>physio</strong>
              </span>

              <small>ANATOMY LAB</small>
            </div>

            <p>
              Understand the structure.
              Discover the connection.
            </p>

            <span className="al-footer-edition">
              VOL. 01 / HUMAN ANATOMY
            </span>
          </div>
        </footer>
      </main>
    </>
  )
}

export default AnatomyLab