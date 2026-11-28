
import { ArrowUpRight } from 'lucide-react'

import Header from '../components/navigation/Header'
import navigationItems from '../data/navigationItems.js'

import './Students.css'

const studentCardDetails = {
  'BPT Subjects & Syllabus': {
    number: '01',
    subtitle: 'STUDY',
    description:
      'Explore your BPT curriculum, subject-wise syllabus and structured academic learning.',
    theme: 'student',
  },
  'Notes & Study Materials': {
    number: '02',
    subtitle: 'LEARN',
    description:
      'Access organised study notes and learning materials for your physiotherapy subjects.',
    theme: 'professional',
  },
  'MCQs & Flashcards': {
    number: '03',
    subtitle: 'PRACTICE',
    description:
      'Strengthen your knowledge with interactive questions and active-recall learning.',
    theme: 'patient',
  },
  'Viva Preparation': {
    number: '04',
    subtitle: 'PREPARE',
    description:
      'Prepare for practical examinations with subject-wise viva questions and answers.',
    theme: 'student',
  },
  Biomechanics: {
    number: '05',
    subtitle: 'UNDERSTAND',
    description:
      'Explore human movement, kinesiology and the mechanical principles of the body.',
    theme: 'professional',
  },
  'Student Resources': {
    number: '06',
    subtitle: 'GROW',
    description:
      'Discover useful academic resources, learning opportunities and career guidance.',
    theme: 'patient',
  },
}

function Students() {
  const studentsSection = navigationItems.find(
    (item) => item.label === 'Students'
  )

  const studentOptions = studentsSection
    ? studentsSection.links.filter(
        (link) => link.label !== 'Students Home'
      )
    : []

  return (
    <>
      <Header />

      <main className="students-page">
        <section className="students-intro">
          <span className="students-eyebrow">
            YOUR LEARNING JOURNEY
          </span>

          <h1>
            Welcome to
            <span>Students.</span>
          </h1>

          <p>
            Build your physiotherapy knowledge step by step.
            Explore academic subjects, strengthen your clinical
            foundations and prepare for your professional journey.
          </p>
        </section>

        <section className="students-options-section">
          <div className="students-options-heading">
            <span className="students-eyebrow">
              EXPLORE YOUR RESOURCES
            </span>

            <h2>Everything you need to learn.</h2>
          </div>

          <div className="students-options-grid">
            {studentOptions.map((item) => {
              const details = studentCardDetails[item.label]

              if (!details) return null

              return (
                <article
                  className={`audience-card ${details.theme}`}
                  key={item.label}
                >
                  <div className="audience-card-top">
                    <span className="audience-number">
                      {details.number}
                    </span>

                    <div className="audience-icon">
                      <ArrowUpRight size={29} strokeWidth={1.6} />
                    </div>
                  </div>

                  <div className="audience-card-content">
                    <span className="audience-subtitle">
                      {details.subtitle}
                    </span>

                    <h3>
                      <a
                        href={item.href}
                        style={{
                          color: 'inherit',
                          textDecoration: 'none',
                        }}
                      >
                        {item.label}
                      </a>
                    </h3>

                    <p>{details.description}</p>

                    <a
                      href={item.href}
                      className="audience-link"
                    >
                      <span>Explore this section</span>
                      <ArrowUpRight size={18} />
                    </a>
                  </div>

                  <div className="audience-card-decoration" />
                </article>
              )
            })}
          </div>
        </section>
      </main>
    </>
  )
}

export default Students
