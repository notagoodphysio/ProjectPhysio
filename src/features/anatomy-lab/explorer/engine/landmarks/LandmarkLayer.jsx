
import {
  useState,
  useMemo,
  useRef,
  useEffect,
  useCallback,
} from 'react'

import {
  useThree,
  useFrame,
} from '@react-three/fiber'

import { Html } from '@react-three/drei'

import * as THREE from 'three'

import {
  resolveLandmarkWorldData,
  LANDMARK_REGISTRATION_STATUS,
} from './landmarkRegistry.js'

/* =========================================================
   NOTAGOODPHYSIO
   SHARED INTERACTIVE ANATOMICAL LANDMARK LAYER

   Version: 1.1.0

   Compatible with all six anatomical systems.
========================================================= */

const EMPTY_LANDMARKS = Object.freeze([])

const EMPTY_STRUCTURES = Object.freeze([])

const LANDMARK_THEME = Object.freeze({
  verified: '#B58BE3',
  pending: '#E4BD83',
  selected: '#FFFFFF',
  hovered: '#DCCBE9',

  labelBackground: '#30213F',
  labelBorder: '#70518D',
  labelText: '#FAF8F4',
  mutedText: '#C9B6D9',

  selectedBackground: '#70518D',
})

const MARKER_CONFIG = Object.freeze({
  defaultRadius: 5,
  hoveredRadius: 6.5,
  selectedRadius: 8,

  haloScale: 1.65,
  hitAreaScale: 2.4,

  labelOffset: 18,

  surfaceOffsetPixels: 1.5,
  occlusionTolerancePixels: 2,

  minWorldScale: 0.000001,
  maxWorldScale: 100,
})

/* =========================================================
   01. GENERAL UTILITIES
========================================================= */

function normaliseArray(value) {
  return Array.isArray(value)
    ? value
    : EMPTY_LANDMARKS
}

function getStatusLabel(status) {
  switch (status) {
    case LANDMARK_REGISTRATION_STATUS.VERIFIED:
      return 'Anatomically verified'

    case LANDMARK_REGISTRATION_STATUS.IN_REVIEW:
      return 'Under anatomical review'

    case LANDMARK_REGISTRATION_STATUS.REGISTERED:
      return 'Registered · Review pending'

    case LANDMARK_REGISTRATION_STATUS.PENDING_REVIEW:
      return 'Pending anatomical review'

    default:
      return 'Unverified landmark'
  }
}

function getMarkerColour({
  verified,
  selected,
  hovered,
}) {
  if (selected) {
    return LANDMARK_THEME.selected
  }

  if (hovered) {
    return LANDMARK_THEME.hovered
  }

  return verified
    ? LANDMARK_THEME.verified
    : LANDMARK_THEME.pending
}

/* =========================================================
   02. SCREEN-RELATIVE MARKER SIZING
========================================================= */

function getWorldUnitsPerPixel(
  camera,
  worldPosition,
  viewportHeight
) {
  if (
    !camera ||
    !worldPosition ||
    viewportHeight <= 0
  ) {
    return null
  }

  if (camera.isPerspectiveCamera) {
    const cameraSpacePosition =
      worldPosition.clone().applyMatrix4(
        camera.matrixWorldInverse
      )

    const depth = -cameraSpacePosition.z

    if (depth <= 0) return null

    const verticalFov =
      THREE.MathUtils.degToRad(
        camera.getEffectiveFOV()
      )

    return (
      2 *
      depth *
      Math.tan(verticalFov / 2)
    ) / viewportHeight
  }

  if (camera.isOrthographicCamera) {
    return (
      (camera.top - camera.bottom) /
      camera.zoom
    ) / viewportHeight
  }

  return null
}

/* =========================================================
   03. ANATOMICAL LABEL
========================================================= */

function LandmarkLabel({
  landmark,
  selected,
  hovered,
  showStatus,
  visible,
  onSelect,
}) {
  return (
    <Html
      position={[0, 0, 0]}
      center
      zIndexRange={[40, 10]}
      style={{
        pointerEvents: 'none',
        visibility: visible
          ? 'visible'
          : 'hidden',
      }}
    >
      <button
        type="button"
        aria-label={`Select ${landmark.name}`}
        aria-pressed={selected}
        tabIndex={visible ? 0 : -1}
        aria-hidden={!visible}
        onPointerDown={event => {
          event.stopPropagation()
        }}
        onClick={(event) => {
          event.stopPropagation()
          onSelect?.(landmark)
        }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',

          gap: '4px',

          transform:
            `translate(0, calc(-100% - ${MARKER_CONFIG.labelOffset}px))`,

          padding: selected
            ? '9px 12px'
            : '6px 9px',

          minHeight: '44px',

          maxWidth: '220px',
          width: 'max-content',

          border: `1px solid ${
            selected
              ? '#DCCBE9'
              : LANDMARK_THEME.labelBorder
          }`,

          borderRadius: '7px',

          background: selected
            ? LANDMARK_THEME.selectedBackground
            : LANDMARK_THEME.labelBackground,

          color: LANDMARK_THEME.labelText,

          fontFamily: 'inherit',
          textAlign: 'left',

          boxShadow:
            '0 4px 16px rgba(0, 0, 0, 0.24)',

          cursor: 'pointer',

          pointerEvents: visible
            ? 'auto'
            : 'none',

          opacity:
            selected || hovered ? 1 : 0.9,
        }}
      >
        <span
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '12px',
            fontWeight: selected ? 700 : 600,
            lineHeight: 1.4,
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: '6px',
              height: '6px',
              flexShrink: 0,
              borderRadius: '50%',
              background: landmark.verified
                ? LANDMARK_THEME.verified
                : LANDMARK_THEME.pending,
            }}
          />

          {landmark.name}
        </span>

        {showStatus && (
          <span
            style={{
              fontSize: '10px',
              lineHeight: 1.4,
              color: LANDMARK_THEME.mutedText,
            }}
          >
            {getStatusLabel(
              landmark.registrationStatus
            )}
          </span>
        )}
      </button>
    </Html>
  )
}

/* =========================================================
   04. INTERACTIVE LANDMARK MARKER
========================================================= */

function LandmarkMarker({
  landmark,
  model,
  selected = false,
  hovered = false,

  showLabels = true,
  showReviewStatus = true,

  markerSize = 1,

  onSelect,
  onHover,
}) {
  const anchorRef = useRef(null)
  const markerRef = useRef(null)
  const hitAreaRef = useRef(null)
  const labelAnchorRef = useRef(null)

  const visibleRef = useRef(false)

  const [surfaceVisible, setSurfaceVisible] =
    useState(false)

  const visibilityRaycaster = useMemo(
    () => new THREE.Raycaster(),
    []
  )

  const projectedPosition = useMemo(
    () => new THREE.Vector3(),
    []
  )

  const surfaceDirection = useMemo(
    () => new THREE.Vector3(),
    []
  )

  const labelOffset = useMemo(
    () => new THREE.Vector3(),
    []
  )

  const surfaceNormal = useMemo(
    () => landmark.normal
      ? new THREE.Vector3(
          ...landmark.normal
        ).normalize()
      : null,
    [landmark.normal]
  )

  const updateSurfaceVisibility = useCallback(
    visible => {
      if (visibleRef.current !== visible) {
        visibleRef.current = visible
        setSurfaceVisible(visible)
      }
    },
    []
  )

  const invalidate = useThree(
    state => state.invalidate
  )

  const worldPosition = useMemo(
    () => new THREE.Vector3(),
    []
  )

  const markerColour = getMarkerColour({
    verified: landmark.verified,
    selected,
    hovered,
  })

  const radius = selected
    ? MARKER_CONFIG.selectedRadius
    : hovered
      ? MARKER_CONFIG.hoveredRadius
      : MARKER_CONFIG.defaultRadius

  const showLabel =
    showLabels || selected || hovered

  /* -------------------------------------------------------
     Maintain consistent screen-relative marker dimensions.
  ------------------------------------------------------- */

  useFrame(({ camera, size }) => {
    const anchor = anchorRef.current
    const marker = markerRef.current
    const hitArea = hitAreaRef.current

    if (!anchor || !marker || !hitArea) {
      return
    }

    anchor.getWorldPosition(worldPosition)

    const unitsPerPixel =
      getWorldUnitsPerPixel(
        camera,
        worldPosition,
        size.height
      )

    function applyVisibility(visible) {
      marker.visible = visible
      hitArea.visible = visible
      updateSurfaceVisibility(visible)
    }

    if (
      !Number.isFinite(unitsPerPixel) ||
      unitsPerPixel <= 0 ||
      !model
    ) {
      applyVisibility(false)
      return
    }

    const scale = THREE.MathUtils.clamp(
      unitsPerPixel * radius * markerSize,
      MARKER_CONFIG.minWorldScale,
      MARKER_CONFIG.maxWorldScale
    )

    marker.scale.setScalar(scale)

    hitArea.scale.setScalar(
      scale * MARKER_CONFIG.hitAreaScale
    )

    projectedPosition
      .copy(worldPosition)
      .project(camera)

    const insideViewport =
      projectedPosition.x >= -1 &&
      projectedPosition.x <= 1 &&
      projectedPosition.y >= -1 &&
      projectedPosition.y <= 1 &&
      projectedPosition.z >= -1 &&
      projectedPosition.z <= 1

    if (!insideViewport) {
      applyVisibility(false)
      return
    }

    // Cast only against anatomical geometry.
    // Landmark spheres and labels are excluded.

    visibilityRaycaster.setFromCamera(
      projectedPosition,
      camera
    )

    surfaceDirection
      .copy(worldPosition)
      .sub(visibilityRaycaster.ray.origin)

    const targetDistance =
      surfaceDirection.dot(
        visibilityRaycaster.ray.direction
      )

    const tolerance = Math.max(
      unitsPerPixel *
        MARKER_CONFIG.occlusionTolerancePixels,
      0.000001
    )

    if (targetDistance <= 0) {
      applyVisibility(false)
      return
    }

    visibilityRaycaster.near = 0

    visibilityRaycaster.far = Math.max(
      0,
      targetDistance - tolerance
    )

    const intersections =
      visibilityRaycaster.intersectObject(
        model,
        true
      )

    const blocked = intersections.some(
      intersection => {
        if (!intersection.object.isMesh) {
          return false
        }

        let object = intersection.object

        while (object) {
          if (!object.visible) {
            return false
          }

          object = object.parent
        }

        return true
      }
    )

    applyVisibility(!blocked)

    if (labelAnchorRef.current) {
      if (surfaceNormal) {
        labelOffset.copy(surfaceNormal)
      } else {
        labelOffset
          .copy(
            visibilityRaycaster.ray.direction
          )
          .negate()
      }

      labelOffset.multiplyScalar(
        unitsPerPixel *
          MARKER_CONFIG.surfaceOffsetPixels
      )

      labelAnchorRef.current.position.copy(
        labelOffset
      )
    }
  })

  useEffect(() => {
    invalidate()
  }, [
    selected,
    hovered,
    markerSize,
    landmark,
    showLabels,
    showReviewStatus,
    invalidate,
  ])

  /* -------------------------------------------------------
     Pointer interactions.
  ------------------------------------------------------- */

  const handleClick = useCallback(
    event => {
      if (
        event.delta > 5 ||
        !visibleRef.current
      ) return

      event.stopPropagation()

      onSelect?.(landmark)
    },
    [landmark, onSelect]
  )

  const handlePointerOver = useCallback(
    event => {
      if (!visibleRef.current) return

      event.stopPropagation()

      onHover?.(landmark)
    },
    [landmark, onHover]
  )

  const handlePointerOut = useCallback(
    () => {
      onHover?.(null)
    },
    [onHover]
  )

  return (
    <group
      ref={anchorRef}
      position={landmark.position}
      name={`landmark:${landmark.key}`}
    >
      {/* Visible landmark marker */}

      <group
        ref={markerRef}
        scale={0.000001}
      >
        {/* Outer halo */}

        <mesh
          scale={MARKER_CONFIG.haloScale}
          raycast={() => null}
        >
          <sphereGeometry args={[1, 16, 12]} />

          <meshBasicMaterial
            color={markerColour}
            transparent
            opacity={selected ? 0.32 : 0.18}
            depthTest
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>

        {/* Main landmark point */}

        <mesh raycast={() => null}>
          <sphereGeometry args={[1, 20, 16]} />

          <meshBasicMaterial
            color={markerColour}
            depthTest
            depthWrite
            toneMapped={false}
          />
        </mesh>

        {/* Selected landmark centre */}

        {selected && (
          <mesh
            scale={0.48}
            raycast={() => null}
          >
            <sphereGeometry args={[1, 12, 10]} />

            <meshBasicMaterial
              color="#70518D"
              toneMapped={false}
            />
          </mesh>
        )}
      </group>

      {/* Larger transparent interaction target */}

      <mesh
        ref={hitAreaRef}
        scale={0.000001}
        raycast={function(raycaster, intersections) {
          if (!visibleRef.current) return

          THREE.Mesh.prototype.raycast.call(
            this,
            raycaster,
            intersections
          )
        }}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <sphereGeometry args={[1, 12, 10]} />

        <meshBasicMaterial
          transparent
          opacity={0}
          depthWrite={false}
          colorWrite={false}
        />
      </mesh>

      {/* Anatomical label */}

      {showLabel && (
        <group ref={labelAnchorRef}>
          <LandmarkLabel
            landmark={landmark}
            selected={selected}
            hovered={hovered}
            visible={surfaceVisible}
            showStatus={
              showReviewStatus &&
              (selected || hovered)
            }
            onSelect={onSelect}
          />
        </group>
      )}
    </group>
  )
}

/* =========================================================
   05. LANDMARK VISIBILITY RESOLUTION
========================================================= */

function resolveVisibleLandmarks({
  model,
  registrations,

  assetId,
  assetVersion,

  hiddenStructures,
  isolatedStructures,

  verifiedOnly,
  surfaceTolerance,
}) {
  if (
    !model ||
    !assetId ||
    !assetVersion
  ) {
    return []
  }

  const hidden = new Set(
    normaliseArray(hiddenStructures)
  )

  const isolated = new Set(
    normaliseArray(isolatedStructures)
  )

  const resolved = []

  const seen = new Set()

  normaliseArray(registrations).forEach(
    record => {
      const meshId =
        record?.geometry?.meshId

      if (!meshId) return

      if (
        hidden.has(meshId) ||
        hidden.has(record.structureId)
      ) {
        return
      }

      if (
        isolated.size > 0 &&
        !isolated.has(meshId) &&
        !isolated.has(record.structureId)
      ) {
        return
      }

      const landmark =
        resolveLandmarkWorldData(
          record,
          model,
          {
            assetId,
            assetVersion,
            verifiedOnly,
            surfaceTolerance,
          }
        )

      if (
        !landmark ||
        seen.has(landmark.key)
      ) {
        return
      }

      seen.add(landmark.key)

      resolved.push(landmark)
    }
  )

  return resolved
}

/* =========================================================
   06. PUBLIC LANDMARK LAYER
========================================================= */

function LandmarkLayer({
  model = null,

  registrations = EMPTY_LANDMARKS,

  assetId = null,
  assetVersion = null,

  enabled = true,

  selectedLandmarkKey = null,

  hiddenStructures = EMPTY_STRUCTURES,
  isolatedStructures = EMPTY_STRUCTURES,

  showLabels = true,
  showReviewStatus = true,

  verifiedOnly = false,

  markerSize = 1,

  surfaceTolerance = null,

  visibilityRevision = 0,

  onLandmarkSelect,
  onLandmarkHover,
  onLandmarksResolved,
}) {
  const [hoveredKey, setHoveredKey] =
    useState(null)

  const invalidate = useThree(
    state => state.invalidate
  )

  const safeMarkerSize =
    Number.isFinite(markerSize)
      ? THREE.MathUtils.clamp(
          markerSize,
          0.5,
          2
        )
      : 1

  /* -------------------------------------------------------
     Resolve valid annotations against the active model.
  ------------------------------------------------------- */

  const landmarks = useMemo(() => {
    if (!enabled) return []

    return resolveVisibleLandmarks({
      model,
      registrations,

      assetId,
      assetVersion,

      hiddenStructures,
      isolatedStructures,

      verifiedOnly,
      surfaceTolerance,
    })
  }, [
    enabled,
    model,
    registrations,
    assetId,
    assetVersion,
    hiddenStructures,
    isolatedStructures,
    verifiedOnly,
    surfaceTolerance,
    visibilityRevision,
  ])

  /* -------------------------------------------------------
     Notify the parent workstation about visible landmarks.
  ------------------------------------------------------- */

  const resolvedCallbackRef = useRef(
    onLandmarksResolved
  )

  useEffect(() => {
    resolvedCallbackRef.current =
      onLandmarksResolved
  }, [onLandmarksResolved])

  useEffect(() => {
    resolvedCallbackRef.current?.({
      totalRegistrations:
        normaliseArray(registrations).length,

      visibleLandmarks: landmarks.length,

      verifiedLandmarks: landmarks.filter(
        landmark => landmark.verified
      ).length,

      landmarks,
    })

    invalidate()
  }, [
    landmarks,
    registrations,
    invalidate,
  ])

  /* -------------------------------------------------------
     Clear hover state when a landmark becomes unavailable.
  ------------------------------------------------------- */

  useEffect(() => {
    if (
      hoveredKey &&
      !landmarks.some(
        landmark =>
          landmark.key === hoveredKey
      )
    ) {
      setHoveredKey(null)
      onLandmarkHover?.(null)
    }
  }, [
    hoveredKey,
    landmarks,
    onLandmarkHover,
  ])

  /* -------------------------------------------------------
     Selection and hover events.
  ------------------------------------------------------- */

  const handleSelect = useCallback(
    landmark => {
      onLandmarkSelect?.({
        key: landmark.key,

        landmarkId: landmark.landmarkId,
        structureId: landmark.structureId,

        meshId: landmark.meshId,
        name: landmark.name,

        position: [...landmark.position],

        normal: landmark.normal
          ? [...landmark.normal]
          : null,

        verified: landmark.verified,

        registrationStatus:
          landmark.registrationStatus,

        record: landmark.record,

        type: 'anatomical-landmark',
      })

      invalidate()
    },
    [
      onLandmarkSelect,
      invalidate,
    ]
  )

  const handleHover = useCallback(
    landmark => {
      setHoveredKey(
        landmark?.key ?? null
      )

      onLandmarkHover?.(
        landmark ?? null
      )

      invalidate()
    },
    [
      onLandmarkHover,
      invalidate,
    ]
  )

  if (
    !enabled ||
    landmarks.length === 0
  ) {
    return null
  }

  return (
    <group name="anatomical-landmark-layer">
      {landmarks.map(landmark => (
        <LandmarkMarker
          key={landmark.key}

          landmark={landmark}
          model={model}

          selected={
            selectedLandmarkKey ===
            landmark.key
          }

          hovered={
            hoveredKey === landmark.key
          }

          showLabels={showLabels}

          showReviewStatus={
            showReviewStatus
          }

          markerSize={safeMarkerSize}

          onSelect={handleSelect}
          onHover={handleHover}
        />
      ))}
    </group>
  )
}

export default LandmarkLayer

/* =========================================================
   END OF SHARED ANATOMICAL LANDMARK LAYER
========================================================= */
