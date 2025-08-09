"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Hero from "@/components/sections/hero"
import About from "@/components/sections/about"
import Skills from "@/components/sections/skills"
import Experience from "@/components/sections/experience"
import Projects from "@/components/sections/projects"
import Certificates from "@/components/sections/certificates"
import Education from "@/components/sections/education"
import Contact from "@/components/sections/contact"
import Navigation from "@/components/navigation"
import LoadingScreen from "@/components/loading-screen"
import ParticleSystem from "@/components/particle-system"
import { ThemeProvider } from "@/components/theme-provider"

export default function Portfolio() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <AnimatePresence mode="wait">
        {loading ? (
          <LoadingScreen key="loading" />
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-black text-white relative overflow-x-hidden"
          >
            {/* Particle System Background */}
            <ParticleSystem />

            {/* Navigation */}
            <Navigation />

            {/* Main Content */}
            <main className="relative z-10">
          
                  <Hero />
              
              <About />
              <Skills />
              <Experience />
              {/* <Projects /> */}
              <Certificates />
              <Education />
              <Contact />
            </main>

            {/* Cyberpunk Grid Background */}
            <div className="fixed inset-0 opacity-5 pointer-events-none">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `
                  linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
                `,
                  backgroundSize: "50px 50px",
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </ThemeProvider>
  )
}
