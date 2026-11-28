
import {
  ArrowUpRight,
  BookOpen,
  Microscope,
  Compass,
  HeartHandshake,
  Lightbulb,
  Activity,
  Brain,
  Move3D,
} from 'lucide-react'

import './OurPhilosophy.css'

const principles = [
  {
    number: '01',
    title: 'Understand deeply',
    description:
      'Go beyond memorising facts. Build a meaningful understanding of the human body and how it works.',
    icon: BookOpen,
    theme: 'understand',
    keyword: 'FOUNDATION',
  },
  {
    number: '02',
    title: 'Question everything',
    description:
      'Develop curiosity, explore evidence and approach clinical knowledge with a critical mind.',
    icon: Microscope,
    theme: 'question',
    keyword: 'CURIOSITY',
  },
  {
    number: '03',
    title: 'Think clinically',
    description:
      'Connect scientific knowledge with assessment, reasoning and purposeful rehabilitation.',
    icon: Compass,
    theme: 'clinical',
    keyword: 'REASONING',
  },
  {
    number: '04',
    title: 'Move with purpose',
    description:
      'Keep the human experience at the centre of learning, movement and recovery.',
    icon: HeartHandshake,
    theme: 'purpose',
    keyword: 'HUMANITY',
  },
]

function PhilosophyInstallation() {
  return (
    <div className="philosophy-artwork">

      {/* ATMOSPHERE */}

      <div className="philosophy-art-glow" />
      <div className="philosophy-art-grid" />

      {/* DECORATIVE FRAME */}

      <div className="philosophy-art-frame frame-one" />
      <div className="philosophy-art-frame frame-two" />

      {/* CENTRAL 3D STRUCTURE */}

      <div className="philosophy-installation">

        <div className="installation-shadow" />

        <div className="installation-platform platform-bottom" />
        <div className="installation-platform platform-middle" />
        <div className="installation-platform platform-top" />

        <div className="installation-prism">

          <div className="prism-face prism-face-left" />
          <div className="prism-face prism-face-right" />
          <div className="prism-face prism-face-front" />

          <div className="prism-highlight" />

          <div className="prism-center">
            <span>NGP</span>
            <small>THINK</small>
          </div>

        </div>

        <div className="installation-light installation-light-one" />
        <div className="installation-light installation-light-two" />

      </div>

      {/* FOUR FLOATING PRINCIPLES */}

      <div className="philosophy-floating-card floating-card-one">
        <span className="floating-card-icon">
          <BookOpen size={17} />
        </span>

        <span>
          <small>01 / FOUNDATION</small>
          <strong>Knowledge</strong>
        </span>
      </div>

      <div className="philosophy-floating-card floating-card-two">
        <span className="floating-card-icon">
          <Lightbulb size={17} />
        </span>

        <span>
          <small>02 / CURIOSITY</small>
          <strong>Questions</strong>
        </span>
      </div>

      <div className="philosophy-floating-card floating-card-three">
        <span className="floating-card-icon">
          <Brain size={17} />
        </span>

        <span>
          <small>03 / REASONING</small>
          <strong>Understanding</strong>
        </span>
      </div>

      <div className="philosophy-floating-card floating-card-four">
        <span className="floating-card-icon">
          <Activity size={17} />
        </span>

        <span>
          <small>04 / HUMANITY</small>
          <strong>Movement</strong>
        </span>
      </div>

      {/* ARTWORK LABELS */}

      <span className="philosophy-art-label art-label-top">
        THE PRINCIPLE OF CONNECTION
      </span>

      <span className="philosophy-art-label art-label-bottom">
        KNOWLEDGE × CURIOSITY × PURPOSE
      </span>

      <span className="philosophy-art-coordinate coordinate-left">
        28° / 04°
      </span>

      <span className="philosophy-art-coordinate coordinate-right">
        NGP — 004
      </span>

    </div>
  )
}

function OurPhilosophy() {
  return (
    <section className="philosophy-section" id="philosophy">

      <div className="philosophy-container">

        {/* TOPLINE */}

        <div className="philosophy-topline">
          <span>
            <span className="philosophy-status-dot" />
            WHAT WE BELIEVE
          </span>

          <span>THE NOTAGOODPHYSIO APPROACH · 004</span>
        </div>

        {/* MAIN CONTENT */}

        <div className="philosophy-main">

          {/* LEFT: STATEMENT */}

          <div className="philosophy-statement">

            <span className="philosophy-eyebrow">
              MORE THAN LEARNING PHYSIOTHERAPY
            </span>

            <h2>
              Don't just
              <span>learn the body.</span>
              <span className="philosophy-heading-accent">
                Learn to
              </span>
              <span className="philosophy-heading-accent">
                understand it.
              </span>
            </h2>

            <p>
              We believe meaningful progress begins with curiosity.
              A stronger understanding of the human body creates
              a stronger foundation for thoughtful clinical practice.
            </p>

            <div className="philosophy-signature">
              <span className="signature-line" />
              <span>KNOWLEDGE WITH PURPOSE</span>
            </div>

          </div>

          {/* RIGHT: UNIQUE 3D INSTALLATION */}

          <PhilosophyInstallation />

        </div>

        {/* PRINCIPLES */}

        <div className="philosophy-principles">

          {principles.map((principle) => {
            const Icon = principle.icon

            return (
              <article
                className={`philosophy-principle ${principle.theme}`}
                key={principle.number}
              >

                <div className="principle-top">

                  <span className="principle-number">
                    {principle.number}
                  </span>

                  <span className="principle-icon">
                    <Icon size={21} strokeWidth={1.6} />
                  </span>

                </div>

                <span className="principle-keyword">
                  {principle.keyword}
                </span>

                <h3>{principle.title}</h3>

                <p>{principle.description}</p>

                <div className="principle-bottom-line" />

              </article>
            )
          })}

        </div>

        {/* BOTTOM STRIP */}

        <div className="philosophy-bottom">

          <span>
            BUILT AROUND KNOWLEDGE. GUIDED BY HUMAN MOVEMENT.
          </span>

          <a href="#platform">
            Explore our platform
            <ArrowUpRight size={17} />
          </a>

        </div>

      </div>

    </section>
  )
}

export default OurPhilosophy
