import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import BuildFlow from './components/BuildFlow'
import Skills from './components/Skills'
import About from './components/About'
import Faq from './components/Faq'
import Contact from './components/Contact'
import SpotlightCta from './components/SpotlightCta'
import Footer from './components/Footer'
import RagChatbot from './components/RagChatbot'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'

export default function App() {
  return (
    <div className="min-h-screen bg-[#05070d] text-slate-100 relative selection:bg-cyan-400 selection:text-slate-950">
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <BuildFlow />
        <Skills />
        <About />
        <Faq />
        <Contact />
        <SpotlightCta />
      </main>
      <Footer />
      <RagChatbot />
    </div>
  )
}
