/* =========================================================
   NOTAGOODPHYSIO — ANATOMICAL INTELLIGENCE
   Reusable Bone Information Component
   Version 1.0.0
========================================================= */

import { createContext, useContext, useEffect, useRef, useState } from 'react'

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
  Search,
  X,
} from 'lucide-react'

import {
  loadBoneContext,
} from '../data/boneRegistry.js'

import {
  BONE_INFORMATION_SECTIONS,
  getBoneSection,
  hasAnatomicalContent,
} from '../data/boneSchema.js'

import { getImagingExamples } from '../data/imagingCatalog.js'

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
  draft: 'Academic draft',
  'pending-review': 'Awaiting academic review',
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
  return reviewLabels[status] || 'Review status not recorded'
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

// The record-level notice covers ordinary draft/pending item badges.
const AcademicReviewContext = createContext(null)

function isUnreviewedStatus(status) {
  return status === 'draft' || status === 'pending-review'
}

function shouldShowItemReview(status, recordStatus) {
  // Never hide a different review outcome or an unreviewed item in
  // a record that has been verified, reviewed or flagged for revision.
  return !(isUnreviewedStatus(recordStatus) && isUnreviewedStatus(status))
}

function AcademicReviewSummary({ record, coverage }) {
  const status = record.metadata?.reviewStatus
  const verifiedSections = coverage?.verifiedSections || 0
  const total = coverage?.totalSections || BONE_INFORMATION_SECTIONS.length
  const verified = status === 'verified'
  const needsRevision = status === 'revision-required'

  return (
    <details style={{
      ...styles.card,
      background: verified ? '#EDF7F0' : needsRevision ? '#FFF0F0' : '#F4EFF8',
      borderColor: verified ? '#C5E2CF' : needsRevision ? '#EAC4C4' : '#DCCBE9',
      color: verified ? '#28754D' : needsRevision ? '#A43C3C' : '#49345F',
      padding: '9px 12px',
    }}>
      <summary style={{
        fontSize: '12px', fontWeight: 650, cursor: 'pointer',
        minHeight: '30px', lineHeight: 1.6, paddingBlock: '4px',
        overflowWrap: 'anywhere',
      }}>
        {isUnreviewedStatus(status)
          ? 'Academic content · Review pending'
          : `Academic record · ${getReviewLabel(status)}`}
      </summary>
      <div style={{ marginTop: '8px', fontSize: '12px', lineHeight: 1.7 }}>
        <p style={styles.paragraph}>
          {isUnreviewedStatus(status)
            ? 'Educational content is available, but formal academic review has not been completed. Ordinary draft and pending-review entries share this notice.'
            : 'This is the record-level review status. Individual items and sections may have different review outcomes.'}
        </p>
        <p style={styles.paragraph}>
          <strong>{verifiedSections}/{total}</strong> sections academically verified.
          {' '}Content availability is not evidence of verification.
        </p>
        <p style={{ ...styles.paragraph, margin: 0 }}>
          3D geometry, landmark registration and imaging-source review are separate.
        </p>
      </div>
    </details>
  )
}

function ReviewIndicator({ status }) {
  const recordStatus = useContext(AcademicReviewContext)
  if (!shouldShowItemReview(status, recordStatus)) return null
  const verified = status === 'verified'
  const needsRevision = status === 'revision-required'
  const Icon = verified ? ShieldCheck : needsRevision ? AlertCircle : Clock3

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '5px',
        fontSize: '10px',
        fontWeight: 600,
        lineHeight: 1.5,
        color: verified ? '#28754D' : needsRevision ? '#A43C3C' : '#70518D',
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
  showCount = true,
  showGeometryNote = true,
  showLandmarkDetails = false,
}) {
  return (
    <div style={styles.stack}>
      {showCount && (
        <p style={styles.paragraph}>
          {attachments.length} documented attachments
        </p>
      )}

      {attachments.map(attachment => {
        const landmarks = (
          attachment.landmarkIds || []
        )
          .map(id =>
            (record.landmarks || []).find(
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

                {showLandmarkDetails ? (
                  <div style={{
                    display: 'grid',
                    gap: '6px',
                    marginBottom: '8px',
                  }}>
                    {landmarks.map(landmark => (
                      <details
                        key={landmark.id}
                        style={{
                          ...styles.card,
                          padding: '8px 10px',
                          background: '#FFFFFF',
                        }}
                      >
                        <summary style={{
                          minHeight: '30px',
                          paddingBlock: '6px',
                          color: '#49345F',
                          fontSize: '12px',
                          fontWeight: 600,
                          lineHeight: 1.5,
                          cursor: 'pointer',
                          overflowWrap: 'anywhere',
                        }}>
                          {landmark.name}
                        </summary>
                        <div style={{ marginTop: '8px' }}>
                          <ContentValue value={landmark.anatomicalLocation || landmark.description} />
                          {landmark.identification && (
                            <>
                              <span style={styles.label}>Identification</span>
                              <ContentValue value={landmark.identification} />
                            </>
                          )}
                          <ReviewIndicator status={landmark.reviewStatus} />
                        </div>
                      </details>
                    ))}
                  </div>
                ) : (
                  <ul style={styles.list}>
                    {landmarks.map(landmark => (
                      <li key={landmark.id}>{landmark.name}</li>
                    ))}
                  </ul>
                )}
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

      {showGeometryNote && (
        <p style={styles.muted}>
          Attachment footprints are not yet
          registered on the 3D model.
        </p>
      )}
    </div>
  )
}

/* =========================================================
   ATTACHMENT EXPLORER
   Read-only academic data; does not invent surface geometry.
========================================================= */

const attachmentCategories = [
  { id: 'muscularAttachments', label: 'Muscular' },
  { id: 'ligamentousAttachments', label: 'Ligamentous' },
  { id: 'capsularAttachments', label: 'Capsular' },
  { id: 'otherAttachments', label: 'Other attachments' },
]

function getAttachmentGroups(record) {
  return attachmentCategories.map(category => ({
    ...category,
    items: Array.isArray(record[category.id])
      ? record[category.id].filter(item => item && typeof item === 'object')
      : [],
  }))
}

function normalizeAttachmentSearch(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[-_]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function collectAttachmentSearchText(value) {
  if (Array.isArray(value)) {
    return value.map(collectAttachmentSearchText).join(' ')
  }

  if (value && typeof value === 'object') {
    return Object.values(value).map(collectAttachmentSearchText).join(' ')
  }

  return typeof value === 'string' ? value : ''
}

function matchesAttachment(attachment, record, query, categoryLabel) {
  const terms = normalizeAttachmentSearch(query).split(' ').filter(Boolean)
  if (!terms.length) return true

  const landmarkIds = Array.isArray(attachment.landmarkIds)
    ? attachment.landmarkIds
    : []

  const relatedLandmarkNames = (record.landmarks || [])
    .filter(landmark => landmarkIds.includes(landmark.id))
    .map(landmark => landmark.name)

  const searchable = normalizeAttachmentSearch(collectAttachmentSearchText([
    categoryLabel,
    attachment.name,
    attachment.type,
    attachment.boneRegion,
    attachment.attachmentDescription,
    attachment.functionalSignificance,
    attachment.clinicalSignificance,
    relatedLandmarkNames,
  ]))

  return terms.every(term => searchable.includes(term))
}

const attachmentControlStyle = {
  width: '100%',
  minWidth: 0,
  minHeight: '44px',
  boxSizing: 'border-box',
  padding: '8px 10px',
  border: '1px solid #DCCBE9',
  borderRadius: '8px',
  background: '#FFFFFF',
  color: '#49345F',
  fontSize: '16px',
  fontFamily: 'inherit',
}

function AttachmentExplorer({ record }) {
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')

  const groups = getAttachmentGroups(record)
  const total = groups.reduce((sum, group) => sum + group.items.length, 0)

  const visibleGroups = groups
    .filter(group => category === 'all' || group.id === category)
    .map(group => ({
      ...group,
      items: group.items.filter(item =>
        matchesAttachment(item, record, query, group.label)
      ),
    }))
    .filter(group => group.items.length > 0)

  const visibleCount = visibleGroups.reduce(
    (sum, group) => sum + group.items.length,
    0
  )

  function resetFilters() {
    setCategory('all')
    setQuery('')
  }

  return (
    <section
      aria-label="Anatomical attachment explorer"
      style={styles.stack}
    >
      <div style={{
        ...styles.card,
        background: '#F4EFF8',
        border: '1px solid #DCCBE9',
        display: 'grid',
        gap: '12px',
      }}>
        <div>
          <h4 style={{ ...styles.heading, color: '#49345F', fontSize: '16px' }}>
            Attachments
          </h4>
          <p style={{ ...styles.paragraph, color: '#49345F', marginBottom: 0 }}>
            {total} documented attachment{total === 1 ? '' : 's'}
            {record.identity?.name ? ` · ${record.identity.name}` : ''}
          </p>
        </div>

        <label style={{ display: 'grid', gap: '5px', minWidth: 0 }}>
          <span style={styles.label}>Attachment category</span>
          <select
            aria-label="Attachment category"
            value={category}
            onChange={event => setCategory(event.target.value)}
            style={attachmentControlStyle}
          >
            <option value="all">All ({total})</option>
            {groups.map(group => (
              <option key={group.id} value={group.id}>
                {group.label} ({group.items.length})
              </option>
            ))}
          </select>
        </label>

        <label style={{ display: 'grid', gap: '5px', minWidth: 0 }}>
          <span style={styles.label}>Search attachments</span>
          <div style={{ position: 'relative', minWidth: 0 }}>
            <Search
              aria-hidden="true"
              size={17}
              color="#70518D"
              style={{
                position: 'absolute',
                left: '11px',
                top: '13px',
                pointerEvents: 'none',
              }}
            />
            <input
              type="search"
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Name, region, landmark"
              style={{ ...attachmentControlStyle, paddingLeft: '36px' }}
              aria-label="Search attachments"
              autoComplete="off"
            />
          </div>
        </label>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '8px',
          color: '#49345F',
        }}>
          <span role="status" aria-live="polite" style={{ fontSize: '12px' }}>
            Showing {visibleCount} of {total}
          </span>
          {(category !== 'all' || query) && (
            <button
              type="button"
              onClick={resetFilters}
              style={{
                ...styles.button,
                minHeight: '44px',
                background: '#FFFFFF',
                color: '#49345F',
              }}
            >
              <X size={14} aria-hidden="true" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {total === 0 ? (
        <StatusMessage title="Attachment content in development">
          No academic attachment records are available for this bone yet.
        </StatusMessage>
      ) : visibleCount === 0 ? (
        <StatusMessage title="No matching attachments">
          Try a different search term or category.
        </StatusMessage>
      ) : (
        visibleGroups.map(group => (
          <div key={group.id} style={styles.stack}>
            <h4 style={{
              ...styles.heading,
              color: '#49345F',
              fontSize: '14px',
              marginBottom: 0,
            }}>
              {group.label} ({group.items.length})
            </h4>
            <AttachmentsContent
              attachments={group.items}
              record={record}
              showCount={false}
              showGeometryNote={false}
              showLandmarkDetails
            />
          </div>
        ))
      )}

      <StatusMessage title="3D attachment geometry">
        These records describe attachment sites. Opening an associated
        landmark reveals its academic information. Surface footprints
        are not yet mapped or anatomically verified for the 3D model.
      </StatusMessage>
    </section>
  )
}

/* =========================================================
   FUNCTION & BIOMECHANICS LAB
   Conceptual mechanical-loading demonstration. No geometry
   deformation, calculated forces or patient-level estimates.
========================================================= */

const mechanicalLoadModes = [
  {
    id: 'compression',
    label: 'Compression',
    description: 'Opposing axial forces push the shaft inward along its long axis.',
    diagramLabel: 'Diagram of a horizontal shaft with inward axial force arrows at both ends.',
  },
  {
    id: 'bending',
    label: 'Bending',
    description: 'A transverse load can bend a supported shaft. In this simplified example, opposite sides experience tensile and compressive stresses.',
    diagramLabel: 'A supported beam curves downward under a central downward load, with upward reactions at both supports.',
  },
  {
    id: 'shear',
    label: 'Shear',
    description: 'Forces acting parallel to a cross-sectional plane tend to make adjacent parts slide relative to one another.',
    diagramLabel: 'Two adjacent shaft segments have opposing vertical arrows parallel to the indicated cross-sectional plane.',
  },
  {
    id: 'torsion',
    label: 'Torsion',
    description: 'Opposing twisting moments act around the long axis of a shaft.',
    diagramLabel: 'A cylindrical shaft with opposing curved torque arrows at its ends, viewed along a common axis.',
  },
]

function drawLoadArrow(ctx, x1, y1, x2, y2, color = '#70518D') {
  const angle = Math.atan2(y2 - y1, x2 - x1)
  const head = 14
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.lineWidth = 4
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(x2, y2)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(x2, y2)
  ctx.lineTo(x2 - head * Math.cos(angle - Math.PI / 6), y2 - head * Math.sin(angle - Math.PI / 6))
  ctx.lineTo(x2 - head * Math.cos(angle + Math.PI / 6), y2 - head * Math.sin(angle + Math.PI / 6))
  ctx.closePath()
  ctx.fill()
}

function drawLoadText(ctx, text, x, y, color = '#49345F', size = 22) {
  ctx.fillStyle = color
  ctx.font = `600 ${size}px Arial, sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, x, y)
}

function drawShaft(ctx, x, y, w, h) {
  ctx.fillStyle = '#E8DDCA'
  ctx.strokeStyle = '#A28B76'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.rect(x, y, w, h)
  ctx.fill()
  ctx.stroke()
}

function drawLoadDemonstration(ctx, mode) {
  ctx.clearRect(0, 0, 540, 280)
  ctx.fillStyle = '#FAF8F4'
  ctx.fillRect(0, 0, 540, 280)
  ctx.strokeStyle = '#DCCBE9'
  ctx.setLineDash([6, 6])
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(25, 140)
  ctx.lineTo(515, 140)
  ctx.stroke()
  ctx.setLineDash([])

  switch (mode) {
    case 'compression':
      drawShaft(ctx, 126, 106, 288, 68)
      drawLoadArrow(ctx, 40, 140, 118, 140)
      drawLoadArrow(ctx, 500, 140, 422, 140)
      drawLoadText(ctx, 'Inward axial force', 270, 50)
      drawLoadText(ctx, 'Long axis', 270, 225, '#716578')
      break

    case 'bending': {
      // Three-point bending: central downward load, upward reactions
      // at two supports. The dashed line is the undeformed reference.
      ctx.beginPath()
      ctx.moveTo(94, 123)
      ctx.quadraticCurveTo(270, 224, 446, 123)
      ctx.lineWidth = 25
      ctx.lineCap = 'round'
      ctx.strokeStyle = '#A28B76'
      ctx.stroke()
      ctx.lineWidth = 20
      ctx.strokeStyle = '#E8DDCA'
      ctx.stroke()
      drawLoadArrow(ctx, 270, 38, 270, 153)
      drawLoadArrow(ctx, 94, 241, 94, 145)
      drawLoadArrow(ctx, 446, 241, 446, 145)
      drawLoadText(ctx, 'Transverse load', 270, 24, '#49345F', 22)
      drawLoadText(ctx, 'Support reactions', 270, 253, '#49345F', 22)
      break
    }

    case 'shear':
      drawShaft(ctx, 132, 100, 138, 66)
      drawShaft(ctx, 270, 114, 138, 66)
      ctx.strokeStyle = '#70518D'
      ctx.setLineDash([5, 5])
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(270, 56)
      ctx.lineTo(270, 224)
      ctx.stroke()
      ctx.setLineDash([])
      drawLoadArrow(ctx, 230, 213, 230, 173)
      drawLoadArrow(ctx, 310, 63, 310, 107)
      drawLoadText(ctx, 'Opposing parallel forces', 270, 32, '#49345F', 22)
      drawLoadText(ctx, 'Cross-sectional plane', 270, 250, '#49345F', 22)
      break

    case 'torsion': {
      // Cylinder and end-on rotation indicators: schematic only.
      drawShaft(ctx, 150, 108, 240, 64)
      ctx.fillStyle = '#F3ECE1'
      ctx.strokeStyle = '#A28B76'
      ctx.lineWidth = 2
      for (const x of [150, 390]) {
        ctx.beginPath()
        ctx.ellipse(x, 140, 13, 32, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()
      }
      const drawTorque = (x, sign) => {
        const rx = 32, ry = 62
        const start = -Math.PI / 2
        const end = start + sign * Math.PI * 1.45
        ctx.strokeStyle = '#70518D'
        ctx.lineWidth = 4
        ctx.beginPath()
        ctx.ellipse(x, 140, rx, ry, 0, start, end, sign < 0)
        ctx.stroke()
        const e = [x + rx * Math.cos(end), 140 + ry * Math.sin(end)]
        const dx = -rx * Math.sin(end) * sign
        const dy = ry * Math.cos(end) * sign
        const d = Math.hypot(dx, dy)
        drawLoadArrow(ctx, e[0] - dx / d * 12, e[1] - dy / d * 12, e[0], e[1])
      }
      drawTorque(150, 1)
      drawTorque(390, -1)
      drawLoadText(ctx, 'Opposing twisting moments', 270, 38, '#49345F', 22)
      drawLoadText(ctx, 'Long axis', 270, 252, '#49345F', 22)
      break
    }

    default:
      break
  }
}

function MechanicalLoadingLab() {
  const [activeLoad, setActiveLoad] = useState('compression')
  const canvasRef = useRef(null)
  const mode = mechanicalLoadModes.find(item => item.id === activeLoad) || mechanicalLoadModes[0]

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (ctx) drawLoadDemonstration(ctx, mode.id)
  }, [mode.id])

  return (
    <section
      aria-label="Mechanical loading concepts"
      style={{ ...styles.card, display: 'grid', gap: '10px', background: '#F4EFF8' }}
    >
      <div>
        <h4 style={{ ...styles.heading, color: '#49345F', fontSize: '15px' }}>
          Mechanical loading
        </h4>
        <p style={{ ...styles.paragraph, marginBottom: 0 }}>
          Select a load to explore its direction and action on a simplified shaft.
        </p>
      </div>

      <div role="group" aria-label="Loading type" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        gap: '6px',
      }}>
        {mechanicalLoadModes.map(item => (
          <button
            key={item.id}
            type="button"
            aria-pressed={activeLoad === item.id}
            onClick={() => setActiveLoad(item.id)}
            style={{
              ...styles.button,
              minHeight: '44px',
              width: '100%',
              minWidth: 0,
              padding: '8px 4px',
              fontWeight: 600,
              fontSize: '12px',
              background: activeLoad === item.id ? '#70518D' : '#FFFFFF',
              color: activeLoad === item.id ? '#FFFFFF' : '#49345F',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <canvas
        ref={canvasRef}
        width={540}
        height={280}
        role="img"
        aria-label={mode.diagramLabel}
        style={{
          display: 'block',
          width: '100%',
          maxWidth: '100%',
          height: 'auto',
          boxSizing: 'border-box',
          border: '1px solid #DCCBE9',
          borderRadius: '8px',
          background: '#FAF8F4',
        }}
      >
        {mode.diagramLabel}
      </canvas>

      <div role="status" aria-live="polite">
        <h4 style={{ ...styles.heading, color: '#49345F' }}>{mode.label}</h4>
        <p style={styles.paragraph}>{mode.description}</p>
      </div>

      <p style={{ ...styles.muted, color: '#49345F' }}>
        Conceptual mechanics illustration only. Not a measurement,
        deformation simulation or force estimate for the selected bone.
      </p>

      <details style={{ fontSize: '11px', color: '#49345F' }}>
        <summary style={{ cursor: 'pointer', minHeight: '32px', paddingBlock: '6px' }}>
          Mechanics references
        </summary>
        <ul style={styles.list}>
          <li>
            <a href="https://engineeringstatics.org/Chapter_08-internal-forces.html"
              target="_blank" rel="noreferrer">
              Engineering Statics — Internal Forces
            </a>
          </li>
          <li>
            <a href="https://eng.libretexts.org/Bookshelves/Materials_Science/TLP_Library_I/07%3A_Bending_and_Torsion_of_Beams/7.06%3A_Section_6-"
              target="_blank" rel="noreferrer">
              Engineering LibreTexts — Torsional stiffness
            </a>
          </li>
        </ul>
      </details>
    </section>
  )
}

function FunctionExplorer({ record, coverage }) {
  const biomech = getBoneSection(record, 'biomechanics')
  const biomechCoverage = coverage?.sections?.find(item => item.id === 'biomechanics')
  const hasBiomechanics = hasAnatomicalContent(biomech)
  const relatedSections = BONE_INFORMATION_SECTIONS.filter(section =>
    section.id !== 'biomechanics' &&
    (section.id === 'morphometry' ||
      /articulat|articular|joint/i.test(section.id) ||
      /articulat|articular|joint/i.test(section.label)) &&
    hasAnatomicalContent(getBoneSection(record, section.id))
  )

  return (
    <section aria-label="Function and biomechanics" style={styles.stack}>
      <div style={{
        ...styles.card,
        background: '#F4EFF8',
        border: '1px solid #DCCBE9',
      }}>
        <h4 style={{ ...styles.heading, color: '#49345F', fontSize: '16px' }}>
          Function &amp; biomechanics
        </h4>
        {record.identity?.name && (
          <p style={{ ...styles.paragraph, marginBottom: '6px' }}>{record.identity.name}</p>
        )}
        <ReviewIndicator status={biomechCoverage?.reviewStatus || record.metadata?.reviewStatus} />
      </div>

      <MechanicalLoadingLab />

      {hasBiomechanics ? (
        <div style={styles.card}>
          <h4 style={{ ...styles.heading, color: '#49345F' }}>
            Bone-specific mechanics
          </h4>
          <SectionContent sectionId="biomechanics" record={record} />
        </div>
      ) : (
        <StatusMessage title="Bone-specific biomechanics in development">
          There is no documented biomechanics record for this bone yet.
        </StatusMessage>
      )}

      {relatedSections.length > 0 && (
        <div style={styles.stack}>
          <h4 style={{ ...styles.heading, color: '#49345F' }}>Related functional anatomy</h4>
          {relatedSections.map(section => (
            <details key={section.id} style={styles.card}>
              <summary style={{
                minHeight: '36px',
                paddingBlock: '8px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 650,
                color: '#49345F',
                overflowWrap: 'anywhere',
              }}>
                {section.label}
              </summary>
              <ReviewIndicator status={
                coverage?.sections?.find(item => item.id === section.id)?.reviewStatus ||
                record.metadata?.reviewStatus
              } />
              <div style={{ marginTop: '10px' }}>
                <SectionContent sectionId={section.id} record={record} />
              </div>
            </details>
          ))}
        </div>
      )}
    </section>
  )
}

/* =========================================================
   CLINICAL ANATOMY EXPLORER
   Browse existing academic records; never infer a diagnosis,
   treatment plan or a 3D lesion from descriptive metadata.
========================================================= */

const clinicalOverviewKeys = new Set([
  'overview',
  'summary',
  'introduction',
  'description',
])

function getClinicalGroups(value) {
  if (!hasAnatomicalContent(value)) return []

  if (Array.isArray(value) || typeof value !== 'object') {
    return [{
      id: 'clinicalRecords',
      label: 'Clinical records',
      items: (Array.isArray(value) ? value : [value]).filter(isDisplayable),
    }].filter(group => group.items.length > 0)
  }

  return Object.entries(value)
    .filter(([key, item]) =>
      !hiddenFields.has(key) &&
      !clinicalOverviewKeys.has(key) &&
      isDisplayable(item)
    )
    .map(([key, item]) => ({
      id: key,
      label: formatLabel(key),
      items: (Array.isArray(item) ? item : [item]).filter(isDisplayable),
    }))
    .filter(group => group.items.length > 0)
}

function collectClinicalLandmarkIds(value, result = new Set()) {
  if (Array.isArray(value)) {
    value.forEach(item => collectClinicalLandmarkIds(item, result))
  } else if (value && typeof value === 'object') {
    Object.entries(value).forEach(([key, item]) => {
      if ([
        'affectedLandmarkIds',
        'landmarkIds',
        'targetLandmarkIds',
      ].includes(key) && Array.isArray(item)) {
        item.filter(id => typeof id === 'string').forEach(id => result.add(id))
      } else if (!hiddenFields.has(key)) {
        collectClinicalLandmarkIds(item, result)
      }
    })
  }

  return result
}

function getClinicalLandmarks(value, record) {
  const ids = collectClinicalLandmarkIds(value)
  return (Array.isArray(record.landmarks) ? record.landmarks : [])
    .filter(landmark => landmark && ids.has(landmark.id))
}

function clinicalSearchText(value) {
  if (Array.isArray(value)) {
    return value.map(clinicalSearchText).join(' ')
  }

  if (value && typeof value === 'object') {
    return Object.entries(value)
      .filter(([key]) =>
        !hiddenFields.has(key) || key === 'name' || key === 'title'
      )
      .map(([key, item]) =>
        `${formatLabel(key)} ${clinicalSearchText(item)}`
      )
      .join(' ')
  }

  return value == null ? '' : String(value)
}

function matchesClinicalEntry(item, record, query, groupLabel) {
  const terms = normalizeAttachmentSearch(query).split(' ').filter(Boolean)
  if (!terms.length) return true

  const searchable = normalizeAttachmentSearch([
    groupLabel,
    clinicalSearchText(item),
    ...getClinicalLandmarks(item, record).map(landmark => landmark.name),
  ].join(' '))

  return terms.every(term => searchable.includes(term))
}

function ClinicalLandmarkLinks({ item, record }) {
  const linked = getClinicalLandmarks(item, record)

  if (!linked.length) return null

  return (
    <div style={{ display: 'grid', gap: '6px', marginTop: '10px' }}>
      <span style={styles.label}>Associated anatomical landmarks</span>
      {linked.map(landmark => (
        <details
          key={landmark.id}
          style={{
            ...styles.card,
            padding: '8px 10px',
            background: '#FFFFFF',
          }}
        >
          <summary style={{
            fontSize: '12px',
            color: '#49345F',
            fontWeight: 600,
            paddingBlock: '7px',
            minHeight: '32px',
            cursor: 'pointer',
            overflowWrap: 'anywhere',
          }}>
            {landmark.name}
          </summary>
          <div style={{ marginTop: '8px' }}>
            <ContentValue value={landmark.anatomicalLocation || landmark.description} />
            <ReviewIndicator status={landmark.reviewStatus} />
          </div>
        </details>
      ))}
    </div>
  )
}

function ClinicalEntry({ item, record }) {
  const object = item && typeof item === 'object' && !Array.isArray(item)
  const title = object && (item.name || item.title)
  const hasTitle = typeof title === 'string' && title.trim().length > 0

  if (!hasTitle) {
    return (
      <article style={styles.card}>
        <ContentValue value={item} references={record.references} />
        <ClinicalLandmarkLinks item={item} record={record} />
      </article>
    )
  }

  // The summary is the record name, so do not repeat it in the expanded body.
  const { name, title: entryTitle, ...details } = item
  return (
    <details style={{ ...styles.card, background: '#FFFFFF' }}>
      <summary style={{
        minHeight: '36px',
        paddingBlock: '7px',
        color: '#49345F',
        fontSize: '13px',
        fontWeight: 650,
        cursor: 'pointer',
        lineHeight: 1.5,
      }}>
        {title}
      </summary>
      <div style={{ marginTop: '10px' }}>
        <ContentValue value={details} references={record.references} />
        {(!isDisplayable(details) && item.reviewStatus) && (
          <ReviewIndicator status={item.reviewStatus} />
        )}
        {!isDisplayable(details) && (
          <ReferenceIdentifiers
            referenceIds={Array.isArray(item.referenceIds) ? item.referenceIds : []}
            references={record.references}
          />
        )}
        <ClinicalLandmarkLinks item={item} record={record} />
      </div>
    </details>
  )
}

function ClinicalExplorer({ record, coverage }) {
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')

  const clinical = getBoneSection(record, 'clinicalAnatomy')
  const sectionCoverage = coverage?.sections?.find(item => item.id === 'clinicalAnatomy')
  const groups = getClinicalGroups(clinical)
  const total = groups.reduce((sum, group) => sum + group.items.length, 0)

  const overview = clinical && typeof clinical === 'object' && !Array.isArray(clinical)
    ? Object.entries(clinical).filter(([key, value]) =>
        clinicalOverviewKeys.has(key) && isDisplayable(value)
      )
    : []

  const visibleGroups = groups
    .filter(group => category === 'all' || group.id === category)
    .map(group => ({
      ...group,
      items: group.items.filter(item =>
        matchesClinicalEntry(item, record, query, group.label)
      ),
    }))
    .filter(group => group.items.length > 0)

  const shown = visibleGroups.reduce((sum, group) => sum + group.items.length, 0)

  function clearFilters() {
    setCategory('all')
    setQuery('')
  }

  return (
    <section aria-label="Clinical anatomy explorer" style={styles.stack}>
      <div style={{
        ...styles.card,
        background: '#F4EFF8',
        border: '1px solid #DCCBE9',
        display: 'grid',
        gap: '10px',
      }}>
        <div>
          <h4 style={{ ...styles.heading, fontSize: '16px', color: '#49345F' }}>
            Clinical anatomy
          </h4>
          <p style={{ ...styles.paragraph, color: '#49345F', marginBottom: '6px' }}>
            {record.identity?.name || 'Selected bone'}
            {total > 0 && ` · ${total} documented clinical entr${total === 1 ? 'y' : 'ies'}`}
          </p>
          <ReviewIndicator status={
            sectionCoverage?.reviewStatus || clinical?.reviewStatus || record.metadata?.reviewStatus
          } />
        </div>

        {total > 0 && (
          <>
            <label style={{ display: 'grid', gap: '5px', minWidth: 0 }}>
              <span style={styles.label}>Clinical category</span>
              <select
                aria-label="Clinical category"
                value={category}
                onChange={event => setCategory(event.target.value)}
                style={attachmentControlStyle}
              >
                <option value="all">All categories ({total})</option>
                {groups.map(group => (
                  <option key={group.id} value={group.id}>
                    {group.label} ({group.items.length})
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: 'grid', gap: '5px', minWidth: 0 }}>
              <span style={styles.label}>Search clinical content</span>
              <div style={{ position: 'relative', minWidth: 0 }}>
                <Search
                  size={17}
                  color="#70518D"
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '11px',
                    top: '13px',
                    pointerEvents: 'none',
                  }}
                />
                <input
                  type="search"
                  aria-label="Search clinical content"
                  value={query}
                  onChange={event => setQuery(event.target.value)}
                  placeholder="Condition, region, landmark"
                  autoComplete="off"
                  style={{ ...attachmentControlStyle, paddingLeft: '36px' }}
                />
              </div>
            </label>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '8px',
              color: '#49345F',
            }}>
              <span role="status" aria-live="polite" style={{ fontSize: '12px' }}>
                Showing {shown} of {total}
              </span>

              {(category !== 'all' || query) && (
                <button type="button" onClick={clearFilters} style={{
                  ...styles.button,
                  minHeight: '44px',
                  background: '#FFFFFF',
                  color: '#49345F',
                }}>
                  <X size={14} aria-hidden="true" />
                  Clear filters
                </button>
              )}
            </div>
          </>
        )}
      </div>

      {overview.length > 0 && (
        <div style={styles.card}>
          <h4 style={{ ...styles.heading, color: '#49345F' }}>Clinical overview</h4>
          {overview.map(([key, value]) => (
            <div key={key} style={{ marginBottom: '8px' }}>
              {overview.length > 1 && <span style={styles.label}>{formatLabel(key)}</span>}
              <ContentValue value={value} references={record.references} />
            </div>
          ))}
          <ReferenceIdentifiers
            referenceIds={Array.isArray(clinical.referenceIds) ? clinical.referenceIds : []}
            references={record.references}
          />
        </div>
      )}

      {!hasAnatomicalContent(clinical) ? (
        <StatusMessage title="Clinical content in development">
          No clinical anatomy records have been added for this bone yet.
        </StatusMessage>
      ) : total === 0 && overview.length === 0 ? (
        <div style={styles.card}>
          <ContentValue value={clinical} references={record.references} />
        </div>
      ) : total > 0 && shown === 0 ? (
        <StatusMessage title="No matching clinical entries">
          Try a different term or choose another category.
        </StatusMessage>
      ) : (
        visibleGroups.map(group => (
          <div key={group.id} style={styles.stack}>
            <h4 style={{ ...styles.heading, color: '#49345F', fontSize: '14px', marginBottom: 0 }}>
              {group.label} ({group.items.length})
            </h4>
            {group.items.map((item, index) => (
              <ClinicalEntry
                key={`${group.id}-${item?.id || index}`}
                item={item}
                record={record}
              />
            ))}
          </div>
        ))
      )}

      {overview.length === 0 && clinical && typeof clinical === 'object' && !Array.isArray(clinical) && (
        <ReferenceIdentifiers
          referenceIds={Array.isArray(clinical.referenceIds) ? clinical.referenceIds : []}
          references={record.references}
        />
      )}

      <StatusMessage title="Educational clinical content">
        These are academic descriptions, not a diagnostic tool or a patient-specific
        management plan. A linked landmark indicates a documented anatomical
        relationship; it does not represent a mapped fracture or other lesion on the 3D model.
      </StatusMessage>
    </section>
  )
}

/* =========================================================
   LEARNING & ASSESSMENT LAB
   Existing academic questions, session-only scores and recall.
========================================================= */

function isQuizText(value) {
  return typeof value === 'string' && value.trim().length > 0
}

function getUsableQuizQuestions(value) {
  if (!Array.isArray(value)) return []

  return value.filter(question =>
    question &&
    isQuizText(question.question) &&
    Array.isArray(question.options) &&
    question.options.length >= 2 &&
    question.options.every(isQuizText) &&
    new Set(question.options.map(option => option.trim())).size === question.options.length &&
    isQuizText(question.correctAnswer) &&
    question.options.includes(question.correctAnswer)
  )
}

function getUsableQuizCards(value) {
  if (!Array.isArray(value)) return []
  return value.filter(card =>
    card && isQuizText(card.question) && isDisplayable(card.answer)
  )
}

function getQuizScore(questions, responses) {
  return questions.reduce((stats, question, index) => {
    const choice = responses[index]
    if (
      !Number.isInteger(choice) ||
      choice < 0 ||
      choice >= question.options.length
    ) return stats

    stats.answered += 1
    if (question.options[choice] === question.correctAnswer) stats.correct += 1
    return stats
  }, { answered: 0, correct: 0 })
}

function recordQuizAnswer(responses, question, index, selected) {
  if (
    !question ||
    !Number.isInteger(index) ||
    index < 0 ||
    index >= responses.length ||
    responses[index] !== null ||
    !Number.isInteger(selected) ||
    selected < 0 ||
    selected >= question.options.length
  ) return responses

  return responses.map((answer, i) => i === index ? selected : answer)
}

const quizSecondaryButton = {
  ...styles.button,
  minHeight: '44px',
  background: '#FFFFFF',
  color: '#49345F',
  minWidth: 0,
  whiteSpace: 'normal',
}

function QuizProgress({ label, completed, total }) {
  const percentage = total > 0 ? Math.round(completed * 100 / total) : 0

  return (
    <div style={{ display: 'grid', gap: '6px', color: '#49345F' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', fontSize: '11px' }}>
        <span>{label}</span>
        <strong>{completed}/{total}</strong>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage}
        style={{ height: '7px', borderRadius: '8px', background: '#E8E1EE', overflow: 'hidden' }}
      >
        <div style={{ height: '100%', width: `${percentage}%`, background: '#70518D' }} />
      </div>
    </div>
  )
}

function AssessmentSession({ questions, references }) {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [responses, setResponses] = useState(() => questions.map(() => null))
  const [finished, setFinished] = useState(false)

  const stats = getQuizScore(questions, responses)
  const question = questions[index]
  const submitted = responses[index] !== null
  const correct = submitted && question?.options[responses[index]] === question?.correctAnswer

  function restart() {
    setIndex(0)
    setSelected(null)
    setResponses(questions.map(() => null))
    setFinished(false)
  }

  if (!questions.length) {
    return <StatusMessage title="Assessment questions unavailable">No usable multiple-choice questions are available for this bone.</StatusMessage>
  }

  if (finished) {
    return (
      <div style={styles.stack}>
        <div style={{ ...styles.card, ...styles.stack, background: '#F4EFF8', textAlign: 'center', color: '#49345F' }}>
          <h4 style={{ ...styles.heading, fontSize: '15px' }}>Assessment complete</h4>
          <strong style={{ fontSize: '30px', lineHeight: 1.1 }}>{stats.correct}/{questions.length}</strong>
          <span style={{ fontSize: '13px' }}>{Math.round(100 * stats.correct / questions.length)}% correct</span>
          <QuizProgress label="Questions answered" completed={stats.answered} total={questions.length} />
          <button type="button" style={styles.button} onClick={restart}><RefreshCw size={15} /> Restart assessment</button>
        </div>
        <h4 style={styles.heading}>Answer review</h4>
        {questions.map((item, i) => {
          const answer = item.options[responses[i]]
          const isCorrect = answer === item.correctAnswer
          return (
            <details key={i} style={styles.card}>
              <summary style={{ cursor: 'pointer', fontSize: '12px', fontWeight: 650, lineHeight: 1.6, paddingBlock: '6px', color: '#49345F' }}>
                {i + 1}. {isCorrect ? 'Correct' : 'Incorrect'} — {item.question}
              </summary>
              <div style={{ marginTop: '8px' }}>
                <p style={styles.paragraph}>Your answer: {answer}</p>
                <p style={styles.paragraph}><strong>Correct answer:</strong> {item.correctAnswer}</p>
                <ContentValue value={item.explanation} references={references} />
                <ReferenceIdentifiers referenceIds={item.referenceIds} references={references} />
              </div>
            </details>
          )
        })}
      </div>
    )
  }

  return (
    <div style={styles.stack}>
      <QuizProgress label="Questions answered" completed={stats.answered} total={questions.length} />
      <p style={{ ...styles.muted, color: '#49345F' }}>Score: {stats.correct} correct out of {stats.answered} answered</p>
      <div style={{ ...styles.card, background: '#FFFFFF' }}>
        <span style={styles.label}>Question {index + 1} of {questions.length}</span>
        <h4 style={{ ...styles.heading, fontSize: '14px' }}>{question.question}</h4>
        <div role="group" aria-label="Answer choices" style={{ display: 'grid', gap: '7px', marginBlock: '10px' }}>
          {question.options.map((option, choice) => {
            const isSelected = submitted ? responses[index] === choice : selected === choice
            const isCorrect = submitted && option === question.correctAnswer
            const isIncorrect = submitted && isSelected && !isCorrect
            return (
              <button
                key={choice}
                type="button"
                aria-pressed={isSelected}
                disabled={submitted}
                onClick={() => setSelected(choice)}
                style={{
                  ...quizSecondaryButton,
                  justifyContent: 'flex-start',
                  textAlign: 'left',
                  overflowWrap: 'anywhere',
                  borderColor: isCorrect ? '#39805B' : isIncorrect ? '#B65A5A' : isSelected ? '#70518D' : '#DCCBE9',
                  background: isCorrect ? '#E8F3EC' : isIncorrect ? '#F9EAEA' : isSelected ? '#EEE5F5' : '#FAF8F4',
                  cursor: submitted ? 'default' : 'pointer',
                }}
              >
                {choice + 1}. {option}
              </button>
            )
          })}
        </div>
        {submitted ? (
          <div role="status" style={{ display: 'grid', gap: '8px' }}>
            <strong style={{ fontSize: '13px', color: correct ? '#28754D' : '#A34242' }}>{correct ? 'Correct answer' : 'Incorrect answer'}</strong>
            <p style={styles.paragraph}>Correct answer: {question.correctAnswer}</p>
            <ContentValue value={question.explanation} references={references} />
            <ReferenceIdentifiers referenceIds={question.referenceIds} references={references} />
            <button type="button" style={styles.button} onClick={() => {
              if (index + 1 === questions.length) setFinished(true)
              else {
                setIndex(index + 1)
                setSelected(null)
              }
            }}>
              {index + 1 === questions.length ? 'View results' : 'Next question'}
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={selected === null}
            style={{ ...styles.button, width: '100%', opacity: selected === null ? 0.5 : 1 }}
            onClick={() => setResponses(previous => recordQuizAnswer(previous, question, index, selected))}
          >
            Check answer
          </button>
        )}
      </div>
      {stats.answered > 0 && <button type="button" style={quizSecondaryButton} onClick={restart}><RefreshCw size={14} /> Restart assessment</button>}
    </div>
  )
}

function FlashcardSession({ cards, references }) {
  const [ratings, setRatings] = useState([])
  const [revealed, setRevealed] = useState(false)
  const known = ratings.filter(rating => rating === 'known').length
  const card = cards[ratings.length]

  function restart() {
    setRatings([])
    setRevealed(false)
  }

  function rate(value) {
    if (!revealed || !card) return
    setRatings(previous => previous.length === ratings.length ? [...previous, value] : previous)
    setRevealed(false)
  }

  if (!cards.length) {
    return <StatusMessage title="Flashcards unavailable">No usable flashcards are available for this bone.</StatusMessage>
  }

  if (!card) {
    return (
      <div style={{ ...styles.card, ...styles.stack, background: '#F4EFF8', color: '#49345F' }}>
        <h4 style={styles.heading}>Flashcard round complete</h4>
        <strong style={{ fontSize: '23px' }}>{known}/{cards.length} remembered</strong>
        <p style={styles.paragraph}>{cards.length - known} marked for more practice. This is your self-rated recall, not an exam score.</p>
        <button type="button" style={styles.button} onClick={restart}><RefreshCw size={14} /> Review again</button>
      </div>
    )
  }

  return (
    <div style={styles.stack}>
      <QuizProgress label="Flashcards reviewed" completed={ratings.length} total={cards.length} />
      <div style={{ ...styles.card, ...styles.stack, background: '#F4EFF8' }}>
        <span style={styles.label}>Flashcard {ratings.length + 1} of {cards.length}</span>
        <h4 style={{ ...styles.heading, fontSize: '15px', color: '#49345F' }}>{card.question}</h4>
        {!revealed ? (
          <button type="button" style={styles.button} onClick={() => setRevealed(true)}>Reveal answer</button>
        ) : (
          <>
            <div style={{ ...styles.card, background: '#FFFFFF' }}>
              <ContentValue value={card.answer} references={references} />
              <ReferenceIdentifiers referenceIds={card.referenceIds} references={references} />
            </div>
            <p style={styles.paragraph}>How well did you remember it?</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '7px' }}>
              <button type="button" style={quizSecondaryButton} onClick={() => rate('again')}>Practise again</button>
              <button type="button" style={styles.button} onClick={() => rate('known')}>Got it</button>
            </div>
          </>
        )}
      </div>
      {ratings.length > 0 && <button type="button" style={quizSecondaryButton} onClick={restart}>Restart flashcards</button>}
    </div>
  )
}

function QuizStudyContent({ record, learning }) {
  const tasks = Array.isArray(learning.identificationTasks) ? learning.identificationTasks : []
  const landmarks = Array.isArray(record.landmarks) ? record.landmarks : []
  const taskNames = tasks.map(id => landmarks.find(landmark => landmark.id === id)?.name).filter(Boolean)
  const sections = [
    ['Learning objectives', learning.objectives],
    ['High-yield key points', learning.keyPoints],
    ['Identification practice', taskNames],
    ['Viva questions', learning.vivaQuestions],
  ].filter(([, value]) => isDisplayable(value))

  return (
    <div style={styles.stack}>
      {!sections.length && <StatusMessage title="Study notes unavailable">Study notes have not yet been added to this academic record.</StatusMessage>}
      {sections.map(([label, value]) => (
        <div key={label} style={styles.card}>
          <h4 style={styles.heading}>{label}</h4>
          <ContentValue value={value} references={record.references} />
          {label === 'Identification practice' && <p style={styles.muted}>Use these prompts for self-study. Automatic 3D landmark grading is not enabled.</p>}
        </div>
      ))}
      {taskNames.length < tasks.length && <p style={styles.muted}>{tasks.length - taskNames.length} identification prompt(s) could not be linked to a landmark record.</p>}
    </div>
  )
}

function LearningContent({ record, coverage }) {
  const learning = record.learning || {}
  const questions = getUsableQuizQuestions(learning.assessmentQuestions)
  const cards = getUsableQuizCards(learning.flashcards)
  const omitted = (Array.isArray(learning.assessmentQuestions) ? learning.assessmentQuestions.length : 0) - questions.length
  const omittedCards = (Array.isArray(learning.flashcards) ? learning.flashcards.length : 0) - cards.length
  const [view, setView] = useState(questions.length ? 'assessment' : cards.length ? 'flashcards' : 'study')
  const learningCoverage = coverage?.sections?.find(item => item.id === 'learning')
  const tabs = [['assessment', `MCQs (${questions.length})`], ['flashcards', `Cards (${cards.length})`], ['study', 'Study notes']]

  return (
    <section aria-label="Anatomy learning and assessment" style={styles.stack}>
      <div style={{ ...styles.card, background: '#F4EFF8', display: 'grid', gap: '10px' }}>
        <div>
          <h4 style={{ ...styles.heading, fontSize: '16px', color: '#49345F' }}>Learning &amp; assessment</h4>
          <p style={{ ...styles.paragraph, marginBottom: '4px' }}>{record.identity?.name || 'Selected bone'}</p>
          <ReviewIndicator status={learningCoverage?.reviewStatus || record.metadata?.reviewStatus} />
        </div>
        <div role="group" aria-label="Learning activity" style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '6px' }}>
          {tabs.map(([id, label]) => (
            <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)} style={{
              ...quizSecondaryButton,
              paddingInline: '6px',
              gridColumn: id === 'study' ? '1 / -1' : 'auto',
              background: view === id ? '#70518D' : '#FFFFFF',
              color: view === id ? '#FFFFFF' : '#49345F',
            }}>{label}</button>
          ))}
        </div>
        {(omitted > 0 || omittedCards > 0) && (
          <p style={styles.muted}>{omitted + omittedCards} incomplete or ambiguous question/card record(s) excluded from practice.</p>
        )}
      </div>

      <div hidden={view !== 'assessment'}>
        <AssessmentSession questions={questions} references={record.references} />
      </div>
      <div hidden={view !== 'flashcards'}>
        <FlashcardSession cards={cards} references={record.references} />
      </div>
      <div hidden={view !== 'study'}>
        <QuizStudyContent record={record} learning={learning} />
      </div>
      <p style={styles.muted}>Practice progress is temporary and resets when you leave this mode or change bones.</p>
    </section>
  )
}

/* =========================================================
   IMAGING LAB — EDUCATIONAL RADIOGRAPHS

   The reference examples are deliberately independent of the
   selected mesh, registry, academic review and patient data.
   Do not infer projection or laterality from the active bone.
========================================================= */

const imagingLinkStyle = {
  fontSize: '12px',
  color: '#49345F',
  textDecoration: 'underline',
  overflowWrap: 'anywhere',
}

const imagingDefaults = Object.freeze({ zoom: 100, brightness: 100, contrast: 100 })

function ImagingAdjustment({ label, value, min, max, step, onChange }) {
  return (
    <label style={{ display: 'grid', gap: '6px', minWidth: 0, fontSize: '12px', color: '#49345F' }}>
      <span style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
        <strong>{label}</strong>
        <span>{value}%</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={event => onChange(Number(event.target.value))}
        style={{ width: '100%', minHeight: '30px', margin: 0, accentColor: '#70518D' }}
      />
    </label>
  )
}

function ReferenceImageViewer({ example }) {
  const [attempt, setAttempt] = useState(0)
  const [status, setStatus] = useState('idle')
  const [adjustments, setAdjustments] = useState(imagingDefaults)

  function loadImage() {
    setStatus('loading')
    setAttempt(previous => previous + 1)
  }

  function updateAdjustment(name, value) {
    setAdjustments(previous => ({ ...previous, [name]: value }))
  }

  const hasRequestedImage = status === 'loading' || status === 'ready'

  return (
    <div style={{ ...styles.card, ...styles.stack, background: '#FFFFFF' }}>
      <div>
        <h4 style={{ ...styles.heading, fontSize: '15px', color: '#49345F' }}>{example.label}</h4>
        <p style={styles.paragraph}>{example.region}</p>
        <p style={{ ...styles.muted, margin: 0 }}>{example.projection}</p>
      </div>

      <div
        style={{
          minWidth: 0,
          background: '#211B29',
          color: '#FFFFFF',
          borderRadius: '8px',
          overflow: 'auto',
          maxHeight: 'min(55vh, 440px)',
        }}
      >
        {hasRequestedImage ? (
          <>
            {status === 'loading' && (
              <p role="status" style={{ padding: '12px', margin: 0, fontSize: '12px' }}>
                Loading reference image...
              </p>
            )}
            <img
              key={attempt}
              src={example.image}
              alt={`Educational reference image — ${example.label}; ${example.projection}`}
              referrerPolicy="no-referrer"
              decoding="async"
              onLoad={() => setStatus('ready')}
              onError={() => setStatus('error')}
              style={{
                display: status === 'ready' ? 'block' : 'none',
                width: `${adjustments.zoom}%`,
                maxWidth: 'none',
                height: 'auto',
                filter: `brightness(${adjustments.brightness}%) contrast(${adjustments.contrast}%)`,
              }}
            />
          </>
        ) : (
          <div style={{ display: 'grid', gap: '10px', padding: '18px 14px', textAlign: 'center' }}>
            <p style={{ fontSize: '13px', margin: 0, lineHeight: 1.65 }} role={status === 'error' ? 'alert' : undefined}>
              {status === 'error'
                ? 'Unable to load this image. Check your connection or open the source.'
                : 'Load this educational image from Wikimedia Commons.'}
            </p>
            <button type="button" style={styles.button} onClick={loadImage}>
              {status === 'error' ? 'Retry image' : 'Load image'}
            </button>
          </div>
        )}
      </div>

      {status === 'ready' && (
        <div style={{ display: 'grid', gap: '10px' }}>
          <ImagingAdjustment label="Zoom (fit width = 100%)" value={adjustments.zoom} min={100} max={250} step={25} onChange={value => updateAdjustment('zoom', value)} />
          <ImagingAdjustment label="Brightness" value={adjustments.brightness} min={50} max={150} step={5} onChange={value => updateAdjustment('brightness', value)} />
          <ImagingAdjustment label="Contrast" value={adjustments.contrast} min={50} max={150} step={5} onChange={value => updateAdjustment('contrast', value)} />
          <button type="button" onClick={() => setAdjustments(imagingDefaults)} style={quizSecondaryButton}>
            <RefreshCw size={15} aria-hidden="true" /> Reset display
          </button>
          <p style={{ ...styles.muted, margin: 0 }}>Display adjustments only, not calibrated DICOM measurements or windowing.</p>
        </div>
      )}

      <p style={{ ...styles.paragraph, margin: 0 }}>{example.note}</p>
      <div style={{ display: 'grid', gap: '6px', borderTop: '1px solid rgba(112,81,141,0.16)', paddingTop: '10px' }}>
        <span style={styles.muted}>Image: {example.creator} · {example.provider}</span>
        <span style={styles.muted}>
          <a style={imagingLinkStyle} href={example.license.url} target="_blank" rel="noopener noreferrer">{example.license.label}</a>
          {' · '}Original file; optional display adjustments only
        </span>
        <a style={imagingLinkStyle} href={example.source} target="_blank" rel="noopener noreferrer">Original source and image information ↗</a>
      </div>
    </div>
  )
}

function ImagingExplorer({ record, coverage }) {
  const radiology = getBoneSection(record, 'radiologicalAnatomy')
  const modalityOptions = [['xray', 'X-ray'], ['ct', 'CT'], ['mri', 'MRI']]
  const allExamples = getImagingExamples(record)
  const [modality, setModality] = useState(
    modalityOptions.find(([id]) => allExamples.some(item => item.modality === id))?.[0] || 'xray'
  )
  const [selectedId, setSelectedId] = useState('')
  const examples = allExamples.filter(item => item.modality === modality)
  const selected = examples.find(item => item.id === selectedId) || examples[0]

  function changeModality(nextModality) {
    setModality(nextModality)
    setSelectedId('')
  }
  const imagingCoverage = coverage?.sections?.find(item => item.id === 'radiologicalAnatomy')
  const imagingRecords = Array.isArray(radiology?.imagingRecords) ? radiology.imagingRecords : []
  const academicNotes = radiology && typeof radiology === 'object' && !Array.isArray(radiology)
    ? Object.fromEntries(Object.entries(radiology).filter(([key]) => key !== 'imagingRecords'))
    : radiology

  return (
    <section aria-label="Radiological anatomy and imaging" style={styles.stack}>
      <div style={{ ...styles.card, ...styles.stack, background: '#F4EFF8' }}>
        <div>
          <h4 style={{ ...styles.heading, fontSize: '16px', color: '#49345F' }}>Radiological anatomy</h4>
          <p style={styles.paragraph}>{record.identity?.name || 'Selected bone'}</p>
          <p style={{ ...styles.muted, margin: '0 0 6px' }}>
            {allExamples.length} linked teaching image{allExamples.length === 1 ? '' : 's'}.
            {' '}Counts show available images for each modality.
          </p>
          <ReviewIndicator status={imagingCoverage?.reviewStatus || record.metadata?.reviewStatus} />
        </div>

        <div role="group" aria-label="Imaging modality" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '6px' }}>
          {modalityOptions.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={modality === id}
              onClick={() => changeModality(id)}
              style={{
                ...quizSecondaryButton,
                paddingInline: '5px',
                color: modality === id ? '#FFFFFF' : '#49345F',
                background: modality === id ? '#70518D' : '#FFFFFF',
              }}
            >
              {label} ({allExamples.filter(item => item.modality === id).length})
            </button>
          ))}
        </div>
        {examples.length > 0 && (
          <label style={{ display: 'grid', gap: '5px', minWidth: 0 }}>
            <span style={styles.label}>Reference image ({examples.length})</span>
            <select
              style={attachmentControlStyle}
              value={selected?.id || ''}
              onChange={event => setSelectedId(event.target.value)}
            >
              {examples.map(example => <option key={example.id} value={example.id}>{example.label}</option>)}
            </select>
          </label>
        )}
      </div>

      {selected ? (
        <>
          <p style={{ ...styles.muted, margin: 0 }}>
            Independent teaching image. Regional images may not show every linked bone clearly.
            Source laterality does not change with the 3D selection. Not a calibrated study or a model-registered image.
          </p>
          <ReferenceImageViewer key={selected.id} example={selected} />
        </>
      ) : (
        <StatusMessage title={`No ${modalityOptions.find(([id]) => id === modality)?.[1] || 'reference'} images available`}>
          No suitable source image has yet been linked for this modality. Choose another modality with a nonzero count, or read the academic imaging notes below.
        </StatusMessage>
      )}

      <div style={{ ...styles.card, ...styles.stack }}>
        <h4 style={{ ...styles.heading, fontSize: '14px', margin: 0 }}>Academic imaging notes</h4>
        {isDisplayable(academicNotes)
          ? <ContentValue value={academicNotes} references={record.references} />
          : <p style={styles.paragraph}>Radiological descriptions have not yet been added to this record.</p>}
        {imagingRecords.length > 0 && (
          <details style={styles.card}>
            <summary style={{ fontSize: '12px', cursor: 'pointer', fontWeight: 600, color: '#49345F', paddingBlock: '7px' }}>
              Source record metadata ({imagingRecords.length})
            </summary>
            <p style={styles.muted}>Catalogue entries are not automatically displayed as verified images.</p>
            <ContentValue value={imagingRecords} references={record.references} />
          </details>
        )}
      </div>
      <p style={{ ...styles.muted, margin: 0 }}>For education only. Not a diagnostic viewer. Source-image licensing does not constitute academic verification.</p>
    </section>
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
    case 'otherAttachments':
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
  const contentRef = useRef(null)

  // A mode switch must not leave learners midway down the previous mode.
  useEffect(() => {
    if (request.status !== 'ready') return
    const panel = contentRef.current?.closest('.ost-information-scroll')
    if (panel) panel.scrollTop = 0
  }, [activeMode, boneId, request.status])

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
    <AcademicReviewContext.Provider value={record.metadata?.reviewStatus ?? null}>
    <div
      style={styles.stack}
      key={boneId}
      ref={contentRef}
    >
      <AcademicReviewSummary record={record} coverage={coverage} />
      {['attachments', 'function', 'clinical', 'quiz', 'imaging'].includes(activeMode) ? (
        <>
          {activeMode === 'attachments' ? (
            <AttachmentExplorer key={boneId} record={record} />
          ) : activeMode === 'function' ? (
            <FunctionExplorer key={boneId} record={record} coverage={coverage} />
          ) : activeMode === 'clinical' ? (
            <ClinicalExplorer key={boneId} record={record} coverage={coverage} />
          ) : activeMode === 'imaging' ? (
            <ImagingExplorer key={boneId} record={record} coverage={coverage} />
          ) : (
            <LearningContent key={boneId} record={record} coverage={coverage} />
          )}
          <details style={styles.card}>
            <summary style={{
              fontSize: '12px',
              fontWeight: 600,
              color: '#49345F',
              cursor: 'pointer',
              minHeight: '32px',
              paddingBlock: '6px',
            }}>
              Academic record and coverage
            </summary>
            <RecordSummary record={record} coverage={coverage} />
          </details>
        </>
      ) : (
        <>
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
                      {shouldShowItemReview(
                        sectionCoverage?.reviewStatus || record.metadata?.reviewStatus,
                        record.metadata?.reviewStatus
                      ) && (
                        <div style={{ marginBottom: '12px' }}>
                          <ReviewIndicator status={
                            sectionCoverage?.reviewStatus || record.metadata?.reviewStatus
                          } />
                        </div>
                      )}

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
        </>
      )}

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
    </AcademicReviewContext.Provider>
  )
}

export default BoneInformation

/* =========================================================
   END OF BONE INFORMATION COMPONENT
========================================================= */
