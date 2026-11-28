
import { BrowserRouter, Routes, Route } from 'react-router'

import Home from './pages/Home'
import Students from './pages/Students'
import SubjectsSyllabus from './pages/SubjectsSyllabus'

function App() {
  return (
    <BrowserRouter basename="/ProjectPhysio">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<Students />} />
        <Route
          path="/students/subjects-syllabus"
          element={<SubjectsSyllabus />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
