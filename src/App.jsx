
import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'

import Home from './pages/Home'
import Students from './pages/Students'
import SubjectsSyllabus from './pages/SubjectsSyllabus'
import AnatomyLab from './pages/AnatomyLab'

import LandmarkMetadataProvider from './features/anatomy-lab/explorer/engine/landmarks/LandmarkMetadataProvider.jsx'

/* =========================================================
   LAZY-LOADED FEATURE PAGES
========================================================= */

const AnatomyExplorer = lazy(() =>
  import('./features/anatomy-lab/explorer/AnatomyExplorer')
)

const Osteology = lazy(() =>
  import('./features/anatomy-lab/explorer/systems/osteology/Osteology')
)

const Myology = lazy(() =>
  import('./features/anatomy-lab/explorer/systems/myology/Myology')
)

const Neurology = lazy(() =>
  import('./features/anatomy-lab/explorer/systems/neurology/Neurology')
)

const Angiology = lazy(() =>
  import('./features/anatomy-lab/explorer/systems/angiology/Angiology')
)

const Arthrology = lazy(() =>
  import('./features/anatomy-lab/explorer/systems/arthrology/Arthrology')
)

/* =========================================================
   SHARED PAGE LOADING STATE
========================================================= */

function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px',
        padding: '24px',
        background: '#FAF8F4',
        color: '#49345F',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          fontSize: '24px',
          fontWeight: 700,
          letterSpacing: '-1px',
        }}
      >
        notagood
        <span style={{ color: '#70518D' }}>
          physio
        </span>
      </div>

      <div
        style={{
          width: '48px',
          height: '2px',
          background: '#70518D',
          borderRadius: '2px',
        }}
      />

      <span
        style={{
          fontSize: '12px',
          color: '#776D80',
          letterSpacing: '1px',
        }}
      >
        Loading your experience...
      </span>
    </div>
  )
}

/* =========================================================
   APPLICATION ROUTING
========================================================= */

function App() {
  return (
    <LandmarkMetadataProvider>
      <BrowserRouter basename="/ProjectPhysio">
        <Suspense fallback={<PageLoader />}>
          <Routes>

            {/* MAIN WEBSITE */}

            <Route
              path="/"
              element={<Home />}
            />

            {/* STUDENT ECOSYSTEM */}

            <Route
              path="/students"
              element={<Students />}
            />

            <Route
              path="/students/subjects-syllabus"
              element={<SubjectsSyllabus />}
            />

            {/* ANATOMY LAB */}

            <Route
              path="/anatomy"
              element={<AnatomyLab />}
            />

            {/* 3D ANATOMY EXPLORER */}

            <Route
              path="/anatomy/explorer"
              element={<AnatomyExplorer />}
            />

            {/* OSTEOLOGY - SKELETAL SYSTEM */}

            <Route
              path="/anatomy/explorer/osteology"
              element={<Osteology />}
            />

            <Route
              path="/anatomy/explorer/myology"
              element={<Myology />}
            />

            <Route
              path="/anatomy/explorer/neurology"
              element={<Neurology />}
            />

            <Route
              path="/anatomy/explorer/angiology"
              element={<Angiology />}
            />

            <Route
              path="/anatomy/explorer/arthrology"
              element={<Arthrology />}
            />

          </Routes>
        </Suspense>
      </BrowserRouter>
    </LandmarkMetadataProvider>
  )
}

export default App
