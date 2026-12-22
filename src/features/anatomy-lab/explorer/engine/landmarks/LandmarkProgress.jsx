import {
  Activity,
  CheckCircle2,
  MapPin,
  ShieldCheck,
} from 'lucide-react'

/* =========================================================
   NOTAGOODPHYSIO — LANDMARK PROGRESS
   Shared anatomical registration progress interface
========================================================= */

const COLORS = Object.freeze({
  background: '#30213F',
  surface: '#39294A',
  border: 'rgba(201, 182, 217, 0.22)',
  text: '#FAF8F4',
  muted: '#B9ABC8',
  lavender: '#DCCBE9',
  draft: '#75E0CF',
  registered: '#E4BD83',
  verified: '#B58BE3',
  track: '#241A30',
})

export const LANDMARK_STATUS_LABELS = Object.freeze({
  empty: 'Not captured',
  captured: 'Draft',
  registered: 'Pending review',
  verified: 'Verified',
})

export function getLandmarkStatusLabel(status) {
  return (
    LANDMARK_STATUS_LABELS[status] ||
    'Not captured'
  )
}

const styles = {
  container: {
    width: '100%',
    minWidth: 0,
    boxSizing: 'border-box',
    padding: '14px',
    display: 'grid',
    gap: '14px',
    background: COLORS.background,
    border: `1px solid ${COLORS.border}`,
    borderRadius: '14px',
    color: COLORS.text,
  },

  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '9px',
  },

  eyebrow: {
    margin: 0,
    color: COLORS.lavender,
    fontSize: '10px',
    fontWeight: 700,
    letterSpacing: '1px',
    textTransform: 'uppercase',
  },

  heading: {
    color: COLORS.text,
    margin: '4px 0 0',
    fontSize: '15px',
    fontWeight: 600,
    overflowWrap: 'anywhere',
  },

  progressHeading: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '8px',
    fontSize: '12px',
    color: COLORS.muted,
  },

  percentage: {
    color: COLORS.text,
    fontSize: '20px',
    fontWeight: 600,
    fontVariantNumeric: 'tabular-nums',
  },

  track: {
    display: 'flex',
    width: '100%',
    height: '8px',
    overflow: 'hidden',
    background: COLORS.track,
    borderRadius: '999px',
  },

  grid: {
    display: 'grid',
    gridTemplateColumns:
      'repeat(2, minmax(0, 1fr))',
    gap: '8px',
  },

  statistic: {
    minWidth: 0,
    display: 'grid',
    gap: '7px',
    padding: '10px',
    background: COLORS.surface,
    border: `1px solid ${COLORS.border}`,
    borderRadius: '10px',
  },

  statisticLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '11px',
    color: COLORS.muted,
    overflowWrap: 'anywhere',
  },

  statisticValue: {
    fontSize: '23px',
    fontWeight: 600,
    lineHeight: 1,
    fontVariantNumeric: 'tabular-nums',
  },

  divider: {
    height: '1px',
    background: COLORS.border,
  },

  detailRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '6px',
    fontSize: '11px',
    color: COLORS.muted,
  },

  detailValue: {
    fontWeight: 600,
    fontVariantNumeric: 'tabular-nums',
  },

  footer: {
    display: 'grid',
    gap: '6px',
    fontSize: '11px',
    lineHeight: 1.6,
    color: COLORS.muted,
  },
}

function safeCount(value) {
  return Number.isFinite(value)
    ? Math.max(0, Math.floor(value))
    : 0
}

function safePercentage(value) {
  return Number.isFinite(value)
    ? Math.min(100, Math.max(0, value))
    : 0
}

function Statistic({
  label,
  value,
  color,
  icon: Icon,
}) {
  return (
    <div style={styles.statistic}>
      <div style={styles.statisticLabel}>
        {Icon && (
          <Icon
            size={13}
            color={color}
            aria-hidden="true"
          />
        )}

        <span>{label}</span>
      </div>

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

function ProgressSegment({
  value,
  total,
  color,
}) {
  if (!total || !value) return null

  return (
    <div
      aria-hidden="true"
      style={{
        flexShrink: 0,
        width: `${safePercentage(
          (value / total) * 100
        )}%`,
        height: '100%',
        background: color,
        transition: 'width 180ms ease',
      }}
    />
  )
}

function DetailRow({
  label,
  value,
  color = COLORS.text,
}) {
  return (
    <div style={styles.detailRow}>
      <span>{label}</span>

      <span
        style={{
          ...styles.detailValue,
          color,
        }}
      >
        {value}
      </span>
    </div>
  )
}

export default function LandmarkProgress({
  progress = null,
  structureName = '',
}) {
  if (!progress?.success) {
    return null
  }

  const total = safeCount(progress.total)

  if (total === 0) {
    return null
  }

  const captured = safeCount(progress.captured)

  const registered = safeCount(
    progress.registered
  )

  const verified = safeCount(progress.verified)

  const completed = safeCount(
    progress.completed
  )

  const remaining = safeCount(
    progress.remaining
  )

  const percentage = safePercentage(
    progress.percentage
  )

  const registrationPercentage =
    safePercentage(
      progress.registrationPercentage
    )

  const verificationPercentage =
    safePercentage(
      progress.verificationPercentage
    )

  const registeredTotal =
    registered + verified

  return (
    <section
      style={styles.container}
      aria-label="Anatomical landmark progress"
    >
      <div style={styles.header}>
        <Activity
          size={19}
          color={COLORS.lavender}
          aria-hidden="true"
        />

        <div style={{ minWidth: 0 }}>
          <p style={styles.eyebrow}>
            Landmark progress
          </p>

          <h3 style={styles.heading}>
            {structureName ||
              'Selected structure'}
          </h3>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gap: '8px',
        }}
      >
        <div style={styles.progressHeading}>
          <span>Capture coverage</span>

          <span style={styles.percentage}>
            {percentage}%
          </span>
        </div>

        <div
          role="progressbar"
          aria-label="Landmark capture coverage"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={Math.min(
            completed,
            total
          )}
          aria-valuetext={`${completed} of ${total} landmarks captured or registered`}
          style={styles.track}
        >
          <ProgressSegment
            value={verified}
            total={total}
            color={COLORS.verified}
          />

          <ProgressSegment
            value={registered}
            total={total}
            color={COLORS.registered}
          />

          <ProgressSegment
            value={captured}
            total={total}
            color={COLORS.draft}
          />
        </div>
      </div>

      <div style={styles.grid}>
        <Statistic
          label="Total landmarks"
          value={total}
          color={COLORS.text}
          icon={Activity}
        />

        <Statistic
          label="Captured drafts"
          value={captured}
          color={COLORS.draft}
          icon={MapPin}
        />

        <Statistic
          label="Pending review"
          value={registered}
          color={COLORS.registered}
          icon={CheckCircle2}
        />

        <Statistic
          label="Verified"
          value={verified}
          color={COLORS.verified}
          icon={ShieldCheck}
        />
      </div>

      <div style={styles.divider} />

      <DetailRow
        label="Registration progress"
        value={`${registeredTotal}/${total} (${registrationPercentage}%)`}
        color={COLORS.registered}
      />

      <DetailRow
        label="Anatomical verification"
        value={`${verified}/${total} (${verificationPercentage}%)`}
        color={COLORS.verified}
      />

      <DetailRow
        label="Landmarks not captured"
        value={remaining}
      />

      <div style={styles.divider} />

      <div style={styles.footer}>
        <span>
          {completed} of {total} landmarks
          have captured or registered
          coordinates.
        </span>

        <span>
          Captured and registered coordinates
          require anatomical review before
          being considered verified.
        </span>
      </div>
    </section>
  )
}