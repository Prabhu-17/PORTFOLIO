'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Github, MapPin, Terminal, Code, Cpu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Spline from '@splinetool/react-spline'
import { useEffect, useState } from 'react'

export default function Hero() {
  const [text, setText] = useState('')
  const fullText = 'PRABHU P'

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      setText(fullText.slice(0, index))
      index++
      if (index > fullText.length) {
        clearInterval(timer)
      }
    }, 150)

    return () => clearInterval(timer)
  }, [])

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-12"
    >
      {/* 3D Spline Model Background */}
      <div className="absolute inset-0 z-0">
        <Spline
          scene="https://prod.spline.design/NwE9PRsL3qCu5rEZ/scene.splinecode"
          className="w-full h-full opacity-20"
        />
      </div>

      {/* Cyberpunk Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-transparent to-black/70 z-10" />

      {/* Glitch Lines */}
      <div className="absolute inset-0 z-20">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
            animate={{
              opacity: [0, 1, 0],
              x: [-100, window.innerWidth + 100],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.7,
              ease: 'linear',
            }}
            style={{ top: `${20 + i * 15}%` }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 relative z-30">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-6xl mx-auto"
        >
          {/* Terminal Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8 flex justify-center"
          >
            <div className="bg-black/50 backdrop-blur-sm border border-cyan-400/30 rounded-lg p-4 font-mono text-sm">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-cyan-400 ml-4">~/portfolio/prabhu-p</span>
              </div>
              <div className="text-green-400">
                <span className="text-cyan-400">$</span> whoami
              </div>
            </div>
          </motion.div>

          {/* Main Title with Typing Effect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-4 mb-8"
          >
            <h1 className="text-7xl lg:text-9xl font-bold font-mono relative">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                {text}
              </span>
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                className="text-cyan-400"
              >
                |
              </motion.span>

              {/* Glitch Effect */}
              <motion.div
                animate={{
                  opacity: [0, 0.7, 0],
                  x: [-2, 2, -2],
                }}
                transition={{
                  duration: 0.1,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: 'reverse',
                  repeatDelay: 3,
                }}
                className="absolute inset-0 text-7xl lg:text-9xl font-bold font-mono text-red-500 mix-blend-multiply"
              >
                {text}
              </motion.div>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="space-y-2 mb-12"
          >
            <div className="flex items-center justify-center space-x-4 text-2xl lg:text-3xl font-mono">
              <Terminal className="w-8 h-8 text-cyan-400" />
              <span className="text-gray-300">SOFTWARE ENGINEER</span>
              <Code className="w-8 h-8 text-purple-400" />
            </div>
            <div className="flex items-center justify-center space-x-4 text-xl lg:text-2xl font-mono text-gray-400">
              <Cpu className="w-6 h-6 text-blue-400" />
              <span>MERN STACK DEVELOPER</span>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12 max-w-4xl mx-auto"
          >
            {[
              { label: 'LOCATION', value: 'SALEM, TN', icon: MapPin },
              { label: 'EXPERIENCE', value: '1+ YEARS', icon: Terminal },
              { label: 'PROJECTS', value: '10+ BUILT', icon: Code },
              { label: 'STATUS', value: 'AVAILABLE', icon: Cpu },
            ].map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-black/30 backdrop-blur-sm border border-cyan-400/20 rounded-lg p-4 hover:border-cyan-400/50 transition-all"
                >
                  <IconComponent className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                  <div className="text-xs font-mono text-gray-400 mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm font-mono text-white">
                    {stat.value}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="flex flex-wrap justify-center gap-6 mb-12"
          >
            <Button
              size="lg"
              asChild
              className="bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-black font-mono text-lg px-8 py-4 rounded-none border-2 border-transparent hover:border-cyan-400 transition-all"
            >
              <a href="#contact">INITIALIZE_CONTACT()</a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black font-mono text-lg px-8 py-4 rounded-none transition-all bg-transparent"
            >
              <a
                href="https://github.com/Prabhu-17"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-5 h-5 mr-2" />
                VIEW_REPOSITORY()
              </a>
            </Button>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-black/20 backdrop-blur-sm border border-cyan-400/20 rounded-lg p-6 font-mono text-sm">
              <div className="text-cyan-400 mb-2">// SYSTEM_INFO</div>
              <p className="text-gray-300 leading-relaxed">
                Passionate software engineer specializing in full-stack
                development with the MERN stack. Dedicated to crafting clean,
                efficient code and building innovative solutions that solve
                real-world problems. Currently optimizing neural pathways for
                maximum code efficiency.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      {/* <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="flex flex-col items-center space-y-2 text-cyan-400"
        >
          <span className="text-xs font-mono">SCROLL_TO_EXPLORE</span>
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </motion.div> */}
    </section>
  )
}
