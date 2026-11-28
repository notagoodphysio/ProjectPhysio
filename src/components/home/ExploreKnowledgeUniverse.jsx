
import {
  ArrowDownRight,
  ArrowUpRight,
  Bone,
  Activity,
  Brain,
  Dumbbell,
  HeartPulse,
  Waves,
  Stethoscope,
  ScanLine,
} from 'lucide-react'

import './ExploreKnowledgeUniverse.css'

const knowledgeAreas = [
  {
    number: '01',
    title: 'Human Anatomy',
    description:
      'Understand the structures, systems and relationships that form the foundation of human movement.',
    category: 'THE HUMAN BODY',
    application: 'STRUCTURE → FUNCTION',
    clinicalUse: 'Anatomical understanding, palpation and clinical assessment',
    icon: Bone,
    className: 'knowledge-anatomy',
    symbol: 'A',
  },
  {
    number: '02',
    title: 'Biomechanics',
    description:
      'Explore forces, joint mechanics and movement patterns behind everyday function and athletic performance.',
    category: 'MOVEMENT SCIENCE',
    application: 'FORCE → MOVEMENT',
    clinicalUse: 'Gait analysis, movement assessment and load management',
    icon: Activity,
    className: 'knowledge-biomechanics',
    symbol: 'B',
  },
  {
    number: '03',
    title: 'Exercise Therapy',
    description:
      'Learn how targeted exercise can improve strength, mobility, function and physical capacity.',
    category: 'ACTIVE REHABILITATION',
    application: 'EXERCISE → ADAPTATION',
    clinicalUse: 'Exercise prescription, progression and rehabilitation planning',
    icon: Dumbbell,
    className: 'knowledge-exercise',
    symbol: 'E',
  },
  {
    number: '04',
    title: 'Neuroscience',
    description:
      'Explore the nervous system and its influence on sensation, motor control, learning and recovery.',
    category: 'NEURAL SYSTEMS',
    application: 'SIGNAL → RESPONSE',
    clinicalUse: 'Neurological assessment, motor control and neurorehabilitation',
    icon: Brain,
    className: 'knowledge-neuroscience',
    symbol: 'N',
  },
  {
    number: '05',
    title: 'Electrotherapy',
    description:
      'Understand the science behind electrical stimulation and other physical agents used in rehabilitation.',
    category: 'PHYSICAL AGENTS',
    application: 'ENERGY → RESPONSE',
    clinicalUse: 'Modality selection, application and treatment parameters',
    icon: Waves,
    className: 'knowledge-electrotherapy',
    symbol: 'P',
  },
  {
    number: '06',
    title: 'Sports Rehabilitation',
    description:
      'Connect injury science, physical preparation and progressive return to sport and performance.',
    category: 'HUMAN PERFORMANCE',
    application: 'RECOVERY → PERFORMANCE',
    clinicalUse: 'Return-to-sport planning, testing and performance development',
    icon: HeartPulse,
    className: 'knowledge-sports',
    symbol: 'S',
  },
]

function ExploreKnowledgeUniverse() {
  return (
    <section className="knowledge-universe" id="knowledge">
      <div className="knowledge-container">

        {/* SECTION INTRO */}

        <div className="knowledge-header">
          <div className="knowledge-heading">
            <div className="knowledge-eyebrow">
              <span className="knowledge-eyebrow-line" />
              THE CLINICAL KNOWLEDGE ATLAS
            </div>

            <h2>
              Knowledge is
              <span>better connected.</span>
            </h2>

            <div className="knowledge-heading-note">
              <span className="knowledge-heading-index">NGP / 003</span>
              <span>EXPLORE THE SCIENCE BEHIND PRACTICE</span>
            </div>
          </div>

          <div className="knowledge-intro">
            <span className="knowledge-intro-mark">“</span>
            <p>
              Physiotherapy is not a collection of isolated subjects.
              It is the connection between anatomy, movement, science
              and the people we help.
            </p>

            <div className="knowledge-intro-bottom">
              <span>FROM FOUNDATIONS</span>
              <ArrowDownRight size={17} />
              <span>TO CLINICAL DECISIONS</span>
            </div>
          </div>
        </div>

        {/* KNOWLEDGE PATHWAY */}

        <div className="knowledge-pathway">
          <div className="pathway-line" />

          <div className="pathway-step">
            <span className="pathway-dot" />
            <span>UNDERSTAND</span>
          </div>

          <div className="pathway-step">
            <span className="pathway-dot" />
            <span>ANALYSE</span>
          </div>

          <div className="pathway-step">
            <span className="pathway-dot" />
            <span>INTERVENE</span>
          </div>

          <div className="pathway-step">
            <span className="pathway-dot" />
            <span>RESTORE</span>
          </div>
        </div>

        {/* KNOWLEDGE DOMAINS */}

        <div className="knowledge-grid">
          {knowledgeAreas.map((area) => {
            const Icon = area.icon

            return (
              <article
                className={`knowledge-card ${area.className}`}
                key={area.number}
              >
                <div className="knowledge-card-top">
                  <span className="knowledge-number">
                    DOMAIN / {area.number}
                  </span>

                  <div className="knowledge-icon">
                    <Icon size={23} strokeWidth={1.6} />
                  </div>
                </div>

                <div className="knowledge-card-visual">
                  <span className="knowledge-card-symbol">
                    {area.symbol}
                  </span>

                  <span className="knowledge-card-category">
                    {area.category}
                  </span>

                  <span className="knowledge-card-orbit orbit-one" />
                  <span className="knowledge-card-orbit orbit-two" />
                  <span className="knowledge-card-orbit orbit-three" />
                </div>

                <div className="knowledge-card-content">
                  <h3>{area.title}</h3>

                  <p className="knowledge-description">
                    {area.description}
                  </p>

                  <div className="knowledge-application">
                    <span className="application-label">
                      CLINICAL APPLICATION
                    </span>

                    <p>{area.clinicalUse}</p>
                  </div>
                </div>

                <div className="knowledge-card-bottom">
                  <span>{area.application}</span>
                  <ArrowUpRight size={19} />
                </div>
              </article>
            )
          })}
        </div>

        {/* PRACTICE CONNECTION */}

        <div className="knowledge-connection">
          <div className="connection-icon">
            <Stethoscope size={24} strokeWidth={1.5} />
          </div>

          <div className="connection-copy">
            <span>THE BIGGER PICTURE</span>
            <h3>Clinical reasoning connects it all.</h3>
            <p>
              Real-world practice brings these domains together.
              Assess, interpret, plan, intervene and evaluate —
              with the individual always at the centre.
            </p>
          </div>

          <div className="connection-stages">
            <div className="connection-stage">
              <ScanLine size={17} />
              <span>ASSESS</span>
            </div>

            <ArrowUpRight size={15} />

            <div className="connection-stage">
              <Brain size={17} />
              <span>REASON</span>
            </div>

            <ArrowUpRight size={15} />

            <div className="connection-stage">
              <Activity size={17} />
              <span>ACT</span>
            </div>
          </div>
        </div>

        {/* FOOTER */}

        <div className="knowledge-footer">
          <span>LEARN DEEPLY. CONNECT THE SCIENCE. PRACTISE THOUGHTFULLY.</span>
          <span>NOTAGOODPHYSIO / KNOWLEDGE SYSTEM</span>
        </div>

      </div>
    </section>
  )
}

export default ExploreKnowledgeUniverse
