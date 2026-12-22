import LandmarkBatchRegistration from './LandmarkBatchRegistration.jsx'

import LandmarkProgress, {
  getLandmarkStatusLabel,
} from './LandmarkProgress.jsx'


import { useEffect, useMemo, useState } from 'react'

import {
  Crosshair,
  MapPin,
  MousePointer2,
  RotateCcw,
  Save,
  ShieldAlert,
  CheckCircle2,
  AlertCircle,
  X,
} from 'lucide-react'

import {
  createLandmarkRegistration,
  validateLandmarkRegistration,
  LANDMARK_REGISTRATION_STATUS,
} from './landmarkRegistry.js'

/* =========================================================
   NOTAGOODPHYSIO
   SHARED ANATOMICAL LANDMARK CAPTURE TOOL
   Foundation v1.1
   Continuous capture interface
========================================================= */

const EMPTY_ITEMS = Object.freeze([])

const THEME = {
  background: '#30213F',
  surface: '#39294A',
  input: '#241A30',
  border: 'rgba(201, 182, 217, 0.22)',
  purple: '#70518D',
  lavender: '#DCCBE9',
  text: '#FAF8F4',
  muted: '#B9ABC8',
  beige: '#E8DDCA',
  success: '#A9D4B5',
  warning: '#E4BD83',
  error: '#F2A7A7',
}

/* =========================================================
   SHARED STYLES
========================================================= */

const styles = {
  panel: {
    width: '100%',
    minWidth: 0,
    maxWidth: '100%',
    boxSizing: 'border-box',
    background: THEME.background,
    color: THEME.text,
    border: `1px solid ${THEME.border}`,
    borderRadius: '14px',
    overflow: 'hidden',
    fontFamily: 'inherit',
  },

  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    padding: '16px',
    borderBottom: `1px solid ${THEME.border}`,
  },

  body: {
    display: 'grid',
    gap: '16px',
    padding: '16px',
    minWidth: 0,
  },

  section: {
    display: 'grid',
    gap: '10px',
    minWidth: 0,
  },

  eyebrow: {
    fontSize: '10px',
    fontWeight: 700,
    letterSpacing: '1.2px',
    textTransform: 'uppercase',
    color: THEME.lavender,
  },

  title: {
    margin: 0,
    color: THEME.text,
    fontSize: '17px',
    fontWeight: 600,
    lineHeight: 1.4,
  },

  text: {
    margin: 0,
    fontSize: '12px',
    lineHeight: 1.7,
    color: THEME.muted,
    overflowWrap: 'anywhere',
  },

  label: {
    display: 'grid',
    gap: '7px',
    fontSize: '12px',
    fontWeight: 500,
    color: THEME.beige,
  },

  input: {
    width: '100%',
    minWidth: 0,
    minHeight: '44px',
    boxSizing: 'border-box',
    padding: '10px 12px',
    background: THEME.input,
    color: THEME.text,
    border: `1px solid ${THEME.border}`,
    borderRadius: '8px',
    fontFamily: 'inherit',
    fontSize: '13px',
  },

  button: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    minHeight: '44px',
    padding: '10px 14px',
    borderRadius: '8px',
    border: `1px solid ${THEME.border}`,
    background: THEME.surface,
    color: THEME.text,
    fontFamily: 'inherit',
    fontSize: '12px',
    fontWeight: 600,
    cursor: 'pointer',
    boxSizing: 'border-box',
  },

  card: {
    display: 'grid',
    gap: '9px',
    padding: '12px',
    background: THEME.input,
    border: `1px solid ${THEME.border}`,
    borderRadius: '9px',
    minWidth: 0,
  },

  actions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },

  coordinates: {
    display: 'grid',
    gridTemplateColumns:
      'repeat(auto-fit, minmax(70px, 1fr))',
    gap: '7px',
  },
}

/* =========================================================
   UTILITIES
========================================================= */

function formatCoordinate(value) {
  return Number.isFinite(value)
    ? value.toFixed(6)
    : 'Unavailable'
}

function formatValue(value) {
  if (value === null || value === undefined) {
    return 'Unavailable'
  }

  if (Array.isArray(value)) {
    return value.length
      ? value.join(', ')
      : 'Unavailable'
  }

  return String(value)
}

function hasValidVector(value) {
  return (
    Array.isArray(value) &&
    value.length === 3 &&
    value.every(Number.isFinite)
  )
}

/* =========================================================
   SHARED INTERFACE COMPONENTS
========================================================= */

function ActionButton({
  children,
  icon: Icon,
  onClick,
  disabled = false,
  primary = false,
  active = false,
  fullWidth = false,
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={active ? true : undefined}
      onClick={onClick}
      style={{
        ...styles.button,
        width: fullWidth ? '100%' : undefined,
        flex: fullWidth ? undefined : '1 1 110px',
        background:
          primary || active
            ? THEME.purple
            : THEME.surface,
        opacity: disabled ? 0.45 : 1,
        cursor: disabled
          ? 'not-allowed'
          : 'pointer',
      }}
    >
      {Icon && (
        <Icon
          size={16}
          aria-hidden="true"
        />
      )}

      {children}
    </button>
  )
}

function StatusMessage({
  children,
  type = 'warning',
}) {
  const Icon =
    type === 'success'
      ? CheckCircle2
      : type === 'error'
        ? AlertCircle
        : ShieldAlert

  const color =
    type === 'success'
      ? THEME.success
      : type === 'error'
        ? THEME.error
        : THEME.warning

  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      style={{
        ...styles.card,
        display: 'flex',
        alignItems: 'flex-start',
        gap: '9px',
        color,
      }}
    >
      <Icon
        size={16}
        style={{ flexShrink: 0 }}
        aria-hidden="true"
      />

      <div
        style={{
          fontSize: '12px',
          lineHeight: 1.6,
          overflowWrap: 'anywhere',
        }}
      >
        {children}
      </div>
    </div>
  )
}

function DetailRow({ label, value }) {
  return (
    <div
      style={{
        display: 'grid',
        gap: '4px',
      }}
    >
      <span
        style={{
          fontSize: '10px',
          color: THEME.muted,
        }}
      >
        {label}
      </span>

      <span
        style={{
          fontSize: '12px',
          color: THEME.text,
          overflowWrap: 'anywhere',
        }}
      >
        {formatValue(value)}
      </span>
    </div>
  )
}

function VectorDisplay({
  title,
  vector,
}) {
  return (
    <div style={styles.section}>
      <span style={styles.eyebrow}>
        {title}
      </span>

      {hasValidVector(vector) ? (
        <div style={styles.coordinates}>
          {['X', 'Y', 'Z'].map(
            (axis, index) => (
              <div
                key={axis}
                style={{
                  ...styles.card,
                  padding: '9px',
                }}
              >
                <span
                  style={{
                    fontSize: '10px',
                    color: THEME.lavender,
                    fontWeight: 700,
                  }}
                >
                  {axis}
                </span>

                <span
                  style={{
                    fontSize: '11px',
                    fontFamily: 'monospace',
                    overflowWrap: 'anywhere',
                  }}
                >
                  {formatCoordinate(
                    vector[index]
                  )}
                </span>
              </div>
            )
          )}
        </div>
      ) : (
        <p style={styles.text}>
          No valid vector available.
        </p>
      )}
    </div>
  )
}

/* =========================================================
   CAPTURE PREVIEW
========================================================= */

function CapturePreview({ geometry }) {
  if (!geometry) {
    return (
      <div
        style={{
          ...styles.card,
          padding: '22px 12px',
          textAlign: 'center',
          justifyItems: 'center',
        }}
      >
        <MapPin
          size={28}
          color={THEME.lavender}
          aria-hidden="true"
        />

        <strong style={{ fontSize: '13px' }}>
          No surface captured
        </strong>

        <p style={styles.text}>
          Activate capture mode and select a
          point on the anatomical structure.
        </p>
      </div>
    )
  }

  return (
    <div style={styles.section}>
      <StatusMessage type="success">
        Draft surface coordinates saved locally.
        This position has not yet been
        anatomically verified.
      </StatusMessage>

      <VectorDisplay
        title="Mesh-local position"
        vector={geometry.position}
      />

      <VectorDisplay
        title="Surface normal"
        vector={geometry.normal}
      />

      <div style={styles.card}>
        <DetailRow
          label="Mesh identifier"
          value={geometry.meshId}
        />

        <DetailRow
          label="Coordinate space"
          value={geometry.coordinateSpace}
        />

        <DetailRow
          label="Geometry units"
          value={geometry.units}
        />

        <DetailRow
          label="Face indices"
          value={geometry.faceIndices}
        />

        <DetailRow
          label="Vertex indices"
          value={geometry.vertexIndices}
        />

        <DetailRow
          label="Asset identifier"
          value={geometry.assetId}
        />

        <DetailRow
          label="Asset version"
          value={geometry.assetVersion}
        />
      </div>
    </div>
  )
}

/* =========================================================
   LANDMARK CAPTURE TOOL
========================================================= */

function LandmarkCaptureTool({
  metadataBuffers,
  setMetadataBuffers,
  metadataSaving,
  setMetadataSaving,
  metadataError,
  setMetadataError,
  open = false,

  system = 'osteology',

  structureId = null,
  structureName = null,
  academicId = null,
  side = null,

  landmarks = EMPTY_ITEMS,
  allowedMeshIds = EMPTY_ITEMS,

  assetId = null,
  assetVersion = null,
  units = null,

  captureEnabled = false,
  capturedGeometry = null,

  existingRegistrations = EMPTY_ITEMS,

  onCaptureModeChange,
  onClearCapture,
  onSaveRegistration,
  onClose,

  selectedLandmarkId = '',
  onSelectedLandmarkChange,
  activeDraft = null,
  landmarkProgress = null,
  batchDrafts = EMPTY_ITEMS,
  onRegisterBatch,
  onDraftMetadataChange,
}) {

  const landmarkStatusMap = useMemo(
    () =>
      new Map(
        (landmarkProgress?.items || []).map(
          item => [
            item.landmarkId,
            item.status,
          ]
        )
      ),
    [landmarkProgress]
  )

  const savedRegisteredBy =
    activeDraft?.registeredBy ?? ''

  const savedNotes =
    activeDraft?.notes ?? ''

  const activeDraftKey =
    activeDraft?.key ?? null



  const currentBuffer =
    activeDraftKey
      ? metadataBuffers[activeDraftKey]
      : null

  const registeredBy =
    currentBuffer?.registeredBy ??
    savedRegisteredBy

  const notes =
    currentBuffer?.notes ??
    savedNotes

  const metadataDirty = Boolean(
    activeDraftKey &&
    (
      registeredBy !== savedRegisteredBy ||
      notes !== savedNotes
    )
  )

  const hasBufferedMetadata = Boolean(
    currentBuffer
  )

  const hasBufferedBatchMetadata =
    batchDrafts.some(
      draft =>
        Object.hasOwn(metadataBuffers, draft.key)
    )

  const canEditMetadata = Boolean(
    activeDraft &&
    capturedGeometry &&
    typeof onDraftMetadataChange === 'function'
  )

  const [saveStatus, setSaveStatus] =
    useState(null)

  const [saving, setSaving] =
    useState(false)

  function updateMetadataBuffer(changes) {
    if (
      !activeDraftKey ||
      !canEditMetadata ||
      metadataSaving ||
      saving
    ) {
      return
    }

    setMetadataError(null)

    setMetadataBuffers(previous => ({
      ...previous,

      [activeDraftKey]: {
        registeredBy: savedRegisteredBy,
        notes: savedNotes,
        ...previous[activeDraftKey],
        ...changes,
      },
    }))
  }

  function clearMetadataBuffer(key) {
    if (!key) return

    setMetadataBuffers(previous => {
      const next = { ...previous }

      delete next[key]

      return next
    })
  }

  async function handleSaveMetadata() {
    if (
      !canEditMetadata ||
      !metadataDirty ||
      metadataSaving ||
      saving ||
      captureEnabled
    ) {
      return
    }

    const key = activeDraftKey

    setMetadataSaving(true)
    setMetadataError(null)

    try {
      const result =
        await onDraftMetadataChange({
          registeredBy,
          notes,
        })

      if (result?.success !== true) {
        throw new Error(
          result?.errors?.join(' ') ||
          'Metadata could not be saved.'
        )
      }

      clearMetadataBuffer(key)
    } catch (error) {
      setMetadataError(
        error?.message ||
        'Metadata could not be saved.'
      )
    } finally {
      setMetadataSaving(false)
    }
  }

  useEffect(() => {
    if (
      activeDraftKey &&
      currentBuffer &&
      !metadataDirty &&
      !metadataSaving
    ) {
      setMetadataBuffers(previous => {
        const next = { ...previous }

        delete next[activeDraftKey]

        return next
      })
    }
  }, [
    activeDraftKey,
    currentBuffer,
    metadataDirty,
    metadataSaving,
  ])



  const availableLandmarks = useMemo(
    () =>
      Array.isArray(landmarks)
        ? landmarks.filter(
            item =>
              item &&
              typeof item.id === 'string' &&
              item.id.trim().length > 0 &&
              typeof item.name === 'string'
          )
        : EMPTY_ITEMS,
    [landmarks]
  )

  const selectedLandmark = useMemo(
    () =>
      availableLandmarks.find(
        item =>
          item.id === selectedLandmarkId
      ) || null,
    [
      availableLandmarks,
      selectedLandmarkId,
    ]
  )

  /* Reset local selection when the
     anatomical structure changes. */

  useEffect(() => {
    setSaveStatus(null)
  }, [
    system,
    structureId,
    academicId,
    assetId,
    assetVersion,
  ])

  useEffect(() => {
    setSaveStatus(current =>
      current?.type === 'success'
        ? current
        : null
    )
  }, [capturedGeometry])

  useEffect(() => {
    setSaveStatus(null)
  }, [
    selectedLandmarkId,
    registeredBy,
    notes,
  ])

  const meshIds = Array.isArray(
    allowedMeshIds
  )
    ? allowedMeshIds
    : EMPTY_ITEMS

  const hasAssetIdentity = Boolean(
    assetId &&
    assetVersion &&
    units
  )

  const hasStructureIdentity = Boolean(
    structureId &&
    academicId &&
    meshIds.length
  )

  const captureMatchesStructure = Boolean(
    capturedGeometry &&
    meshIds.includes(
      capturedGeometry.meshId
    ) &&
    capturedGeometry.assetId === assetId &&
    capturedGeometry.assetVersion ===
      assetVersion &&
    capturedGeometry.units === units &&
    capturedGeometry.coordinateSpace ===
      'mesh-local' &&
    hasValidVector(
      capturedGeometry.position
    )
  )

  const existingRegistration = useMemo(
    () => {
      if (
        !selectedLandmark ||
        !Array.isArray(existingRegistrations)
      ) {
        return null
      }

      return (
        existingRegistrations.find(
          record =>
            record.structureId ===
              structureId &&
            record.landmarkId ===
              selectedLandmark.id &&
            record.geometry?.assetId ===
              assetId &&
            record.geometry?.assetVersion ===
              assetVersion
        ) || null
      )
    },
    [
      selectedLandmark,
      existingRegistrations,
      structureId,
      assetId,
      assetVersion,
    ]
  )

  const canCapture = Boolean(
    hasAssetIdentity &&
    hasStructureIdentity &&
    selectedLandmark &&
    !existingRegistration &&
    !saving &&
    !metadataSaving &&
    !hasBufferedMetadata &&
    typeof onCaptureModeChange ===
      'function' &&
    typeof onClearCapture === 'function'
  )

  const canSave = Boolean(
    canCapture &&
    captureMatchesStructure &&
    registeredBy.trim() &&
    typeof onSaveRegistration ===
      'function' &&
    !captureEnabled
  )

  function confirmDiscardCapture() {
    if (!capturedGeometry) {
      return true
    }

    return window.confirm(
      'Delete the saved landmark draft? ' +
      'The current surface capture will be lost.'
    )
  }

  function handleLandmarkChange(event) {
    if (saving || metadataSaving) {
      return
    }

    setMetadataError(null)

    const nextLandmarkId =
      event.target.value

    if (
      nextLandmarkId === selectedLandmarkId
    ) {
      return
    }

    onSelectedLandmarkChange?.(
      nextLandmarkId
    )

    setSaveStatus(null)
  }

  function handleCaptureToggle() {
    if (saving || metadataSaving) return

    if (captureEnabled) {
      onCaptureModeChange?.(false)
      return
    }

    if (!canCapture) return

    // Preserve existing coordinates when
    // resuming capture. The next valid
    // surface click replaces the draft.

    setSaveStatus(null)

    onCaptureModeChange?.(true)
  }

  function handleClearCapture() {
    if (
      saving ||
      metadataSaving ||
      hasBufferedMetadata
    ) {
      return
    }

    if (!confirmDiscardCapture()) {
      return
    }

    onCaptureModeChange?.(false)
    onClearCapture?.()
    setSaveStatus(null)
  }

  function handleClose() {
    if (saving || metadataSaving) {
      return
    }

    onClose?.()
  }

  async function handleSave() {
    if (!canSave || saving) return

    const record =
      createLandmarkRegistration({
        landmarkId: selectedLandmark.id,

        structureId,
        academicId,
        system,

        name: selectedLandmark.name,

        region:
          selectedLandmark.region || '',

        side,

        displayType: 'point',

        geometry: {
          ...capturedGeometry,
        },

        registration: {
          status:
            LANDMARK_REGISTRATION_STATUS
              .PENDING_REVIEW,

          method:
            'interactive-surface-raycast',

          registeredBy:
            registeredBy.trim(),

          registeredAt:
            new Date().toISOString(),

          reviewedBy: '',
          reviewedAt: null,
          notes: notes.trim(),
        },

        referenceIds:
          selectedLandmark.referenceIds ||
          EMPTY_ITEMS,

        relatedStructureIds:
          selectedLandmark
            .relatedStructureIds ||
          EMPTY_ITEMS,

        attachmentIds:
          selectedLandmark.attachmentIds ||
          EMPTY_ITEMS,
      })

    const validation =
      validateLandmarkRegistration(record)

    if (!validation.valid) {
      setSaveStatus({
        type: 'error',
        message:
          validation.errors.join(' '),
      })

      return
    }

    setSaving(true)

    try {
      const result =
        await onSaveRegistration(record)

      if (result?.success !== true) {
        const message =
          Array.isArray(result?.errors)
            ? result.errors.join(' ')
            : 'The registration was not confirmed.'

        throw new Error(message)
      }

      setSaveStatus({
        type: 'success',
        message:
          'Registration accepted. Anatomical review remains pending.',
      })
    } catch (error) {
      setSaveStatus({
        type: 'error',
        message:
          error?.message ||
          'Unable to save the registration.',
      })
    } finally {
      setSaving(false)
    }
  }

  if (!open) return null

  return (
    <section
      aria-label="Anatomical landmark registration"
      style={styles.panel}
    >
      <header style={styles.header}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '11px',
            minWidth: 0,
          }}
        >
          <Crosshair
            size={23}
            color={THEME.lavender}
            aria-hidden="true"
          />

          <div style={{ minWidth: 0 }}>
            <div style={styles.eyebrow}>
              Development workspace
            </div>

            <h2 style={styles.title}>
              Landmark registration
            </h2>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            aria-label="Close landmark capture tool"
            disabled={
              saving ||
              metadataSaving
            }
            onClick={handleClose}
            style={{
              ...styles.button,
              width: '44px',
              padding: 0,
              flexShrink: 0,
            }}
          >
            <X
              size={18}
              aria-hidden="true"
            />
          </button>
        )}
      </header>

      <div style={styles.body}>
        <StatusMessage>
          Development and anatomical
          registration only. Captured
          coordinates must undergo anatomical
          review before being marked verified.
        </StatusMessage>

        {/* STRUCTURE CONTEXT */}

        <div style={styles.card}>
          <span style={styles.eyebrow}>
            Active anatomical structure
          </span>

          <strong
            style={{
              fontSize: '16px',
              overflowWrap: 'anywhere',
            }}
          >
            {structureName ||
              'No structure selected'}
          </strong>

          <DetailRow
            label="Anatomical system"
            value={system}
          />

          <DetailRow
            label="Structure identifier"
            value={structureId}
          />

          <DetailRow
            label="Academic identifier"
            value={academicId}
          />

          <DetailRow
            label="Allowed meshes"
            value={meshIds}
          />

          <DetailRow
            label="Side"
            value={side || 'Not specified'}
          />
        </div>

        {!hasStructureIdentity && (
          <StatusMessage type="error">
            Select a mapped anatomical
            structure before registering
            landmarks.
          </StatusMessage>
        )}

        {!hasAssetIdentity && (
          <StatusMessage type="error">
            Asset identifier, asset version
            and geometry units must be
            supplied before capture.
          </StatusMessage>
        )}

        {/* LANDMARK SELECTION */}

        <LandmarkProgress
          progress={landmarkProgress}
          structureName={structureName}
        />

        <LandmarkBatchRegistration
          drafts={batchDrafts}
          structureName={structureName}
          captureEnabled={captureEnabled}
          disabled={
            saving ||
            metadataSaving ||
            hasBufferedBatchMetadata
          }
          onRegisterBatch={onRegisterBatch}
        />

        <div style={styles.section}>
          <label style={styles.label}>
            Anatomical landmark

            <select
              value={selectedLandmarkId}
              onChange={handleLandmarkChange}
              disabled={
                saving ||
                metadataSaving ||
                availableLandmarks.length === 0
              }
              style={styles.input}
            >
              <option value="">
                Select a landmark
              </option>

              {availableLandmarks.map(
                landmark => (
                  <option
                    key={landmark.id}
                    value={landmark.id}
                  >
                    {landmark.name}
                    {' — '}
                    {getLandmarkStatusLabel(
                      landmarkStatusMap.get(
                        landmark.id
                      )
                    )}
                  </option>
                )
              )}
            </select>
          </label>

          <p style={styles.text}>
            {availableLandmarks.length}
            {' '}academic landmarks available
          </p>

          {selectedLandmark && (
            <div style={styles.card}>
              <strong
                style={{ fontSize: '13px' }}
              >
                {selectedLandmark.name}
              </strong>

              <DetailRow
                label="Anatomical region"
                value={
                  selectedLandmark.region
                }
              />

              {selectedLandmark.description && (
                <p style={styles.text}>
                  {selectedLandmark.description}
                </p>
              )}

              {selectedLandmark
                .anatomicalLocation && (
                <p style={styles.text}>
                  {
                    selectedLandmark
                      .anatomicalLocation
                  }
                </p>
              )}
            </div>
          )}

          {existingRegistration && (
            <StatusMessage>
              This landmark already has a
              registration for the current
              structure and asset version.
              Existing registrations cannot
              be overwritten using this tool.
            </StatusMessage>
          )}
        </div>

        {/* SURFACE CAPTURE */}

        <div style={styles.section}>
          <span style={styles.eyebrow}>
            Surface registration
          </span>

          <ActionButton
            icon={
              captureEnabled
                ? MousePointer2
                : Crosshair
            }
            primary
            active={captureEnabled}
            fullWidth
            disabled={
              saving ||
              (
                !captureEnabled &&
                !canCapture
              )
            }
            onClick={handleCaptureToggle}
          >
            {captureEnabled
              ? 'Finish surface capture'
              : capturedGeometry
                ? 'Resume surface capture'
                : 'Activate surface capture'}
          </ActionButton>

          {captureEnabled && (
            <StatusMessage type="success">
              {capturedGeometry
                ? 'Draft captured. Select another surface point to reposition it, or finish capture to review the coordinates.'
                : 'Capture mode active. Click or tap the intended anatomical point on the 3D model.'}
            </StatusMessage>
          )}

          {!captureEnabled &&
            captureMatchesStructure && (
              <StatusMessage type="success">
                Draft ready for review.
                Resume surface capture to
                adjust the position, or
                complete the registration
                metadata before saving.
              </StatusMessage>
            )}

          <CapturePreview
            geometry={capturedGeometry}
          />

          {capturedGeometry &&
            !captureMatchesStructure && (
              <StatusMessage type="error">
                Captured geometry does not
                match the selected structure
                or asset identity. Clear it
                and capture again.
              </StatusMessage>
            )}

          <ActionButton
            icon={RotateCcw}
            fullWidth
            disabled={
              saving ||
              metadataSaving ||
              hasBufferedMetadata ||
              (
                !capturedGeometry &&
                !captureEnabled
              )
            }
            onClick={handleClearCapture}
          >
            Discard captured coordinates
          </ActionButton>
        </div>

        {/* REGISTRATION METADATA */}

        <div style={styles.section}>
          <span style={styles.eyebrow}>
            Registration metadata
          </span>

          <label style={styles.label}>
            Registered by

            <input
              type="text"
              value={registeredBy}
              disabled={
                saving ||
                metadataSaving ||
                captureEnabled ||
                !canEditMetadata
              }
              onChange={event =>
                updateMetadataBuffer({
                  registeredBy: event.target.value,
                })
              }
              placeholder="Registrar name or identifier"
              maxLength={120}
              autoComplete="off"
              style={styles.input}
            />
          </label>

          <label style={styles.label}>
            Registration notes

            <textarea
              value={notes}
              disabled={
                saving ||
                metadataSaving ||
                captureEnabled ||
                !canEditMetadata
              }
              onChange={event =>
                updateMetadataBuffer({
                  notes: event.target.value,
                })
              }
              placeholder="Anatomical identification, orientation or review considerations..."
              rows={4}
              maxLength={2000}
              style={{
                ...styles.input,
                resize: 'vertical',
                minHeight: '90px',
                lineHeight: 1.6,
              }}
            />
          </label>

          {metadataError && (
            <StatusMessage type="error">
              {metadataError}
              {' '}Your typed metadata has been retained.
            </StatusMessage>
          )}

          {metadataDirty && (
            <StatusMessage>
              Unsaved metadata changes.
              Your input is retained within this
              workspace. Save or discard these
              changes before registration.
            </StatusMessage>
          )}

          {activeDraft && !metadataDirty &&
            !metadataSaving && (
              <StatusMessage type="success">
                Draft metadata matches saved data.
              </StatusMessage>
            )}

          <ActionButton
            icon={Save}
            primary
            fullWidth
            disabled={
              !canEditMetadata ||
              !metadataDirty ||
              metadataSaving ||
              saving ||
              captureEnabled
            }
            onClick={handleSaveMetadata}
          >
            {metadataSaving
              ? 'Saving draft metadata...'
              : 'Save draft metadata'}
          </ActionButton>

          {metadataDirty && (
            <ActionButton
              icon={RotateCcw}
              fullWidth
              disabled={metadataSaving || saving}
              onClick={() => {
                if (
                  window.confirm(
                    'Discard unsaved metadata changes?'
                  )
                ) {
                  clearMetadataBuffer(activeDraftKey)
                  setMetadataError(null)
                }
              }}
            >
              Discard metadata changes
            </ActionButton>
          )}

          <div style={styles.card}>
            <DetailRow
              label="Registration method"
              value="Interactive surface raycast"
            />

            <DetailRow
              label="Review status"
              value="Pending anatomical review"
            />

            <DetailRow
              label="Display geometry"
              value="Point landmark"
            />
          </div>
        </div>

        {/* SAVE REGISTRATION */}

        {saveStatus && (
          <StatusMessage
            type={saveStatus.type}
          >
            {saveStatus.message}
          </StatusMessage>
        )}

        <ActionButton
          icon={Save}
          primary
          fullWidth
          disabled={!canSave || saving}
          onClick={handleSave}
        >
          {saving
            ? 'Submitting registration...'
            : 'Save landmark registration'}
        </ActionButton>

        <p style={styles.text}>
          Select an anatomical landmark and
          capture its surface position.
          Finish capture before submitting.
          Review the coordinates, asset
          metadata and registrar details.
          All new registrations remain
          pending anatomical review.
          Storage is managed by the parent
          application.
        </p>
      </div>
    </section>
  )
}

export default LandmarkCaptureTool
