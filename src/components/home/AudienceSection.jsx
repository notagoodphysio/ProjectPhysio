
import { ArrowUpRight, ArrowRight } from 'lucide-react'

import navigationItems from '../../data/navigationItems.js'
import './AudienceSection.css'

const audienceDetails = {
  Students: {
    number: '01',
    subtitle: 'LEARN · EXPLORE · GROW',
    description:
      'Build a stronger foundation in physiotherapy through anatomy, academic resources, clinical concepts and interactive learning.',
    action: 'Explore student resources',
    theme: 'student',
    visualLabel: 'THE KNOWLEDGE PATH',
    visualCode: 'LEARNING / 001',
    visualSymbol: '✳',
  },

  Professionals: {
    number: '02',
    subtitle: 'ASSESS · UNDERSTAND · PRACTICE',
    description:
      'Advance your clinical thinking with assessment resources, evidence-informed knowledge and rehabilitation principles.',
    action: 'Explore clinical resources',
    theme: 'professional',
    visualLabel: 'THE CLINICAL PATH',
    visualCode: 'PRACTICE / 002',
    visualSymbol: '⌘',
  },

  Patients: {
    number: '03',
    subtitle: 'UNDERSTAND · MOVE · RECOVER',
    description:
      'Understand your body, learn about rehabilitation and discover educational resources that support healthier movement.',
    action: 'Explore recovery resources',
    theme: 'patient',
    visualLabel: 'THE RECOVERY PATH',
    visualCode: 'MOVEMENT / 003',
    visualSymbol: '✧',
  },
}

function AudienceSection() {
  return (
    <section className="audience-section" id="platform">
      <div className="audience-container">

        {/* SECTION INTRODUCTION */}

        <div className="audience-heading">

          <span className="audience-eyebrow">
            <span className="audience-eyebrow-line" />
            ONE WORLD OF PHYSIOTHERAPY
          </span>

          <h2>
            Knowledge has
            <span>different pathways.</span>
          </h2>

          <p>
            Wherever you are in your journey, find the knowledge,
            tools and perspectives to move forward.
          </p>

        </div>

        {/* AUDIENCE PATHWAYS */}

        <div className="audience-grid">

          {navigationItems.map((item) => {
            const Icon = item.icon
            const details = audienceDetails[item.label]

            if (!details) return null

            const homeLink = item.links.find(
              (link) =>
                link.label.toLowerCase() ===
                `${item.label} home`.toLowerCase()
            )

            const categoryLinks = item.links.filter(
              (link) =>
                link.label.toLowerCase() !==
                `${item.label} home`.toLowerCase()
            )

            return (
              <article
                className={`audience-card ${details.theme}`}
                key={item.label}
              >

                {/* CARD ATMOSPHERE */}

                <div className="audience-card-glow" />
                <div className="audience-card-orbit orbit-one" />
                <div className="audience-card-orbit orbit-two" />

                {/* CARD HEADER */}

                <div className="audience-card-header">

                  <span className="audience-number">
                    {details.number}
                    <span className="audience-number-line" />
                  </span>

                  <span className="audience-icon">
                    <Icon size={25} strokeWidth={1.6} />
                  </span>

                </div>

                {/* CARD VISUAL */}

                <div className="audience-card-visual">

                  <div className="audience-visual-ring ring-outer" />
                  <div className="audience-visual-ring ring-middle" />
                  <div className="audience-visual-ring ring-inner" />

                  <div className="audience-visual-core">
                    <span>{details.visualSymbol}</span>
                  </div>

                  <span className="audience-visual-label">
                    {details.visualLabel}
                  </span>

                  <span className="audience-visual-code">
                    {details.visualCode}
                  </span>

                </div>

                {/* CARD INFORMATION */}

                <div className="audience-card-content">

                  <span className="audience-subtitle">
                    {details.subtitle}
                  </span>

                  <h3>
                    {item.label}
                  </h3>

                  <p>{details.description}</p>

                  {homeLink && (
                    <a
                      href={homeLink.href}
                      className="audience-link"
                    >
                      <span>{details.action}</span>

                      <span className="audience-link-icon">
                        <ArrowUpRight size={17} />
                      </span>
                    </a>
                  )}

                </div>

                {/* CATEGORY NAVIGATION */}

                <nav
                  className="audience-card-menu"
                  aria-label={`${item.label} categories`}
                >

                  <span className="audience-menu-heading">
                    EXPLORE THIS PATHWAY
                  </span>

                  <div className="audience-menu-links">

                    {categoryLinks.map((link) => (
                      <a
                        href={link.href}
                        key={link.label}
                      >
                        <span>{link.label}</span>
                        <ArrowRight size={15} />
                      </a>
                    ))}

                  </div>

                </nav>

              </article>
            )
          })}

        </div>

        {/* SECTION FOOTNOTE */}

        <div className="audience-footer-note">
          <span className="audience-note-mark">✳</span>

          <p>
            Different journeys. One shared understanding of movement.
          </p>

          <span className="audience-note-line" />
        </div>

      </div>
    </section>
  )
}

export default AudienceSection
