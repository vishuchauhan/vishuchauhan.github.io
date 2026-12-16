import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Experience from './pages/Experience'
import WorkIndex from './pages/WorkIndex'
import CaseStudy from './pages/CaseStudy'
import Lab from './pages/Lab'
import Recruiter from './pages/Recruiter'
import Contact from './pages/Contact'
import Colophon from './pages/Colophon'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="experience" element={<Experience />} />
        <Route path="consulting" element={<WorkIndex mode="consulting" />} />
        <Route path="projects" element={<WorkIndex mode="projects" />} />
        <Route path="research" element={<WorkIndex mode="research" />} />
        <Route path="work/:slug" element={<CaseStudy />} />
        <Route path="lab" element={<Lab />} />
        <Route path="lab/:demo" element={<Lab />} />
        <Route path="recruiter" element={<Recruiter />} />
        <Route path="contact" element={<Contact />} />
        <Route path="colophon" element={<Colophon />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
