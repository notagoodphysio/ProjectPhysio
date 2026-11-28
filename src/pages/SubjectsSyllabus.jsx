import Header from '../components/navigation/Header'
import LearningResources from '../students/subjects-syllabus/LearningResources'

import './Students.css'

function SubjectsSyllabus() {
  return (
    <>
      <Header />

      <main className="students-page">
        <LearningResources />
      </main>
    </>
  )
}

export default SubjectsSyllabus
