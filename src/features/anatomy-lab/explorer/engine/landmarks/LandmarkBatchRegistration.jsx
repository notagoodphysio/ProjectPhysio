import { useState } from 'react'

import {
  Layers3,
  CheckCircle2,
  AlertCircle,
  ShieldAlert,
  Save,
  LoaderCircle,
} from 'lucide-react'

/* =========================================================
   NOTAGOODPHYSIO — BATCH LANDMARK REGISTRATION
   Reusable multi-landmark registration interface
========================================================= */

const COLORS = Object.freeze({
  background: '#30213F',
  surface: '#39294A',
  border: 'rgba(201, 182, 217, 0.22)',
  text: '#FAF8F4',
  muted: '#B9ABC8',
  lavender: '#DCCBE9',
  purple: '#70518D',
  draft: '#75E0CF',
  success: '#A9D4B5',
  warning: '#E4BD83',
  error: '#F2A7A7',
})

const EMPTY_ITEMS = Object.freeze([])

const styles = {
  container: {
    width: '100%',
    minWidth: 0,
    boxSizing: 'border-box',
    display: 'grid',
    gap: '14px',
    padding: '14px',
    background: COLORS.background,
    color: COLORS.text,
    border: `1px solid ${COLORS.border}`,
    borderRadius: '14px',
  },

  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },

  eyebrow: {
    margin: 0,
    fontSize: '10px',
    fontWeight: 700,
    letterSpacing: '1px',
    color: COLORS.lavender,
    textTransform: 'uppercase',
  },

  heading: {
    margin: '4px 0 0',
    color: COLORS.text,
    fontSize: '16px',
    fontWeight: 600,
  },

  description: {
    margin: 0,
    color: COLORS.muted,
    fontSize: '12px',
    lineHeight: 1.6,
  },

  statistics: {
    display: 'grid',
    gridTemplateColumns:
      'repeat(2, minmax(0, 1fr))',
    gap: '8px',
  },

  statistic: {
    display: 'grid',
    minWidth: 0,
    gap: '7px',
    padding: '11px',
    background: COLORS.surface,
    border: `1px solid ${COLORS.border}`,
    borderRadius: '10px',
  },

  statisticLabel: {
    fontSize: '11px',
    color: COLORS.muted,
  },

  statisticValue: {
    fontSize: '24px',
    fontWeight: 600,
    lineHeight: 1,
    fontVariantNumeric: 'tabular-nums',
  },

  list: {
    display: 'grid',
    gap: '8px',
    maxHeight: '280px',
    overflowY: 'auto',
    overscrollBehavior: 'contain',
  },

  item: {
    minWidth: 0,
    display: 'grid',
    gap: '7px',
    padding: '10px',
    background: COLORS.surface,
    border: `1px solid ${COLORS.border}`,
    borderRadius: '10px',
  },

  itemHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
  },

  itemName: {
    color: COLORS.text,
    fontSize: '12px',
    fontWeight: 600,
    overflowWrap: 'anywhere',
  },

  itemDetail: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '6px',
    fontSize: '11px',
    color: COLORS.muted,
    overflowWrap: 'anywhere',
  },

  button: {
    width: '100%',
    minHeight: '44px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '11px',
    border: `1px solid ${COLORS.border}`,
    borderRadius: '10px',
    fontSize: '12px',
    fontWeight: 600,
    fontFamily: 'inherit',
    color: COLORS.text,
    background: COLORS.purple,
  },

  notice: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '8px',
    padding: '10px',
    border: `1px solid ${COLORS.border}`,
    borderRadius: '10px',
    fontSize: '11px',
    lineHeight: 1.6,
    overflowWrap: 'anywhere',
  },
}

function getAuthor(draft) {
  return typeof draft?.registeredBy === 'string'
    ? draft.registeredBy.trim()
    : ''
}

function Statistic({
  label,
  value,
  color,
}) {
  return (
    <div style={styles.statistic}>
      <span style={styles.statisticLabel}>
        {label}
      </span>

      <span
        style={{
          ...styles.statisticValue,
          color,
        }}
      >
        {value}
      </span>
    </div>
  )
}

function DraftItem({
  draft,
  errors = EMPTY_ITEMS,
}) {
  const author = getAuthor(draft)

  const ready =
    Boolean(author) &&
    errors.length === 0

  const Icon = ready
    ? CheckCircle2
    : AlertCircle

  const color = ready
    ? COLORS.draft
    : COLORS.warning

  return (
    <div style={styles.item}>
      <div style={styles.itemHeader}>
        <Icon
          size={15}
          color={color}
          style={{ flexShrink: 0 }}
          aria-hidden="true"
        />

        <span style={styles.itemName}>
          {draft.name ||
            draft.landmarkId}
        </span>
      </div>

      <div style={styles.itemDetail}>
        <span>
          {author || 'Author required'}
        </span>

        <span
          style={{
            color,
            fontWeight: 600,
          }}
        >
          {ready ? 'Ready' : 'Incomplete'}
        </span>
      </div>

      {errors.map((error, index) => (
        <span
          key={`${index}-${error}`}
          style={{
            color: COLORS.error,
            fontSize: '11px',
            lineHeight: 1.5,
            overflowWrap: 'anywhere',
          }}
        >
          {error}
        </span>
      ))}
    </div>
  )
}

function Notice({
  type = 'warning',
  children,
}) {
  const color =
    type === 'success'
      ? COLORS.success
      : type === 'error'
        ? COLORS.error
        : COLORS.warning

  const Icon =
    type === 'success'
      ? CheckCircle2
      : type === 'error'
        ? AlertCircle
        : ShieldAlert

  return (
    <div
      role={
        type === 'error'
          ? 'alert'
          : 'status'
      }
      style={{
        ...styles.notice,
        color,
      }}
    >
      <Icon
        size={16}
        style={{ flexShrink: 0 }}
        aria-hidden="true"
      />

      <div style={{ minWidth: 0 }}>
        {children}
      </div>
    </div>
  )
}

export default function LandmarkBatchRegistration({
  drafts = EMPTY_ITEMS,
  structureName = '',
  captureEnabled = false,
  disabled = false,
  onRegisterBatch,
}) {
  const [saving, setSaving] =
    useState(false)

  const [result, setResult] =
    useState(null)

  const availableDrafts =
    Array.isArray(drafts)
      ? drafts
      : EMPTY_ITEMS

  const total =
    availableDrafts.length

  const readyCount =
    availableDrafts.filter(
      draft => Boolean(getAuthor(draft))
    ).length

  const incompleteCount =
    total - readyCount

  const canRegister =
    total > 0 &&
    incompleteCount === 0 &&
    !captureEnabled &&
    !disabled &&
    !saving &&
    typeof onRegisterBatch === 'function'

  async function handleRegisterBatch() {
    if (!canRegister) return

    const confirmed = window.confirm(
      `Register all ${total} captured landmarks for ${
        structureName ||
        'the selected structure'
      }?\n\n` +
      'All registrations will remain pending anatomical review.\n\n' +
      'If any registration fails validation, no landmarks will be registered.'
    )

    if (!confirmed) return

    setSaving(true)
    setResult(null)

    try {
      const response =
        await onRegisterBatch()

      if (response?.success !== true) {
        setResult({
          type: 'error',

          message:
            Array.isArray(response?.errors) &&
            response.errors.length > 0
              ? response.errors.join(' ')
              : 'Batch registration was not confirmed.',

          rejected:
            Array.isArray(response?.rejected)
              ? response.rejected
              : EMPTY_ITEMS,
        })

        return
      }

      setResult({
        type: 'success',

        message:
          `${response.registeredCount} landmarks registered successfully. Anatomical review remains pending.`,

        rejected: EMPTY_ITEMS,
      })
    } catch (error) {
      setResult({
        type: 'error',

        message:
          error?.message ||
          'Unable to complete batch registration.',

        rejected: EMPTY_ITEMS,
      })
    } finally {
      setSaving(false)
    }
  }



  return (
    <section
      aria-label="Batch landmark registration"
      aria-busy={saving}
      style={styles.container}
    >
      <div style={styles.header}>
        <Layers3
          size={20}
          color={COLORS.lavender}
          aria-hidden="true"
        />

        <div style={{ minWidth: 0 }}>
          <p style={styles.eyebrow}>
            Landmark workspace
          </p>

          <h3 style={styles.heading}>
            Batch registration
          </h3>
        </div>
      </div>

      <p style={styles.description}>
        Register multiple captured
        landmarks belonging to{' '}
        {structureName ||
          'the selected structure'}.
        Individual coordinates, authors
        and notes will be preserved.
      </p>

      <div style={styles.statistics}>
        <Statistic
          label="Captured drafts"
          value={total}
          color={COLORS.draft}
        />

        <Statistic
          label="Authors completed"
          value={readyCount}
          color={COLORS.success}
        />
      </div>

      {total === 0 && (
        <Notice>
          No captured drafts are available.
          Select an anatomical landmark,
          capture its surface position,
          and save its registration metadata.
          Repeat for additional landmarks
          to register them together.
        </Notice>
      )}

      {total > 0 && (
        <>
          <div
            style={styles.list}
            aria-label="Drafts awaiting registration"
          >
            {availableDrafts.map(draft => {
              const errors =
                result?.rejected
                  ?.filter(
                    item =>
                      item.landmarkId ===
                      draft.landmarkId
                  )
                  .flatMap(
                    item =>
                      item.errors ||
                      EMPTY_ITEMS
                  ) || EMPTY_ITEMS

              return (
                <DraftItem
                  key={draft.key}
                  draft={draft}
                  errors={errors}
                />
              )
            })}
          </div>

          {incompleteCount > 0 && (
            <Notice>
              {incompleteCount}{' '}
              {incompleteCount === 1
                ? 'draft requires'
                : 'drafts require'}{' '}
              a registration author.
              Select each incomplete
              landmark and enter its
              author before continuing.
            </Notice>
          )}

          {captureEnabled && (
            <Notice>
              Finish surface capture
              before registering the batch.
            </Notice>
          )}

          <button
            type="button"
            disabled={!canRegister}
            onClick={handleRegisterBatch}
            style={{
              ...styles.button,

              opacity:
                canRegister ? 1 : 0.5,

              cursor:
                canRegister
                  ? 'pointer'
                  : 'not-allowed',
            }}
          >
            {saving ? (
              <LoaderCircle
                size={16}
                aria-hidden="true"
              />
            ) : (
              <Save
                size={16}
                aria-hidden="true"
              />
            )}

            {saving
              ? 'Registering landmarks...'
              : `Batch register ${total} ${
                  total === 1
                    ? 'landmark'
                    : 'landmarks'
                }`}
          </button>
        </>
      )}

      {total === 0 && (
        <button
          type="button"
          disabled
          style={{
            ...styles.button,
            opacity: 0.5,
            cursor: 'not-allowed',
          }}
        >
          <Save
            size={16}
            aria-hidden="true"
          />
          Register captured landmarks (0)
        </button>
      )}

      {result && (
        <Notice type={result.type}>
          {result.message}
        </Notice>
      )}

      <Notice>
        Registration does not establish
        anatomical accuracy. All newly
        registered landmarks remain
        pending anatomical review.
      </Notice>
    </section>
  )
}