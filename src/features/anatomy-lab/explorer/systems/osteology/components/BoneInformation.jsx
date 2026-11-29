
/* =========================================================
   NOTAGOODPHYSIO — ANATOMICAL INTELLIGENCE
   Reusable Bone Information Component
   Version 1.0.0
========================================================= */

import { useEffect, useState } from 'react'

import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Info,
  LoaderCircle,
  AlertCircle,
  GraduationCap,
  FileText,
  ShieldCheck,
  Clock3,
  RefreshCw,
} from 'lucide-react'

import {
  loadBoneContext,
} from '../data/boneRegistry.js'

import {
  BONE_INFORMATION_SECTIONS,
  getBoneSection,
  hasAnatomicalContent,
} from '../data/boneSchema.js'

/* =========================================================
   EXPLORATION MODE CONFIGURATION
========================================================= */

const modeSections = {
  explore: 'generalAnatomy',
  landmarks: 'landmarks',
  attachments: 'muscularAttachments',
  section: 'internalArchitecture',
  function: 'biomechanics',
  clinical: 'clinicalAnatomy',
  imaging: 'radiologicalAnatomy',
  quiz: 'learning',
}

/* =========================================================
   DISPLAY CONFIGURATION
========================================================= */

const reviewLabels = {
  draft: 'Draft content',
  'pending-review': 'Pending academic review',
  'in-review': 'Under academic review',
  verified: 'Academically verified',
  'revision-required': 'Revision required',
}

const hiddenFields = new Set([
  'id',
  'schemaVersion',
  'geometry',
  'referenceIds',
  'reviewStatus',
  'registrationStatus',
  'relatedStructureId',
  'relatedStructureIds',
  'targetStructureIds',
  'targetLandmarkIds',
  'sourceStructureId',
  'targetStructureId',
  'landmarkIds',
  'surfaceIds',
  'attachmentIds',
  'articularSurfaceIds',
  'articulatingBoneIds',
  'supportingStructureIds',
  'affectedLandmarkIds',
  'geometryAssetIds',
  'jointId',
  'correctAnswer',
  'explanation',
  'assessmentQuestions',
  'identificationTasks',
  'flashcards',
  'vivaQuestions',
  'name',
  'title',
])

const styles = {
  stack: {
    display: 'grid',
    gap: '12px',
    minWidth: 0,
  },

  card: {
    padding: '12px',
    border: '1px solid rgba(112,81,141,0.16)',
    borderRadius: '10px',
    background: 'rgba(112,81,141,0.035)',
    minWidth: 0,
    overflowWrap: 'anywhere',
  },

  heading: {
    margin: '0 0 7px',
    color: 'inherit',
    fontSize: '13px',
    fontWeight: 650,
    lineHeight: 1.5,
  },

  paragraph: {
    margin: '0 0 7px',
    fontSize: '12px',
    lineHeight: 1.75,
    overflowWrap: 'anywhere',
  },

  label: {
    display: 'block',
    marginBottom: '5px',
    fontSize: '10px',
    fontWeight: 650,
    letterSpacing: '0.04em',
    color: '#70518D',
    textTransform: 'uppercase',
  },

  list: {
    margin: '4px 0 8px',
    paddingInlineStart: '18px',
    fontSize: '12px',
    lineHeight: 1.8,
  },

  muted: {
    fontSize: '11px',
    lineHeight: 1.65,
    opacity: 0.75,
  },

  button: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '7px',
    padding: '9px 12px',
    minHeight: '40px',
    border: '1px solid rgba(112,81,141,0.25)',
    borderRadius: '8px',
    background: '#70518D',
    color: '#FFFFFF',
    fontSize: '12px',
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
}

/* =========================================================
   DISPLAY UTILITIES
========================================================= */

function formatLabel(value = '') {
  const result = String(value)
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[-_]/g, ' ')
    .trim()

  return result.charAt(0).toUpperCase() + result.slice(1)
}

function formatValue(value) {
  if (typeof value === 'boolean') {
    return value ? 'Yes' : 'No'
  }

  if (typeof value === 'number') {
    return String(value)
  }

  return String(value ?? '')
}

function isDisplayable(value) {
  if (value === null || value === undefined) {
    return false
  }

  if (typeof value === 'string') {
    return value.trim().length > 0
  }

  if (typeof value === 'number') {
    return Number.isFinite(value)
  }

  if (typeof value === 'boolean') {
    return true
  }

  if (Array.isArray(value)) {
    return value.some(isDisplayable)
  }

  if (typeof value === 'object') {
    return Object.entries(value).some(
      ([key, item]) =>
        !hiddenFields.has(key) &&
        isDisplayable(item)
    ) || Boolean(value.name || value.title)
  }

  return false
}

function getReviewLabel(status) {
  return reviewLabels[status] || 'Review pending'
}

/* =========================================================
   STATUS MESSAGE
========================================================= */

function StatusMessage({
  icon: Icon = Info,
  title,
  children,
  action,
}) {
  return (
    <div
      role="status"
      style={{
        ...styles.card,
        display: 'grid',
        gap: '8px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <Icon
          size={17}
          color="#70518D"
          strokeWidth={1.7}
        />

        <strong style={{ fontSize: '12px' }}>
          {title}
        </strong>
      </div>

      {children && (
        <div style={styles.paragraph}>
          {children}
        </div>
      )}

      {action}
    </div>
  )
}

/* =========================================================
   ACADEMIC REVIEW INDICATOR
========================================================= */

function ReviewIndicator({ status }) {
  const verified = status === 'verified'
  const Icon = verified ? ShieldCheck : Clock3

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '5px',
        fontSize: '10px',
        fontWeight: 600,
        lineHeight: 1.5,
        color: verified ? '#28754D' : '#70518D',
      }}
    >
      <Icon size={13} />
      {getReviewLabel(status)}
    </span>
  )
}

/* =========================================================
   REFERENCE IDENTIFIERS
========================================================= */

function ReferenceIdentifiers({
  referenceIds = [],
  references = [],
}) {
  if (!referenceIds.length) {
    return null
  }

  const matched = referenceIds
    .map(id =>
      references.find(reference => reference.id === id)
    )
    .filter(Boolean)

  if (!matched.length) {
    return null
  }

  return (
    <div
      style={{
        ...styles.muted,
        marginTop: '8px',
        paddingTop: '7px',
        borderTop:
          '1px solid rgba(112,81,141,0.12)',
      }}
    >
      Reference catalogue:{' '}
      {matched.map(reference =>
        reference.title
      ).join(' · ')}
    </div>
  )
}

/* =========================================================
   RECURSIVE ANATOMICAL CONTENT RENDERER

   Supports structured objects, arrays, text,
   numerical values and nested anatomical records.
========================================================= */

function ContentValue({
  value,
  references = [],
}) {
  if (!isDisplayable(value)) {
    return null
  }

  if (
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
  ) {
    return (
      <p style={styles.paragraph}>
        {formatValue(value)}
      </p>
    )
  }

  if (Array.isArray(value)) {
    const items = value.filter(isDisplayable)

    if (!items.length) {
      return null
    }

    const primitiveItems = items.every(
      item =>
        typeof item === 'string' ||
        typeof item === 'number' ||
        typeof item === 'boolean'
    )

    if (primitiveItems) {
      return (
        <ul style={styles.list}>
          {items.map((item, index) => (
            <li key={index}>
              {formatValue(item)}
            </li>
          ))}
        </ul>
      )
    }

    return (
      <div style={styles.stack}>
        {items.map((item, index) => (
          <div
            key={item?.id || index}
            style={styles.card}
          >
            <ContentValue
              value={item}
              references={references}
            />
          </div>
        ))}
      </div>
    )
  }

  if (typeof value === 'object') {
    const title = value.name || value.title

    const entries = Object.entries(value)
      .filter(([key, item]) =>
        !hiddenFields.has(key) &&
        isDisplayable(item)
      )

    return (
      <div style={{ minWidth: 0 }}>
        {title && (
          <h4 style={styles.heading}>
            {title}
          </h4>
        )}

        {entries.map(([key, item]) => (
          <div
            key={key}
            style={{ marginBottom: '9px' }}
          >
            <span style={styles.label}>
              {formatLabel(key)}
            </span>

            <ContentValue
              value={item}
              references={references}
            />
          </div>
        ))}

        {value.reviewStatus && (
          <ReviewIndicator
            status={value.reviewStatus}
          />
        )}

        <ReferenceIdentifiers
          referenceIds={value.referenceIds}
          references={references}
        />
      </div>
    )
  }

  return null
}

/* =========================================================
   LANDMARK INFORMATION
========================================================= */

function LandmarkCard({
  landmark,
  record,
}) {
  const attachments = [
    ...(record.muscularAttachments || []),
    ...(record.ligamentousAttachments || []),
    ...(record.capsularAttachments || []),
    ...(record.otherAttachments || []),
  ].filter(attachment =>
    attachment.landmarkIds?.includes(landmark.id)
  )

  return (
    <div style={styles.card}>
      <span style={styles.label}>
        {landmark.region || 'Anatomical landmark'}
      </span>

      <h4 style={styles.heading}>
        {landmark.name}
      </h4>

      {landmark.latinName && (
        <p style={styles.muted}>
          {landmark.latinName}
        </p>
      )}

      {landmark.type && (
        <p style={styles.muted}>
          {formatLabel(landmark.type)}
        </p>
      )}

      <ContentValue
        value={landmark.description}
      />

      {landmark.anatomicalLocation && (
        <>
          <span style={styles.label}>
            Anatomical location
          </span>

          <ContentValue
            value={landmark.anatomicalLocation}
          />
        </>
      )}

      {landmark.identification && (
        <>
          <span style={styles.label}>
            Identification
          </span>

          <ContentValue
            value={landmark.identification}
          />
        </>
      )}

      {landmark.function && (
        <>
          <span style={styles.label}>
            Function
          </span>

          <ContentValue
            value={landmark.function}
          />
        </>
      )}

      {landmark.palpation && (
        <>
          <span style={styles.label}>
            Palpation
          </span>

          <ContentValue
            value={landmark.palpation}
          />
        </>
      )}

      {attachments.length > 0 && (
        <>
          <span style={styles.label}>
            Associated attachments
          </span>

          <ul style={styles.list}>
            {attachments.map(attachment => (
              <li key={attachment.id}>
                {attachment.name}
                {' — '}
                {formatLabel(attachment.type)}
              </li>
            ))}
          </ul>
        </>
      )}

      {landmark.clinicalSignificance && (
        <>
          <span style={styles.label}>
            Clinical significance
          </span>

          <ContentValue
            value={landmark.clinicalSignificance}
          />
        </>
      )}

      <ReviewIndicator
        status={landmark.reviewStatus}
      />

      <ReferenceIdentifiers
        referenceIds={landmark.referenceIds}
        references={record.references}
      />
    </div>
  )
}

function LandmarksContent({ record }) {
  const landmarks = record.landmarks || []

  const grouped = landmarks.reduce(
    (groups, landmark) => {
      const region =
        landmark.region || 'Other landmarks'

      if (!groups[region]) {
        groups[region] = []
      }

      groups[region].push(landmark)

      return groups
    },
    {}
  )

  return (
    <div style={styles.stack}>
      <StatusMessage title="Landmark geometry">
        Anatomical descriptions are available.
        Interactive 3D landmark selection requires
        verified geometry registration.
      </StatusMessage>

      <p style={styles.paragraph}>
        {landmarks.length} anatomical landmarks
      </p>

      {Object.entries(grouped).map(
        ([region, items]) => (
          <div
            key={region}
            style={styles.stack}
          >
            <h4 style={styles.heading}>
              {region} ({items.length})
            </h4>

            {items.map(landmark => (
              <LandmarkCard
                key={landmark.id}
                landmark={landmark}
                record={record}
              />
            ))}
          </div>
        )
      )}
    </div>
  )
}

/* =========================================================
   ATTACHMENT INFORMATION
========================================================= */

function AttachmentsContent({
  attachments,
  record,
}) {
  return (
    <div style={styles.stack}>
      <p style={styles.paragraph}>
        {attachments.length} documented attachments
      </p>

      {attachments.map(attachment => {
        const landmarks = (
          attachment.landmarkIds || []
        )
          .map(id =>
            record.landmarks.find(
              landmark => landmark.id === id
            )
          )
          .filter(Boolean)

        return (
          <div
            key={attachment.id}
            style={styles.card}
          >
            <span style={styles.label}>
              {formatLabel(attachment.type)}
            </span>

            <h4 style={styles.heading}>
              {attachment.name}
            </h4>

            {attachment.boneRegion && (
              <p style={styles.muted}>
                {attachment.boneRegion}
              </p>
            )}

            <ContentValue
              value={
                attachment.attachmentDescription
              }
            />

            {landmarks.length > 0 && (
              <>
                <span style={styles.label}>
                  Anatomical landmarks
                </span>

                <ul style={styles.list}>
                  {landmarks.map(landmark => (
                    <li key={landmark.id}>
                      {landmark.name}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {attachment.functionalSignificance && (
              <>
                <span style={styles.label}>
                  Functional significance
                </span>

                <ContentValue
                  value={
                    attachment.functionalSignificance
                  }
                />
              </>
            )}

            {attachment.clinicalSignificance && (
              <>
                <span style={styles.label}>
                  Clinical significance
                </span>

                <ContentValue
                  value={
                    attachment.clinicalSignificance
                  }
                />
              </>
            )}

            <ReviewIndicator
              status={attachment.reviewStatus}
            />

            <ReferenceIdentifiers
              referenceIds={
                attachment.referenceIds
              }
              references={record.references}
            />
          </div>
        )
      })}

      <p style={styles.muted}>
        Attachment footprints are not yet
        registered on the 3D model.
      </p>
    </div>
  )
}

/* =========================================================
   INTERACTIVE FLASHCARD
========================================================= */

function Flashcard({ card }) {
  const [revealed, setRevealed] = useState(false)

  return (
    <div style={styles.card}>
      <span style={styles.label}>
        Flashcard
      </span>

      <p style={styles.paragraph}>
        {card.question}
      </p>

      <button
        type="button"
        style={styles.button}
        aria-expanded={revealed}
        onClick={() =>
          setRevealed(previous => !previous)
        }
      >
        {revealed
          ? 'Hide answer'
          : 'Reveal answer'}
      </button>

      {revealed && (
        <div
          style={{
            ...styles.paragraph,
            marginTop: '10px',
          }}
        >
          <strong>{card.answer}</strong>
        </div>
      )}
    </div>
  )
}

/* =========================================================
   INTERACTIVE ASSESSMENT QUESTION
========================================================= */

function AssessmentQuestion({
  question,
  index,
}) {
  const [selected, setSelected] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  const correct =
    selected === question.correctAnswer

  return (
    <div style={styles.card}>
      <span style={styles.label}>
        Question {index + 1}
      </span>

      <h4 style={styles.heading}>
        {question.question}
      </h4>

      <div
        role="group"
        aria-label={`Question ${index + 1} options`}
        style={{
          display: 'grid',
          gap: '6px',
          marginBottom: '10px',
        }}
      >
        {(question.options || []).map(
          (option, optionIndex) => {
            const isSelected =
              selected === option

            const isCorrect =
              submitted &&
              option === question.correctAnswer

            const isIncorrect =
              submitted &&
              isSelected &&
              !isCorrect

            return (
              <button
                key={optionIndex}
                type="button"
                disabled={submitted}
                aria-pressed={isSelected}
                onClick={() => setSelected(option)}
                style={{
                  minHeight: '40px',
                  padding: '9px 10px',
                  textAlign: 'left',
                  fontFamily: 'inherit',
                  fontSize: '12px',
                  lineHeight: 1.5,
                  borderRadius: '7px',
                  border: `1px solid ${
                    isCorrect
                      ? '#39805B'
                      : isIncorrect
                        ? '#B65A5A'
                        : isSelected
                          ? '#70518D'
                          : 'rgba(112,81,141,0.2)'
                  }`,
                  background: isCorrect
                    ? '#E8F3EC'
                    : isIncorrect
                      ? '#F9EAEA'
                      : isSelected
                        ? '#EEE5F5'
                        : '#FAF8F4',
                  color: '#30213F',
                  cursor: submitted
                    ? 'default'
                    : 'pointer',
                }}
              >
                {String.fromCharCode(
                  65 + optionIndex
                )}
                . {option}
              </button>
            )
          }
        )}
      </div>

      {!submitted ? (
        <button
          type="button"
          disabled={selected === null}
          onClick={() => setSubmitted(true)}
          style={{
            ...styles.button,
            opacity: selected === null ? 0.5 : 1,
            cursor: selected === null
              ? 'not-allowed'
              : 'pointer',
          }}
        >
          Check answer
        </button>
      ) : (
        <div
          role="status"
          style={{ display: 'grid', gap: '8px' }}
        >
          <strong
            style={{
              fontSize: '12px',
              color: correct
                ? '#28754D'
                : '#A34242',
            }}
          >
            {correct
              ? 'Correct answer'
              : 'Incorrect answer'}
          </strong>

          <p style={styles.paragraph}>
            Correct answer: {question.correctAnswer}
          </p>

          <ContentValue
            value={question.explanation}
          />

          <button
            type="button"
            style={styles.button}
            onClick={() => {
              setSelected(null)
              setSubmitted(false)
            }}
          >
            <RefreshCw size={13} />
            Try again
          </button>
        </div>
      )}
    </div>
  )
}

/* =========================================================
   LEARNING AND ASSESSMENT CONTENT
========================================================= */

function LearningContent({ record }) {
  const learning = record.learning || {}

  const identificationTasks = (
    learning.identificationTasks || []
  ).map(id =>
    record.landmarks.find(
      landmark => landmark.id === id
    )?.name || formatLabel(id)
  )

  return (
    <div style={styles.stack}>
      <StatusMessage
        icon={GraduationCap}
        title="Learning and assessment"
      >
        Study anatomical concepts, practise
        identification and test your knowledge.
        Academic review is pending.
      </StatusMessage>

      {learning.objectives?.length > 0 && (
        <div style={styles.card}>
          <h4 style={styles.heading}>
            Learning objectives
          </h4>

          <ContentValue
            value={learning.objectives}
          />
        </div>
      )}

      {learning.keyPoints?.length > 0 && (
        <div style={styles.card}>
          <h4 style={styles.heading}>
            High-yield key points
          </h4>

          <ContentValue
            value={learning.keyPoints}
          />
        </div>
      )}

      {identificationTasks.length > 0 && (
        <div style={styles.card}>
          <h4 style={styles.heading}>
            Identification tasks
          </h4>

          <ContentValue
            value={identificationTasks}
          />
        </div>
      )}

      {learning.vivaQuestions?.length > 0 && (
        <div style={styles.card}>
          <h4 style={styles.heading}>
            Viva questions
          </h4>

          <ContentValue
            value={learning.vivaQuestions}
          />
        </div>
      )}

      {learning.flashcards?.length > 0 && (
        <div style={styles.stack}>
          <h4 style={styles.heading}>
            Flashcards
          </h4>

          {learning.flashcards.map(
            (card, index) => (
              <Flashcard
                key={card.id || index}
                card={card}
              />
            )
          )}
        </div>
      )}

      {learning.assessmentQuestions?.length > 0 && (
        <div style={styles.stack}>
          <h4 style={styles.heading}>
            Multiple-choice questions
          </h4>

          {learning.assessmentQuestions.map(
            (question, index) => (
              <AssessmentQuestion
                key={question.id || index}
                question={question}
                index={index}
              />
            )
          )}
        </div>
      )}
    </div>
  )
}

/* =========================================================
   ACADEMIC REFERENCES
========================================================= */

function ReferencesContent({ references }) {
  return (
    <div style={styles.stack}>
      <StatusMessage
        icon={FileText}
        title="Academic reference catalogue"
      >
        Bibliographic entries are provided for
        subsequent academic verification.
        Edition and page-level citations may
        still require confirmation.
      </StatusMessage>

      {references.map((reference, index) => (
        <div
          key={reference.id || index}
          style={styles.card}
        >
          <span style={styles.label}>
            Reference {index + 1}
          </span>

          <h4 style={styles.heading}>
            {reference.title}
          </h4>

          {reference.authors?.length > 0 && (
            <p style={styles.paragraph}>
              {reference.authors.join(', ')}
            </p>
          )}

          {[
            ['Edition', reference.edition],
            ['Publisher', reference.publisher],
            ['Year', reference.year],
            ['Chapter', reference.chapter],
            ['Pages', reference.pages],
            ['ISBN', reference.isbn],
            ['DOI', reference.doi],
          ].map(([label, value]) =>
            isDisplayable(value) ? (
              <p
                key={label}
                style={styles.paragraph}
              >
                <strong>{label}:</strong>{' '}
                {value}
              </p>
            ) : null
          )}

          {reference.url &&
            /^https?:\/\//i.test(reference.url) && (
              <a
                href={reference.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: '#70518D',
                  fontSize: '12px',
                }}
              >
                View reference
              </a>
            )}

          {reference.notes && (
            <p style={styles.muted}>
              {reference.notes}
            </p>
          )}
        </div>
      ))}
    </div>
  )
}

/* =========================================================
   SECTION CONTENT ROUTER
========================================================= */

function SectionContent({
  sectionId,
  record,
}) {
  const value = getBoneSection(
    record,
    sectionId
  )

  if (!hasAnatomicalContent(value)) {
    return (
      <StatusMessage title="Content in development">
        Academic information for this section
        has not yet been added.
      </StatusMessage>
    )
  }

  switch (sectionId) {
    case 'landmarks':
      return (
        <LandmarksContent record={record} />
      )

    case 'muscularAttachments':
    case 'ligamentousAttachments':
    case 'capsularAttachments':
      return (
        <AttachmentsContent
          attachments={value}
          record={record}
        />
      )

    case 'learning':
      return (
        <LearningContent record={record} />
      )

    case 'references':
      return (
        <ReferencesContent references={value} />
      )

    default:
      return (
        <div style={styles.stack}>
          <ContentValue
            value={value}
            references={record.references}
          />

          {sectionId === 'internalArchitecture' &&
            !value.sectionAssets?.length && (
              <StatusMessage
                title="Sectional geometry pending"
              >
                Internal anatomical descriptions
                are available. Interactive
                sectional models have not yet
                been integrated.
              </StatusMessage>
            )}

          {sectionId === 'radiologicalAnatomy' &&
            !value.imagingRecords?.length && (
              <StatusMessage
                title="Imaging assets pending"
              >
                Radiological descriptions are
                available. Verified radiographs,
                CT and MRI assets have not yet
                been integrated.
              </StatusMessage>
            )}

          {sectionId === 'morphometry' && (
            <p style={styles.muted}>
              Numerical descriptions are not
              measurements calculated from the
              current 3D model.
            </p>
          )}

          {sectionId === 'clinicalAnatomy' && (
            <StatusMessage
              title="Educational clinical content"
            >
              This material is intended for
              anatomical education and does not
              replace individual clinical
              assessment.
            </StatusMessage>
          )}
        </div>
      )
  }
}

/* =========================================================
   ACADEMIC RECORD SUMMARY
========================================================= */

function RecordSummary({
  record,
  coverage,
}) {
  const populated =
    coverage?.populatedSections || 0

  const total =
    coverage?.totalSections ||
    BONE_INFORMATION_SECTIONS.length

  const percentage = total
    ? Math.round((populated / total) * 100)
    : 0

  return (
    <div style={styles.card}>
      <span style={styles.label}>
        Academic record
      </span>

      <h4 style={styles.heading}>
        {record.identity.name}
      </h4>

      <p style={styles.paragraph}>
        {[
          record.identity.boneType
            ? `${formatLabel(
                record.identity.boneType
              )} bone`
            : null,
          record.identity.division
            ? formatLabel(
                record.identity.division
              )
            : null,
          record.identity.region,
        ].filter(Boolean).join(' · ')}
      </p>

      <ReviewIndicator
        status={record.metadata?.reviewStatus}
      />

      {record.summary && (
        <p
          style={{
            ...styles.paragraph,
            marginTop: '10px',
          }}
        >
          {record.summary}
        </p>
      )}

      <div
        style={{
          marginTop: '12px',
          display: 'grid',
          gap: '6px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '8px',
            fontSize: '11px',
          }}
        >
          <span>Content availability</span>
          <strong>
            {populated}/{total} sections
          </strong>
        </div>

        <div
          role="progressbar"
          aria-label="Academic content availability"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percentage}
          style={{
            height: '6px',
            background: '#E5DDEA',
            borderRadius: '10px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${percentage}%`,
              background: '#70518D',
              borderRadius: '10px',
            }}
          />
        </div>

        <p style={styles.muted}>
          Verified sections:{' '}
          {coverage?.verifiedSections || 0}/{total}.
          Content availability does not indicate
          scientific verification.
        </p>
      </div>
    </div>
  )
}

/* =========================================================
   MAIN BONE INFORMATION COMPONENT
========================================================= */

function BoneInformation({
  boneId,
  activeMode = 'explore',
}) {
  const [request, setRequest] = useState({
    boneId: null,
    status: 'idle',
    context: null,
    error: null,
  })

  const [retryKey, setRetryKey] = useState(0)

  const [expandedSection, setExpandedSection] =
    useState(
      modeSections[activeMode] ||
      'generalAnatomy'
    )

  /* Synchronise the active exploration mode */

  useEffect(() => {
    setExpandedSection(
      modeSections[activeMode] ||
      'generalAnatomy'
    )
  }, [activeMode, boneId])

  /* Load academic content for the selected bone */

  useEffect(() => {
    let cancelled = false

    if (!boneId) {
      setRequest({
        boneId: null,
        status: 'idle',
        context: null,
        error: null,
      })

      return
    }

    setRequest({
      boneId,
      status: 'loading',
      context: null,
      error: null,
    })

    async function loadInformation() {
      try {
        const context =
          await loadBoneContext(boneId)

        if (cancelled) return

        const available = Boolean(
          context?.contentAvailable &&
          context?.record
        )

        setRequest({
          boneId,
          status: available
            ? 'ready'
            : 'unavailable',
          context,
          error: null,
        })
      } catch (error) {
        if (cancelled) return

        console.error(
          'Anatomical record loading failed:',
          boneId,
          error
        )

        setRequest({
          boneId,
          status: 'error',
          context: null,
          error,
        })
      }
    }

    loadInformation()

    return () => {
      cancelled = true
    }
  }, [boneId, retryKey])

  /* Prevent stale content during rapid selection */

  if (!boneId) {
    return (
      <StatusMessage title="Select an individual bone">
        Choose a standard skeletal structure
        to explore its academic information.
      </StatusMessage>
    )
  }

  if (
    request.boneId !== boneId ||
    request.status === 'loading' ||
    request.status === 'idle'
  ) {
    return (
      <StatusMessage
        icon={LoaderCircle}
        title="Loading anatomical information"
      >
        Retrieving the selected anatomical record.
      </StatusMessage>
    )
  }

  if (request.status === 'error') {
    return (
      <StatusMessage
        icon={AlertCircle}
        title="Unable to load academic information"
        action={
          <button
            type="button"
            style={styles.button}
            onClick={() =>
              setRetryKey(previous => previous + 1)
            }
          >
            <RefreshCw size={14} />
            Retry
          </button>
        }
      >
        The anatomical record could not be loaded.
        Please retry. Existing 3D exploration
        remains independent of this information
        panel.
      </StatusMessage>
    )
  }

  if (request.status === 'unavailable') {
    return (
      <div style={styles.stack}>
        <StatusMessage
          icon={BookOpen}
          title="Academic record in development"
        >
          This bone is registered in the skeletal
          atlas. Its detailed academic record
          has not yet been made available.
        </StatusMessage>

        <div className="ost-information-sections">
          {BONE_INFORMATION_SECTIONS.map(section => {
            const isExpanded =
              expandedSection === section.id

            return (
              <div
                key={section.id}
                className={`ost-information-section ${
                  isExpanded ? 'is-expanded' : ''
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setExpandedSection(
                      isExpanded
                        ? null
                        : section.id
                    )
                  }
                >
                  <span>{section.label}</span>

                  {isExpanded
                    ? <ChevronDown size={15} />
                    : <ChevronRight size={15} />}
                </button>

                {isExpanded && (
                  <div className="ost-information-content">
                    <p style={styles.paragraph}>
                      Content has not yet been
                      added to this section.
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  const record = request.context.record
  const coverage = request.context.coverage

  return (
    <div
      style={styles.stack}
      key={boneId}
    >
      <RecordSummary
        record={record}
        coverage={coverage}
      />

      <div className="ost-information-sections">
        {BONE_INFORMATION_SECTIONS.map(section => {
          const isExpanded =
            expandedSection === section.id

          const sectionCoverage =
            coverage?.sections?.find(
              item => item.id === section.id
            )

          return (
            <div
              key={section.id}
              className={`ost-information-section ${
                isExpanded ? 'is-expanded' : ''
              }`}
            >
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() =>
                  setExpandedSection(
                    isExpanded
                      ? null
                      : section.id
                  )
                }
              >
                <span>{section.label}</span>

                {isExpanded
                  ? <ChevronDown size={15} />
                  : <ChevronRight size={15} />}
              </button>

              {isExpanded && (
                <div className="ost-information-content">
                  <div
                    style={{
                      marginBottom: '12px',
                    }}
                  >
                    <ReviewIndicator
                      status={
                        sectionCoverage?.reviewStatus ||
                        record.metadata?.reviewStatus
                      }
                    />
                  </div>

                  <SectionContent
                    sectionId={section.id}
                    record={record}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {record.metadata?.limitations?.length > 0 && (
        <details style={styles.card}>
          <summary
            style={{
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Academic and technical limitations
          </summary>

          <div style={{ marginTop: '10px' }}>
            <ContentValue
              value={record.metadata.limitations}
            />
          </div>
        </details>
      )}

      <p style={styles.muted}>
        Content version:{' '}
        {record.metadata?.contentVersion || 'Draft'}
        {' · '}
        NOTAGOODPHYSIO Anatomical Intelligence
      </p>
    </div>
  )
}

export default BoneInformation

/* =========================================================
   END OF BONE INFORMATION COMPONENT
========================================================= */
