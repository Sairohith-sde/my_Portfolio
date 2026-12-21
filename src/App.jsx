import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import BuildFlow from './components/BuildFlow'
import Skills from './components/Skills'
import About from './components/About'
import Contact from './components/Contact'
import SpotlightCta from './components/SpotlightCta'
import Footer from './components/Footer'
import RagChatbot from './components/RagChatbot'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 relative selection:bg-[#e8ff19] selection:text-black">
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <BuildFlow />
        <Skills />
        <About />
        <Contact />
        <SpotlightCta />
      </main>
      <Footer />
      <RagChatbot />
    </div>
  )
}
