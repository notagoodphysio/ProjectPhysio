
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

/* =========================================================
   NOTAGOODPHYSIO — LANDMARK METADATA PROVIDER

   Shared metadata workspace for all anatomical systems.
========================================================= */

const LandmarkMetadataContext = createContext(null)

export function LandmarkMetadataProvider({ children }) {
  const [metadataBuffers, setMetadataBuffers] = useState({})

  const [metadataSaving, setMetadataSaving] = useState(false)

  const [metadataError, setMetadataError] = useState(null)

  const bufferedMetadataCount =
    Object.keys(metadataBuffers).length

  const hasBufferedMetadata =
    bufferedMetadataCount > 0

  const hasPendingMetadataWork =
    hasBufferedMetadata || metadataSaving

  /* =====================================================
     BROWSER NAVIGATION PROTECTION
  ===================================================== */

  useEffect(() => {
    if (!hasPendingMetadataWork) return

    function handleBeforeUnload(event) {
      event.preventDefault()
      event.returnValue = ''
    }

    window.addEventListener(
      'beforeunload',
      handleBeforeUnload
    )

    return () => {
      window.removeEventListener(
        'beforeunload',
        handleBeforeUnload
      )
    }
  }, [hasPendingMetadataWork])

  /* =====================================================
     SHARED WORKSPACE CONTEXT
  ===================================================== */

  const value = useMemo(
    () => ({
      metadataBuffers,
      setMetadataBuffers,

      metadataSaving,
      setMetadataSaving,

      metadataError,
      setMetadataError,

      bufferedMetadataCount,
      hasBufferedMetadata,
      hasPendingMetadataWork,
    }),
    [
      metadataBuffers,
      metadataSaving,
      metadataError,
      bufferedMetadataCount,
      hasBufferedMetadata,
      hasPendingMetadataWork,
    ]
  )

  return (
    <LandmarkMetadataContext.Provider value={value}>
      {children}
    </LandmarkMetadataContext.Provider>
  )
}

/* =========================================================
   SHARED METADATA HOOK
========================================================= */

export function useLandmarkMetadata() {
  const context = useContext(LandmarkMetadataContext)

  if (!context) {
    throw new Error(
      'useLandmarkMetadata must be used inside LandmarkMetadataProvider.'
    )
  }

  return context
}

export default LandmarkMetadataProvider
