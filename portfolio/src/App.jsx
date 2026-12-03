import { HashRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import StarField from './components/StarField.jsx'
import CursorEffect from './components/CursorEffect.jsx'
import PageTransition from './components/PageTransition.jsx'
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import SkillsPage from './pages/SkillsPage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import NotFound from './pages/NotFound.jsx'

function Layout() {
  const skip = (e) => { e.preventDefault(); document.getElementById('main')?.focus() }
  return (
    <>
      <div className="bg" aria-hidden="true" />
      <StarField />
      <CursorEffect />
      <a className="skip" href="#main" onClick={skip}>Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}><PageTransition /></main>
      <Footer />
    </>
  )
}

// HashRouter keeps page URLs working on any static host (GitHub Pages, Netlify, etc.).
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="skills" element={<SkillsPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
