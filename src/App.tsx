import { useEffect, useRef } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Home from './pages/Home'
import Advertise from './pages/Advertise'
import ReportNews from './pages/ReportNews'
import About from './pages/About'
import Team from './pages/Team'
import NotFound from './pages/NotFound'
import { NOT_FOUND, PAGES } from './data/seo'
import { SITE_URL } from './data/site'

/** The build writes the right <head> into each page's HTML; this keeps it
 *  right when someone moves between pages without a reload. */
function useRouteChange() {
  const { pathname } = useLocation()
  const previous = useRef(pathname)
  useEffect(() => {
    if (previous.current === pathname) return
    previous.current = pathname
    window.scrollTo({ top: 0, behavior: 'instant' })
    const meta = PAGES[pathname] ?? NOT_FOUND
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + pathname)
    document.querySelector('meta[name="robots"]')?.setAttribute(
      'content', pathname in PAGES ? 'index, follow, max-image-preview:large' : 'noindex')
  }, [pathname])
}

export default function App() {
  useRouteChange()
  return (
    <div className="bg-[#F5F2EB] text-[#0D0D0D]">
      <Navbar />
      <Routes>
        <Route path="/"          element={<Home />}       />
        <Route path="/advertise" element={<Advertise />}  />
        <Route path="/report"    element={<ReportNews />} />
        <Route path="/about"     element={<About />}      />
        <Route path="/team"      element={<Team />}       />
        <Route path="*"          element={<NotFound />}   />
      </Routes>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}
