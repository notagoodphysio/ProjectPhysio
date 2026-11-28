
import Header from '../components/navigation/Header'
import Footer from '../components/navigation/Footer'

import AudienceSection from '../components/home/AudienceSection'
import AnatomyShowcase from '../components/anatomy/AnatomyShowcase'
import ScienceBehindMovement from '../components/home/ScienceBehindMovement'
import ExploreKnowledgeUniverse from '../components/home/ExploreKnowledgeUniverse'
import OurPhilosophy from '../components/home/OurPhilosophy'

import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Brain,
  Check,
  ClipboardCheck,
  Crosshair,
  Footprints,
  HeartPulse,
  Scan,
  Stethoscope,
} from 'lucide-react'

import './Home.css'

const clinicalSteps = [
  {
    number: '01',
    title: 'Observe',
    description: 'Understand the movement',
    icon: Scan,
  },
  {
    number: '02',
    title: 'Assess',
    description: 'Gather meaningful findings',
    icon: ClipboardCheck,
  },
  {
    number: '03',
    title: 'Reason',
    description: 'Connect evidence and function',
    icon: Brain,
  },
  {
    number: '04',
    title: 'Intervene',
    description: 'Build an individualised plan',
    icon: Activity,
  },
]

function Home() {
  return (
    <>
      <Header />

      <main className="home-page" id="top">

        {/* =====================================
            HERO SECTION
        ===================================== */}

        <section className="hero-section">

          <div className="hero-container">

            {/* LEFT: HERO CONTENT */}

            <div className="hero-content">

              <div className="hero-eyebrow">
                <span className="hero-eyebrow-dot" />
                THE SCIENCE OF HUMAN MOVEMENT
              </div>

              <h1>
                Understand
                <span>the body.</span>
                <span className="hero-heading-accent">
                  Transform
                </span>
                <span className="hero-heading-accent">
                  movement.
                </span>
              </h1>

              <p className="hero-description">
                Where anatomy meets science, and knowledge
                becomes better movement. Explore the human body,
                develop clinical understanding and discover
                the science behind rehabilitation.
              </p>

              {/* ACTIONS */}

              <div className="hero-actions">

                <a href="#platform" className="hero-primary-button">
                  <span>Explore the Platform</span>
                  <span className="hero-button-icon">
                    <ArrowRight size={18} />
                  </span>
                </a>

                <a href="#anatomy" className="hero-secondary-button">
                  <HeartPulse size={19} />
                  <span>Enter Anatomy Lab</span>
                  <ArrowUpRight size={16} />
                </a>

              </div>

              {/* PLATFORM PILLARS */}

              <div className="hero-pillars">

                <div className="hero-pillar">
                  <span className="hero-pillar-icon">
                    <Scan size={20} />
                  </span>

                  <span>
                    <strong>Learn</strong>
                    <small>Build knowledge</small>
                  </span>
                </div>

                <div className="hero-pillar">
                  <span className="hero-pillar-icon">
                    <Stethoscope size={20} />
                  </span>

                  <span>
                    <strong>Practice</strong>
                    <small>Think clinically</small>
                  </span>
                </div>

                <div className="hero-pillar">
                  <span className="hero-pillar-icon">
                    <Footprints size={20} />
                  </span>

                  <span>
                    <strong>Progress</strong>
                    <small>Restore movement</small>
                  </span>
                </div>

              </div>

            </div>

            {/* RIGHT: CLINICAL REASONING BOARD */}

            <div className="hero-visual">

              <div className="hero-visual-texture" />

              {/* BOARD HEADER */}

              <div className="hero-board-header">
                <div>
                  <span className="hero-board-kicker">
                    THE CLINICAL PROCESS
                  </span>

                  <h2>
                    From assessment
                    <span>to action.</span>
                  </h2>
                </div>

                <div className="hero-board-index">
                  <span>NGP</span>
                  <strong>01</strong>
                </div>
              </div>

              {/* CASE STUDY PANEL */}

              <div className="hero-case-panel">

                <div className="hero-case-heading">
                  <div className="hero-case-label">
                    <span className="hero-case-status" />
                    A MOVEMENT-BASED CASE
                  </div>

                  <span className="hero-case-reference">
                    EXAMPLE / 001
                  </span>
                </div>

                <div className="hero-case-body">

                  <div className="hero-case-copy">
                    <span className="hero-case-overline">
                      FUNCTIONAL MOVEMENT
                    </span>

                    <h3>
                      Sit to
                      <span>stand.</span>
                    </h3>

                    <p>
                      How do we understand a movement
                      difficulty before deciding what
                      to do about it?
                    </p>

                    <div className="hero-case-tag">
                      <Footprints size={14} />
                      <span>EVERYDAY FUNCTION</span>
                    </div>
                  </div>

                  {/* SIMPLIFIED MOVEMENT SEQUENCE */}

                  <div className="hero-movement-visual">

                    <div className="hero-movement-label">
                      MOVEMENT SEQUENCE
                    </div>

                    <svg
                      className="hero-movement-svg"
                      viewBox="0 0 260 190"
                      role="img"
                      aria-label="Illustration showing a simplified seated-to-standing movement sequence"
                    >
                      <defs>
                        <linearGradient
                          id="movementStroke"
                          x1="0"
                          y1="0"
                          x2="1"
                          y2="1"
                        >
                          <stop offset="0%" stopColor="#D9B8F0" />
                          <stop offset="100%" stopColor="#E8DDCA" />
                        </linearGradient>
                      </defs>

                      {/* FLOOR */}

                      <path
                        d="M14 164 H246"
                        stroke="rgba(250,248,244,0.24)"
                        strokeWidth="1.5"
                        strokeDasharray="4 5"
                      />

                      {/* CHAIR */}

                      <path
                        d="M43 91 V153 H90"
                        fill="none"
                        stroke="#C9B6A2"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      <path
                        d="M43 153 V164 M90 153 V164"
                        stroke="#C9B6A2"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />

                      {/* SEATED FIGURE */}

                      <circle
                        cx="91"
                        cy="49"
                        r="11"
                        fill="#E8DDCA"
                      />

                      <path
                        d="M88 62 L85 99 L111 111"
                        fill="none"
                        stroke="url(#movementStroke)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      <path
                        d="M86 78 L62 96 L57 113"
                        fill="none"
                        stroke="#D9B8F0"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />

                      <path
                        d="M111 111 L133 127 L151 127"
                        fill="none"
                        stroke="#E8DDCA"
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      <path
                        d="M85 99 L84 139 L105 164"
                        fill="none"
                        stroke="#E8DDCA"
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* STANDING FIGURE */}

                      <circle
                        cx="194"
                        cy="34"
                        r="11"
                        fill="#E8DDCA"
                      />

                      <path
                        d="M194 48 L194 104"
                        fill="none"
                        stroke="url(#movementStroke)"
                        strokeWidth="8"
                        strokeLinecap="round"
                      />

                      <path
                        d="M194 65 L174 86 L164 103"
                        fill="none"
                        stroke="#D9B8F0"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      <path
                        d="M194 65 L213 82 L224 95"
                        fill="none"
                        stroke="#D9B8F0"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      <path
                        d="M194 104 L179 145 L177 164"
                        fill="none"
                        stroke="#E8DDCA"
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      <path
                        d="M194 104 L210 145 L218 164"
                        fill="none"
                        stroke="#E8DDCA"
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* DIRECTION OF MOVEMENT */}

                      <path
                        d="M119 32 C139 13 157 13 172 21"
                        fill="none"
                        stroke="#D9B8F0"
                        strokeWidth="1.7"
                        strokeDasharray="4 4"
                        strokeLinecap="round"
                      />

                      <path
                        d="M165 14 L174 21 L164 26"
                        fill="none"
                        stroke="#D9B8F0"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* POSITION MARKERS */}

                      <circle
                        cx="91"
                        cy="49"
                        r="17"
                        fill="none"
                        stroke="rgba(217,184,240,0.45)"
                        strokeWidth="1"
                      />

                      <circle
                        cx="194"
                        cy="34"
                        r="17"
                        fill="none"
                        stroke="rgba(217,184,240,0.45)"
                        strokeWidth="1"
                      />
                    </svg>

                    <div className="hero-movement-legend">
                      <span>
                        <i className="legend-dot legend-start" />
                        START
                      </span>

                      <span>
                        <i className="legend-dot legend-finish" />
                        FINISH
                      </span>
                    </div>

                  </div>

                </div>

                <div className="hero-case-footer">
                  <span>OBSERVE THE TASK</span>
                  <ArrowRight size={15} />
                  <span>UNDERSTAND THE MOVEMENT</span>
                </div>

              </div>

              {/* CLINICAL REASONING PATHWAY */}

              <div className="hero-process">

                <div className="hero-process-heading">
                  <span>THE REASONING PATHWAY</span>
                  <span>01 — 04</span>
                </div>

                <div className="hero-process-steps">
                  {clinicalSteps.map((step, index) => {
                    const Icon = step.icon

                    return (
                      <div
                        className="hero-process-step"
                        key={step.number}
                      >
                        <div className="hero-process-icon">
                          <Icon size={18} strokeWidth={1.7} />
                        </div>

                        <span className="hero-process-number">
                          {step.number}
                        </span>

                        <strong>{step.title}</strong>

                        <small>{step.description}</small>

                        {index < clinicalSteps.length - 1 && (
                          <span className="hero-process-connector" />
                        )}
                      </div>
                    )
                  })}
                </div>

              </div>

              {/* BOARD FOOTER */}

              <div className="hero-board-footer">
                <div className="hero-board-footer-mark">
                  <Crosshair size={16} />
                </div>

                <span>
                  SCIENCE INFORMS.
                  <strong> CLINICAL REASONING CONNECTS.</strong>
                </span>

                <span className="hero-board-footer-code">
                  NGP / 001
                </span>
              </div>

            </div>

          </div>

          {/* SCROLL INDICATOR */}

          <a href="#platform" className="hero-scroll-indicator">
            <span>DISCOVER WHAT'S INSIDE</span>
            <ArrowDown size={15} />
          </a>

          <span className="hero-background-index">
            NOTAGOODPHYSIO / 01
          </span>

        </section>

        {/* =====================================
            AUDIENCE PATHWAYS
        ===================================== */}

        <AudienceSection />

        {/* =====================================
            ANATOMY LAB SHOWCASE
        ===================================== */}

        <AnatomyShowcase />

        {/* =====================================
            SCIENCE BEHIND MOVEMENT
        ===================================== */}

        <ScienceBehindMovement />

        {/* =====================================
            EXPLORE KNOWLEDGE UNIVERSE
        ===================================== */}

        <ExploreKnowledgeUniverse />

        {/* =====================================
            OUR PHILOSOPHY
        ===================================== */}

        <OurPhilosophy />

      </main>

      <Footer />
    </>
  )
}

export default Home
