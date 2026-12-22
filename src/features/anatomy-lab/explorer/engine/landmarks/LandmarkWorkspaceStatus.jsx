
import { useRef, useState } from 'react'

import {
  CheckCircle2,
  LoaderCircle,
  LockKeyhole,
  AlertTriangle,
  RefreshCw,
  Database,
  Save,
  Archive,
  ClipboardCheck,
  ShieldCheck,
  Download,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'

import {
  LANDMARK_EXPORT_TYPES,
  downloadLandmarkExport,
} from './landmarkExport.js'

/* =========================================================
   NOTAGOODPHYSIO - LANDMARK WORKSPACE STATUS
   Shared across all anatomical systems
========================================================= */

const STATUS_CONFIG = {
  idle: {
    title: 'Preparing workspace',
    description: 'Preparing the anatomical workspace.',
    icon: Database,
    color: '#70518D',
    background: '#F4EFF8',
    border: '#DCCBE9',
  },

  initializing: {
    title: 'Initializing workspace',
    description: 'Restoring locally saved anatomical records.',
    icon: LoaderCircle,
    color: '#70518D',
    background: '#F4EFF8',
    border: '#DCCBE9',
  },

  ready: {
    title: 'Workspace ready',
    description: 'Local database connected. Editing available.',
    icon: CheckCircle2,
    color: '#287A55',
    background: '#EDF7F0',
    border: '#C5E2CF',
  },

  saving: {
    title: 'Saving changes',
    description: 'Writing anatomical records to the local database.',
    icon: Save,
    color: '#70518D',
    background: '#F4EFF8',
    border: '#DCCBE9',
  },

  'read-only': {
    title: 'Read-only workspace',
    description: 'Editing is unavailable. Resolve the workspace restriction before retrying.',
    icon: LockKeyhole,
    color: '#8A641D',
    background: '#FFF8E8',
    border: '#E8D5A4',
  },

  error: {
    title: 'Workspace error',
    description: 'An operation failed. Review the details before continuing.',
    icon: AlertTriangle,
    color: '#A43C3C',
    background: '#FFF0F0',
    border: '#EAC4C4',
  },
}

/* =========================================================
   EXPORT OPTIONS
========================================================= */

const EXPORT_OPTIONS = [
  {
    type: LANDMARK_EXPORT_TYPES.WORKSPACE,
    title: 'Workspace backup',
    description: 'All saved drafts, registrations and metadata.',
    icon: Archive,
  },

  {
    type: LANDMARK_EXPORT_TYPES.REGISTRATIONS,
    title: 'Registration export',
    description: 'Registered landmarks for anatomical review.',
    icon: ClipboardCheck,
  },

  {
    type: LANDMARK_EXPORT_TYPES.PUBLICATION,
    title: 'Publication candidates',
    description: 'Eligible verified records only.',
    icon: ShieldCheck,
  },
]

/* =========================================================
   SHARED COMPONENT STYLES
========================================================= */

const styles = {
  container: {
    display: 'grid',
    gap: '12px',
    padding: '14px',
    borderRadius: '12px',
    minWidth: 0,
    boxSizing: 'border-box',
    overflowWrap: 'anywhere',
  },

  heading: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    minWidth: 0,
  },

  title: {
    display: 'block',
    fontSize: '13px',
    fontWeight: 700,
    lineHeight: 1.5,
  },

  description: {
    margin: '4px 0 0',
    fontSize: '11px',
    lineHeight: 1.7,
  },

  statistics: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: '8px',
  },

  statistic: {
    display: 'grid',
    gap: '4px',
    padding: '10px',
    borderRadius: '8px',
    background: 'rgba(255,255,255,0.65)',
    minWidth: 0,
  },

  statisticValue: {
    fontSize: '18px',
    fontWeight: 700,
    color: '#49345F',
  },

  statisticLabel: {
    fontSize: '10px',
    color: '#776D80',
    lineHeight: 1.5,
  },

  errorList: {
    margin: 0,
    paddingLeft: '18px',
    fontSize: '11px',
    lineHeight: 1.7,
  },

  retryButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    width: '100%',
    minHeight: '44px',
    padding: '10px 12px',
    border: '1px solid #70518D',
    borderRadius: '8px',
    background: '#70518D',
    color: '#FFFFFF',
    fontSize: '12px',
    fontWeight: 600,
    cursor: 'pointer',
    boxSizing: 'border-box',
  },

  exportSection: {
    display: 'grid',
    gap: '10px',
    paddingTop: '12px',
    borderTop: '1px solid rgba(112,81,141,0.18)',
    minWidth: 0,
  },

  exportToggle: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    width: '100%',
    minHeight: '44px',
    padding: '10px',
    border: '1px solid #DCCBE9',
    borderRadius: '8px',
    background: '#FAF8F4',
    color: '#49345F',
    fontSize: '12px',
    fontWeight: 700,
    textAlign: 'left',
    cursor: 'pointer',
    boxSizing: 'border-box',
  },

  exportOptions: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: '8px',
    minWidth: 0,
  },

  exportButton: {
    display: 'grid',
    gridTemplateColumns: '20px minmax(0, 1fr) 16px',
    alignItems: 'center',
    gap: '9px',
    width: '100%',
    minHeight: '60px',
    padding: '10px',
    border: '1px solid #DCCBE9',
    borderRadius: '9px',
    background: '#FAF8F4',
    color: '#49345F',
    textAlign: 'left',
    cursor: 'pointer',
    boxSizing: 'border-box',
    minWidth: 0,
  },

  exportTitle: {
    display: 'block',
    fontSize: '11px',
    fontWeight: 700,
    lineHeight: 1.5,
  },

  exportDescription: {
    display: 'block',
    marginTop: '3px',
    fontSize: '10px',
    color: '#776D80',
    lineHeight: 1.6,
    overflowWrap: 'anywhere',
  },

  exportNotice: {
    fontSize: '10px',
    lineHeight: 1.7,
    color: '#776D80',
  },

  exportResult: {
    display: 'grid',
    gap: '5px',
    padding: '10px',
    borderRadius: '8px',
    fontSize: '11px',
    lineHeight: 1.6,
    overflowWrap: 'anywhere',
    minWidth: 0,
  },
}

/* =========================================================
   FORMATTING UTILITIES
========================================================= */

function formatTimestamp(value) {
  if (!value) return null

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return null
  }

  return date.toLocaleString()
}

function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) {
    return 'Unknown size'
  }

  if (bytes < 1024) {
    return `${bytes} B`
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

/* =========================================================
   WORKSPACE STATUS COMPONENT
========================================================= */

export default function LandmarkWorkspaceStatus({
  workspace = null,
  showStatistics = true,
  metadataSaving = false,
  bufferedMetadataCount = 0,
}) {
  const [exportExpanded, setExportExpanded] =
    useState(false)

  const [exportingType, setExportingType] =
    useState(null)

  const [exportResult, setExportResult] =
    useState(null)

  const exportInProgress = useRef(false)

  if (!workspace || workspace.status === 'disabled') {
    return null
  }

  const status = workspace.saving
    ? 'saving'
    : workspace.status

  const config =
    STATUS_CONFIG[status] || STATUS_CONFIG.error

  const StatusIcon = config.icon

  const draftCount = Object.keys(
    workspace.collection || {}
  ).length

  const registrationCount = Array.isArray(
    workspace.registrations
  )
    ? workspace.registrations.length
    : 0

  const rejectedCount = Array.isArray(
    workspace.rejected
  )
    ? workspace.rejected.length
    : 0

  const errors = Array.isArray(workspace.errors)
    ? workspace.errors
    : []

  const lastSavedAt = formatTimestamp(
    workspace.lastSavedAt
  )

  const canRetry =
    (status === 'read-only' || status === 'error') &&
    !workspace.saving &&
    !metadataSaving &&
    !exportingType &&
    typeof workspace.retryWorkspace === 'function'

  const showExportControls =
    import.meta.env.DEV &&
    workspace.initialized

  const canExport =
    showExportControls &&
    !workspace.saving &&
    !metadataSaving &&
    bufferedMetadataCount === 0 &&
    !exportingType &&
    (
      status === 'ready' ||
      status === 'read-only' ||
      status === 'error'
    )

  function handleRetry() {
    if (!canRetry) return

    workspace.retryWorkspace()
  }

  async function handleExport(type) {
    if (
      !canExport ||
      exportInProgress.current
    ) {
      return
    }

    exportInProgress.current = true

    setExportingType(type)
    setExportResult(null)

    try {
      const result =
        await downloadLandmarkExport({
          type,
          system: null,
        })

      if (!result.success) {
        setExportResult({
          success: false,
          errors:
            result.errors ||
            ['Landmark export failed.'],
        })

        return
      }

      setExportResult({
        success: true,
        type,
        filename: result.filename,
        statistics: result.statistics,
        byteSize: result.byteSize,
      })
    } catch (error) {
      setExportResult({
        success: false,
        errors: [
          error?.message ||
          'Unexpected landmark export error.',
        ],
      })
    } finally {
      exportInProgress.current = false
      setExportingType(null)
    }
  }

  return (
    <section
      aria-label="Landmark workspace status"
      style={{
        ...styles.container,
        background: config.background,
        border: `1px solid ${config.border}`,
        color: config.color,
      }}
    >
      <div
        role="status"
        aria-live="polite"
        style={styles.heading}
      >
        <StatusIcon
          size={19}
          strokeWidth={1.8}
          aria-hidden="true"
          style={{
            flexShrink: 0,
            marginTop: '2px',
          }}
        />

        <div style={{ minWidth: 0 }}>
          <strong style={styles.title}>
            {config.title}
          </strong>

          <p style={styles.description}>
            {config.description}
          </p>

          {workspace.message && (
            <p style={styles.description}>
              {workspace.message}
            </p>
          )}
        </div>
      </div>

      {showStatistics && workspace.initialized && (
        <div style={styles.statistics}>
          <div style={styles.statistic}>
            <strong style={styles.statisticValue}>
              {draftCount}
            </strong>

            <span style={styles.statisticLabel}>
              Saved drafts
            </span>
          </div>

          <div style={styles.statistic}>
            <strong style={styles.statisticValue}>
              {registrationCount}
            </strong>

            <span style={styles.statisticLabel}>
              Registered landmarks
            </span>
          </div>
        </div>
      )}

      {bufferedMetadataCount > 0 && (
        <div
          style={{
            fontSize: '11px',
            lineHeight: 1.7,
            color: '#8A641D',
          }}
        >
          {bufferedMetadataCount} draft(s) contain
          unsaved metadata changes.
        </div>
      )}

      {metadataSaving && (
        <div role="status" style={styles.description}>
          Saving draft metadata...
        </div>
      )}

      {rejectedCount > 0 && (
        <div
          role="alert"
          style={{
            fontSize: '11px',
            lineHeight: 1.7,
            color: '#A43C3C',
          }}
        >
          {rejectedCount} stored record(s) failed
          validation. These records require review.
          Retrying does not repair or delete them.
        </div>
      )}

      {errors.length > 0 && (
        <ul role="alert" style={styles.errorList}>
          {errors.map((error, index) => (
            <li key={index}>
              {typeof error === 'string'
                ? error
                : error?.message || 'Unknown workspace error'}
            </li>
          ))}
        </ul>
      )}

      {lastSavedAt && (
        <span
          style={{
            fontSize: '10px',
            color: '#776D80',
            lineHeight: 1.6,
          }}
        >
          Last saved: {lastSavedAt}
        </span>
      )}

      {canRetry && (
        <button
          type="button"
          onClick={handleRetry}
          style={styles.retryButton}
        >
          <RefreshCw size={15} aria-hidden="true" />
          Retry workspace
        </button>
      )}

      {showExportControls && (
        <div style={styles.exportSection}>
          <button
            type="button"
            aria-expanded={exportExpanded}
            onClick={() =>
              setExportExpanded(previous => !previous)
            }
            style={styles.exportToggle}
          >
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Database
                size={15}
                aria-hidden="true"
              />

              Data management
            </span>

            {exportExpanded ? (
              <ChevronUp
                size={15}
                aria-hidden="true"
              />
            ) : (
              <ChevronDown
                size={15}
                aria-hidden="true"
              />
            )}
          </button>

          {exportExpanded && (
            <>
              <div style={styles.exportNotice}>
                Developer-only exports. Files are
                downloaded locally and are not
                automatically published.
              </div>

              {bufferedMetadataCount > 0 && (
                <div
                  role="status"
                  style={{
                    ...styles.exportNotice,
                    color: '#8A641D',
                  }}
                >
                  Save or discard unsaved metadata
                  before exporting the workspace.
                </div>
              )}

              {status === 'read-only' && (
                <div style={styles.exportNotice}>
                  Another workspace may be editing.
                  Exports contain the database snapshot
                  available when the export is requested.
                </div>
              )}

              <div style={styles.exportOptions}>
                {EXPORT_OPTIONS.map(option => {
                  const ExportIcon = option.icon

                  const active =
                    exportingType === option.type

                  return (
                    <button
                      key={option.type}
                      type="button"
                      disabled={!canExport}
                      aria-busy={active}
                      onClick={() =>
                        handleExport(option.type)
                      }
                      style={{
                        ...styles.exportButton,
                        opacity: canExport || active
                          ? 1
                          : 0.5,
                        cursor: canExport
                          ? 'pointer'
                          : 'not-allowed',
                      }}
                    >
                      <ExportIcon
                        size={19}
                        strokeWidth={1.8}
                        color="#70518D"
                        aria-hidden="true"
                      />

                      <span style={{ minWidth: 0 }}>
                        <strong style={styles.exportTitle}>
                          {active
                            ? 'Preparing export...'
                            : option.title}
                        </strong>

                        <span
                          style={styles.exportDescription}
                        >
                          {option.description}
                        </span>
                      </span>

                      {active ? (
                        <LoaderCircle
                          size={15}
                          color="#70518D"
                          aria-hidden="true"
                        />
                      ) : (
                        <Download
                          size={15}
                          color="#70518D"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  )
                })}
              </div>

              {exportResult?.success && (
                <div
                  role="status"
                  aria-live="polite"
                  style={{
                    ...styles.exportResult,
                    background: '#EDF7F0',
                    border: '1px solid #C5E2CF',
                    color: '#287A55',
                  }}
                >
                  <strong
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <CheckCircle2
                      size={15}
                      aria-hidden="true"
                    />

                    Download requested
                  </strong>

                  <span>
                    {exportResult.filename}
                  </span>

                  <span>
                    {formatFileSize(
                      exportResult.byteSize
                    )}
                  </span>

                  <span>
                    Drafts:{' '}
                    {exportResult.statistics?.draftCount ?? 0}
                  </span>

                  <span>
                    Registrations:{' '}
                    {exportResult.statistics?.registrationCount ?? 0}
                  </span>

                  <span>
                    Verified:{' '}
                    {exportResult.statistics?.verifiedCount ?? 0}
                  </span>

                  {exportResult.type ===
                    LANDMARK_EXPORT_TYPES.PUBLICATION && (
                    <>
                      <span>
                        Excluded:{' '}
                        {exportResult.statistics?.excludedRegistrationCount ?? 0}
                      </span>

                      <span>
                        Publication candidates require
                        final quality assurance.
                      </span>
                    </>
                  )}

                  <span>
                    Confirm the JSON file is present
                    in your browser downloads.
                  </span>
                </div>
              )}

              {exportResult &&
                !exportResult.success && (
                  <div
                    role="alert"
                    style={{
                      ...styles.exportResult,
                      background: '#FFF0F0',
                      border: '1px solid #EAC4C4',
                      color: '#A43C3C',
                    }}
                  >
                    <strong>Export failed</strong>

                    <ul style={styles.errorList}>
                      {exportResult.errors.map(
                        (error, index) => (
                          <li key={index}>
                            {String(error)}
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                )}

              <div style={styles.exportNotice}>
                Exporting does not modify or delete
                anatomical records. Unsaved in-memory
                changes are not included.
              </div>
            </>
          )}
        </div>
      )}
    </section>
  )
}
