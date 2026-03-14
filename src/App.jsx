import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

const profile = {
  name: 'Raymond Pedriña',
  title: 'BSIT 3rd Year Student',
  location: 'Lyceum of Alabang',
  summary:
    'A BSIT student focused on learning how to build practical, user-friendly systems through hands-on projects and continuous improvement.',
  email: 'pedrinaraymond@gmail.com',
  links: {
    github: 'https://github.com/onetwothreedotcom',
    linkedin: '',
    resume: '',
  },
}

const projects = [
  {
    title: 'Student Diary',
    description:
      'A digital diary system for students to track activities, notes, and important reminders for school.',
    tags: [],
    href: 'https://github.com/onetwothreedotcom/StudentDiary-RaymondPedrina',
  },
  {
    title: 'Enrollment System',
    description:
      'A basic enrollment and information system project, showcasing forms, validation, and data handling.',
    tags: [],
    href: 'https://github.com/onetwothreedotcom/PF_Q2_BSIT32E2_Pedrina_Raymond',
  },
  {
    title: 'Mood Playlist App',
    description:
      'A simple app that suggests playlists based on user mood, built as a programming fundamentals lab.',
    tags: [],
    href: 'https://github.com/onetwothreedotcom/PF_Lab1_MoodPlaylist_BSIT31A2_Pedrina_Raymond',
  },
]

const skills = [
  {
    label: 'Technical',
    items: [
      'HTML',
      'CSS',
      'Visual Basic',
      'Python',
      'Database Management',
      'SQL',
      'React Native',
    ],
  },
  {
    label: 'Design',
    items: ['Adobe Photoshop', 'UI/UX Design', 'System Design'],
  },
  {
    label: 'Core Skills',
    items: [
      'Data Analysis',
      'Problem Solving',
      'Debugging',
      'Version Control (Git)',
      'Basic Networking',
    ],
  },
]

function App() {
  function onNavClick(e) {
    const href = e.currentTarget.getAttribute('href')
    if (!href?.startsWith('#')) return
    const el = document.querySelector(href)
    if (!el) return
    e.preventDefault()
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="page">
      <a className="skip" href="#content" onClick={onNavClick}>
        Skip to content
      </a>

      <Navbar name={profile.name} onNavClick={onNavClick} />

      <main id="content">
        <Hero profile={profile} onNavClick={onNavClick} />
        <Projects projects={projects} />
        <Skills skills={skills} />
        <About />
        <Contact email={profile.email} />
      </main>

      <Footer name={profile.name} />
    </div>
  )
}

export default App
