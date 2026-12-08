import { useEffect } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home/Home'
import AboutMe from './pages/AboutMe/AboutMe'
import Experience from './pages/Experience/Experience'
import Projects from './pages/Projects/Projects'
import Skills from './pages/Skills/Skills'
import Playground from './pages/Playground/Playground.tsx'
import Contact from './pages/Contact/Contact'
import Channels from './pages/Channels/Channels'
import Gallery from './pages/Gallery/Gallery'
import StarWars from './pages/StarWars/StarWars'
import './App.css'

// Browser tab title for each page URL.
const pageTitles = {
  '/': 'Home',
  '/about': 'About Me',
  '/experience': 'Experience',
  '/projects': 'Projects',
  '/skills': 'Skills',
  '/challenge': '10-Second Challenge',
  '/contact': 'Contact',
  '/channels': 'Favorite Programming Channels',
  '/gallery': 'Gallery',
  '/star-wars': 'Star Wars Gallery',
}

function App() {
  const location = useLocation()

  // Update the document title in the DOM whenever the page changes.
  useEffect(() => {
    const pageTitle = pageTitles[location.pathname] || 'Page Not Found'
    document.title = pageTitle + ' | Oussama Hamani'
  }, [location.pathname])

  return (
    <div className="site-container">
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="site-header">
        <Link className="site-name" to="/">Oussama Hamani</Link>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About Me</NavLink>
          <NavLink to="/experience">Experience</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/skills">Skills</NavLink>
          <NavLink to="/challenge">Challenge Me</NavLink>
          <NavLink to="/channels">Channels</NavLink>
          <NavLink to="/gallery">Gallery</NavLink>
          <NavLink to="/star-wars">Star Wars</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </header>

      <main id="main-content" tabIndex="-1">
        {/* Each route connects a URL to its page component. */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/challenge" element={<Playground />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/channels" element={<Channels />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/star-wars" element={<StarWars />} />
          <Route path="*" element={<p>Page not found. <Link to="/">Back to Home</Link></p>} />
        </Routes>
      </main>

      <footer>&copy; {new Date().getFullYear()} Oussama Hamani</footer>
    </div>
  )
}

export default App
