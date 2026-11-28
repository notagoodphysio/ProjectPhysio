
import {
  GraduationCap,
  Stethoscope,
  HeartPulse,
  Info,
  LifeBuoy,
  Mail,
} from 'lucide-react'

const navigationItems = [
  {
    label: 'About Us',
    description: 'Discover our mission, vision and story.',
    icon: Info,
    links: [
      { label: 'Our Mission & Vision', href: '/about' },
      { label: 'Our Story', href: '/about#our-story' },
    ],
  },
  {
    label: 'Students',
    description: 'Learn and build your foundation.',
    icon: GraduationCap,
    links: [
      { label: 'Students Home', href: '/students' },
      { label: 'BPT Subjects & Syllabus', href: '/students/subjects-syllabus' },
      { label: 'Notes & Study Materials', href: '/students/notes' },
      { label: 'MCQs & Flashcards', href: '/students/mcqs-flashcards' },
      { label: 'Viva Preparation', href: '/students/viva' },
      { label: 'Biomechanics', href: '/students/biomechanics' },
      { label: 'Student Resources', href: '/students/resources' },
    ],
  },
  {
    label: 'Professionals',
    description: 'Resources to support clinical practice.',
    icon: Stethoscope,
    links: [
      { label: 'Professionals Home', href: '/professionals' },
      { label: 'Clinical Assessment', href: '/professionals/assessment' },
      { label: 'Orthopaedic Physiotherapy', href: '/professionals/orthopaedics' },
      { label: 'Neurological Physiotherapy', href: '/professionals/neurology' },
      { label: 'Sports Physiotherapy', href: '/professionals/sports' },
      { label: 'Special Tests', href: '/professionals/special-tests' },
      { label: 'Outcome Measures', href: '/professionals/outcome-measures' },
      { label: 'Rehabilitation Protocols', href: '/professionals/rehabilitation' },
      { label: 'Exercise Prescription', href: '/professionals/exercise-prescription' },
    ],
  },
  {
    label: 'Patients',
    description: 'Understand movement and recovery.',
    icon: HeartPulse,
    links: [
      { label: 'Patients Home', href: '/patients' },
      { label: 'Conditions & Injuries', href: '/patients/conditions' },
      { label: 'Exercise Library', href: '/patients/exercises' },
      { label: 'Rehabilitation Education', href: '/patients/rehabilitation' },
      { label: 'Pain & Recovery', href: '/patients/pain-recovery' },
      { label: 'Injury Prevention', href: '/patients/injury-prevention' },
      { label: 'Patient Resources', href: '/patients/resources' },
    ],
  },
  {
    label: 'Help & Support',
    description: 'Find answers and get assistance.',
    icon: LifeBuoy,
    links: [
      { label: 'Frequently Asked Questions', href: '/help#faqs' },
      { label: 'Help Centre', href: '/help' },
      { label: 'Report an Issue', href: '/help#report-issue' },
    ],
  },
  {
    label: 'Contact Us',
    description: 'Get in touch with NOTAGOODPHYSIO.',
    icon: Mail,
    links: [
      { label: 'General Enquiries', href: '/contact' },
      { label: 'Feedback & Suggestions', href: '/contact#feedback' },
      { label: 'Collaborations', href: '/contact#collaborations' },
    ],
  },
]

export default navigationItems
