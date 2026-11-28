
import { useMemo, useState } from 'react'
import { Search, ArrowUpRight, BookOpen, X } from 'lucide-react'
import subjects from './subjects'
import './LearningResources.css'

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

function SubjectIllustration({ symbol }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }

  const illustrations = {
    anatomy: (
      <>
        <path d="M40 12 C31 12 27 20 29 28 L32 37 L27 55 L31 70 L37 70 L40 55 L43 70 L49 70 L53 55 L48 37 L51 28 C53 20 49 12 40 12Z" />
        <path d="M29 27 L18 37 L14 53 M51 27 L62 37 L66 53" />
        <path d="M40 13 V34 M33 39 L40 44 L47 39" />
      </>
    ),
    electrotherapy: (
      <>
        <rect x="13" y="20" width="54" height="40" rx="7" />
        <path d="M19 40 H27 L33 29 L41 51 L48 35 L54 40 H62" />
        <circle cx="24" cy="53" r="1.5" />
        <circle cx="56" cy="53" r="1.5" />
      </>
    ),
    exercise: (
      <>
        <path d="M15 40 H65 M20 30 V50 M27 25 V55 M53 25 V55 M60 30 V50" />
        <path d="M27 40 H53" />
      </>
    ),
    biomechanics: (
      <>
        <circle cx="40" cy="40" r="8" />
        <circle cx="18" cy="19" r="5" />
        <circle cx="62" cy="19" r="5" />
        <circle cx="18" cy="61" r="5" />
        <circle cx="62" cy="61" r="5" />
        <path d="M22 22 L34 34 M58 22 L46 34 M22 58 L34 46 M58 58 L46 46" />
      </>
    ),
    cardiopulmonary: (
      <>
        <path d="M40 63 C32 55 15 42 15 30 C15 17 31 15 40 29 C49 15 65 17 65 30 C65 42 48 55 40 63Z" />
        <path d="M12 41 H25 L32 32 L40 49 L48 35 L54 41 H68" />
      </>
    ),
    community: (
      <>
        <circle cx="40" cy="19" r="7" />
        <circle cx="19" cy="32" r="5" />
        <circle cx="61" cy="32" r="5" />
        <path d="M25 62 C25 48 31 40 40 40 C49 40 55 48 55 62 M8 60 C8 48 13 42 19 42 C23 42 26 44 28 48 M52 48 C54 44 57 42 61 42 C67 42 72 48 72 60" />
      </>
    ),
    computer: (
      <>
        <rect x="13" y="16" width="54" height="38" rx="4" />
        <path d="M34 54 L31 64 H49 L46 54 M24 64 H56" />
        <path d="M23 28 H57 M23 36 H44 M23 44 H51" />
      </>
    ),
    environment: (
      <>
        <path d="M40 65 V34 M40 43 C21 43 18 29 19 18 C33 18 43 25 40 43Z M40 51 C58 51 64 39 61 27 C48 27 38 35 40 51Z" />
        <path d="M13 65 H67" />
      </>
    ),
    foundation: (
      <>
        <path d="M15 59 H65 M20 59 V43 H60 V59 M27 43 V30 H53 V43 M34 30 V20 H46 V30" />
        <path d="M32 51 H48 M32 36 H48" />
      </>
    ),
    medicine: (
      <>
        <path d="M40 14 V66 M14 40 H66" />
        <rect x="27" y="27" width="26" height="26" rx="5" transform="rotate(45 40 40)" />
      </>
    ),
    psychology: (
      <>
        <path d="M40 15 C25 15 17 27 20 41 C22 51 31 56 40 56 C49 56 58 51 60 41 C63 27 55 15 40 15Z" />
        <path d="M40 18 V56 M40 28 C30 24 27 32 33 36 M40 44 C49 39 53 47 46 52" />
        <path d="M34 66 H46" />
      </>
    ),
    surgery: (
      <>
        <path d="M24 19 L56 51 M50 15 L61 26 L29 58 L18 47Z" />
        <path d="M18 47 L13 64 L29 58 M48 23 L55 16" />
        <path d="M54 51 L63 60" />
      </>
    ),
    neurology: (
      <>
        <path d="M40 12 C29 12 23 20 25 30 C15 37 21 50 30 51 C29 62 40 66 46 59 C57 63 64 53 57 45 C65 34 56 24 50 24 C51 16 46 12 40 12Z" />
        <path d="M40 15 V60 M29 27 L40 33 L51 26 M27 44 L40 41 L55 47" />
      </>
    ),
    administration: (
      <>
        <path d="M15 27 H65 V63 H15Z M25 27 V18 H55 V27" />
        <path d="M40 36 V54 M31 45 H49" />
        <path d="M22 63 V68 M58 63 V68" />
      </>
    ),
    orthopaedics: (
      <>
        <path d="M32 12 C23 17 26 28 33 34 L35 44 C28 51 26 59 32 67 M48 12 C57 17 54 28 47 34 L45 44 C52 51 54 59 48 67" />
        <path d="M33 34 L47 34 M35 44 L45 44" />
        <circle cx="40" cy="39" r="7" />
      </>
    ),
    sports: (
      <>
        <circle cx="40" cy="40" r="25" />
        <path d="M40 15 C31 26 31 54 40 65 M40 15 C49 26 49 54 40 65 M16 32 C29 38 51 38 64 32 M16 48 C29 42 51 42 64 48" />
      </>
    ),
    pathology: (
      <>
        <circle cx="40" cy="40" r="25" />
        <circle cx="31" cy="31" r="5" />
        <circle cx="49" cy="34" r="4" />
        <circle cx="37" cy="48" r="7" />
        <circle cx="52" cy="52" r="3" />
      </>
    ),
    pharmacology: (
      <>
        <path d="M24 52 C18 46 18 37 24 31 L32 23 C38 17 47 17 53 23 C59 29 59 38 53 44 L45 52 C39 58 30 58 24 52Z" />
        <path d="M31 24 L52 45" />
      </>
    ),
    physiology: (
      <>
        <path d="M14 40 H25 L32 25 L42 55 L50 34 L56 40 H67" />
        <circle cx="40" cy="40" r="27" />
      </>
    ),
    clinical: (
      <>
        <path d="M40 14 V66 M14 40 H66" />
        <circle cx="40" cy="40" r="25" />
        <path d="M32 32 L48 48 M48 32 L32 48" />
      </>
    ),
    prosthetics: (
      <>
        <path d="M31 13 H49 L46 35 L52 49 L47 66 H33 L28 49 L34 35Z" />
        <path d="M31 24 H49 M29 46 H51 M34 56 H46" />
      </>
    ),
    radiology: (
      <>
        <circle cx="40" cy="40" r="26" />
        <circle cx="40" cy="40" r="16" />
        <path d="M40 14 V66 M14 40 H66 M22 22 L58 58 M58 22 L22 58" />
      </>
    ),
    research: (
      <>
        <path d="M23 15 H57 M30 15 V34 L18 58 Q16 65 25 65 H55 Q64 65 62 58 L50 34 V15" />
        <path d="M25 50 H55 M31 42 H49" />
        <circle cx="35" cy="56" r="2" />
        <circle cx="47" cy="59" r="2" />
      </>
    ),
    sociology: (
      <>
        <circle cx="40" cy="22" r="7" />
        <circle cx="20" cy="43" r="6" />
        <circle cx="60" cy="43" r="6" />
        <path d="M25 66 C25 53 31 44 40 44 C49 44 55 53 55 66 M5 66 C5 56 11 49 20 49 C25 49 29 52 31 56 M49 56 C51 52 55 49 60 49 C69 49 75 56 75 66" />
      </>
    ),
  }

  return (
    <svg
      viewBox="0 0 80 80"
      width="80"
      height="80"
      fill="none"
      aria-hidden="true"
      {...common}
    >
      {illustrations[symbol] || illustrations.anatomy}
    </svg>
  )
}

function LearningResources() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLetter, setSelectedLetter] = useState('All')

  const availableLetters = useMemo(
    () => [...new Set(subjects.map((subject) => subject.name[0].toUpperCase()))],
    []
  )

  const filteredSubjects = useMemo(() => {
    return subjects.filter((subject) => {
      const matchesSearch = subject.name
        .toLowerCase()
        .includes(searchTerm.trim().toLowerCase())

      const matchesLetter =
        selectedLetter === 'All' ||
        subject.name.toUpperCase().startsWith(selectedLetter)

      return matchesSearch && matchesLetter
    })
  }, [searchTerm, selectedLetter])

  const clearFilters = () => {
    setSearchTerm('')
    setSelectedLetter('All')
  }

  return (
    <section className="learning-resources-section" id="bpt-subjects">
      <div className="learning-resources-container">
        <div className="learning-heading">
          <span className="learning-eyebrow">
            THE STUDENT LIBRARY
          </span>

          <h2>
            Learn the science.
            <span>Master the practice.</span>
          </h2>

          <p>
            Explore your physiotherapy subjects through structured
            notes, interactive flashcards, MCQs and practical learning.
          </p>
        </div>

        <div className="learning-toolbar">
          <div className="learning-search">
            <Search size={19} />
            <input
              type="search"
              placeholder="Search your subjects..."
              value={searchTerm}
              onChange={(event) => {
                setSearchTerm(event.target.value)
                setSelectedLetter('All')
              }}
              aria-label="Search subjects"
            />

            {searchTerm && (
              <button
                type="button"
                className="learning-clear-search"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}
          </div>

          <div className="learning-count">
            <BookOpen size={17} />
            <span>{filteredSubjects.length} subjects</span>
          </div>
        </div>

        <nav className="learning-alphabet" aria-label="Filter subjects alphabetically">
          <button
            type="button"
            className={selectedLetter === 'All' ? 'active' : ''}
            onClick={() => setSelectedLetter('All')}
          >
            All
          </button>

          {alphabet.map((letter) => (
            <button
              type="button"
              key={letter}
              disabled={!availableLetters.includes(letter)}
              className={selectedLetter === letter ? 'active' : ''}
              onClick={() => setSelectedLetter(letter)}
              aria-label={`Show subjects beginning with ${letter}`}
            >
              {letter}
            </button>
          ))}
        </nav>

        <div className="learning-results-heading">
          <div>
            <span className="learning-results-label">
              {selectedLetter === 'All'
                ? 'EXPLORE ALL SUBJECTS'
                : `SUBJECTS BEGINNING WITH ${selectedLetter}`}
            </span>

            <h3>
              {searchTerm
                ? 'Search results'
                : selectedLetter === 'All'
                  ? 'Your BPT curriculum'
                  : selectedLetter}
            </h3>
          </div>

          {(searchTerm || selectedLetter !== 'All') && (
            <button
              type="button"
              className="learning-reset"
              onClick={clearFilters}
            >
              Clear filters
            </button>
          )}
        </div>

        {filteredSubjects.length > 0 ? (
          <div className="learning-subject-grid">
            {filteredSubjects.map((subject, index) => (
              <a
                href={`/subjects/${subject.id}`}
                className="learning-subject-card"
                key={subject.id}
                style={{ '--card-index': index }}
              >
                <div className="subject-card-top">
                  <span className="subject-card-number">
                    {String(subjects.indexOf(subject) + 1).padStart(2, '0')}
                  </span>

                  <span className="subject-card-arrow">
                    <ArrowUpRight size={19} />
                  </span>
                </div>

                <div className="subject-illustration">
                  <SubjectIllustration symbol={subject.symbol} />
                </div>

                <div className="subject-card-bottom">
                  <h4>{subject.name}</h4>
                  <span className="subject-card-action">
                    Explore subject
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="learning-empty-state">
            <Search size={30} />
            <h3>No subjects found</h3>
            <p>Try another subject name or clear your filters.</p>
            <button type="button" onClick={clearFilters}>
              Show all subjects
            </button>
          </div>
        )}

        <div className="learning-footer">
          <span>BUILT FOR PHYSIOTHERAPY STUDENTS</span>
          <span>LEARN · REVISE · PRACTISE</span>
        </div>
      </div>
    </section>
  )
}

export default LearningResources
