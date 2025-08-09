"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Code, Lightbulb, Target, Zap, Brain, Rocket } from "lucide-react"

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-32 relative">
      {/* Section Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.2 }}
              className="inline-block bg-black/30 backdrop-blur-sm border border-cyan-400/30 rounded-lg p-4 mb-8"
            >
              <span className="text-cyan-400 font-mono text-sm">02_ABOUT_SYSTEM</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.3 }}
              className="text-5xl lg:text-7xl font-bold font-mono mb-6"
            >
              <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                NEURAL_PROFILE
              </span>
            </motion.h2>

            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: "200px" } : { width: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ delay: 0.4 }}
              className="space-y-8"
            >
              {/* Bio */}
              <div className="bg-black/20 backdrop-blur-sm border border-cyan-400/20 rounded-lg p-6">
                <div className="text-cyan-400 font-mono text-sm mb-4">// DEVELOPER_BIO.md</div>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Results-driven Software Engineer with a strong foundation in Java and JavaScript, passionate about
                  creating clean, efficient code and responsive web applications. I thrive on solving real-world
                  problems through innovative technology solutions.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  With experience in full-stack development using the MERN stack, I've contributed to various projects
                  ranging from e-commerce platforms to automated systems. My mission: build scalable, user-friendly
                  applications that make a difference.
                </p>
              </div>

              {/* Core Values */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    icon: Code,
                    title: "CLEAN_CODE",
                    desc: "Maintainable & efficient",
                    color: "from-cyan-400 to-blue-500",
                  },
                  {
                    icon: Target,
                    title: "PROBLEM_SOLVING",
                    desc: "Complex challenges",
                    color: "from-purple-400 to-pink-500",
                  },
                  {
                    icon: Lightbulb,
                    title: "INNOVATION",
                    desc: "Modern solutions",
                    color: "from-green-400 to-emerald-500",
                  },
                ].map((value, index) => {
                  const IconComponent = value.icon
                  return (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="bg-black/30 backdrop-blur-sm border border-cyan-400/20 rounded-lg p-4 hover:border-cyan-400/50 transition-all"
                    >
                      <div
                        className={`w-12 h-12 bg-gradient-to-r ${value.color} rounded-lg flex items-center justify-center mb-3`}
                      >
                        <IconComponent className="w-6 h-6 text-black" />
                      </div>
                      <h3 className="font-mono text-sm text-white mb-1">{value.title}</h3>
                      <p className="text-xs text-gray-400">{value.desc}</p>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>

            {/* Interactive Code Display */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ delay: 0.6 }}
              className="relative"
            >
              <div className="bg-black/40 backdrop-blur-sm border border-cyan-400/30 rounded-lg overflow-hidden">
                {/* Terminal Header */}
                <div className="bg-black/60 border-b border-cyan-400/20 p-4 flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-cyan-400 font-mono text-sm ml-4">developer.js</span>
                </div>

                {/* Code Content */}
                <div className="p-6 font-mono text-sm space-y-2">
                  {[
                    { code: "const developer = {", delay: 0.8 },
                    { code: "  name: 'Prabhu P',", delay: 1.0 },
                    { code: "  role: 'Software Engineer',", delay: 1.2 },
                    { code: "  stack: ['React', 'Node.js', 'MongoDB'],", delay: 1.4 },
                    { code: "  passion: 'Clean Code & Innovation',", delay: 1.6 },
                    { code: "  location: 'Salem, Tamil Nadu',", delay: 1.8 },
                    { code: "  status: 'Ready for new challenges'", delay: 2.0 },
                    { code: "};", delay: 2.2 },
                  ].map((line, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ delay: line.delay }}
                      className="text-gray-300"
                    >
                      <span className="text-purple-400">
                        {line.code.includes("const") ? "const " : ""}
                        {line.code.includes("name:") ? "  name: " : ""}
                        {line.code.includes("role:") ? "  role: " : ""}
                        {line.code.includes("stack:") ? "  stack: " : ""}
                        {line.code.includes("passion:") ? "  passion: " : ""}
                        {line.code.includes("location:") ? "  location: " : ""}
                        {line.code.includes("status:") ? "  status: " : ""}
                      </span>
                      <span className="text-cyan-400">{line.code.replace(/const | {2}\w+: /g, "")}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center"
              >
                <Brain className="w-4 h-4 text-black" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
                className="absolute -bottom-4 -left-4 w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center"
              >
                <Rocket className="w-4 h-4 text-black" />
              </motion.div>
            </motion.div>
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 1.0 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { number: "1+", label: "YEARS_CODING", icon: Code },
              { number: "10+", label: "PROJECTS_BUILT", icon: Rocket },
              { number: "5+", label: "TECH_STACKS", icon: Zap },
              { number: "100%", label: "DEDICATION_LEVEL", icon: Brain },
            ].map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <motion.div
                  key={index}
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ delay: 1.2 + 0.1 * index }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="text-center bg-black/20 backdrop-blur-sm border border-cyan-400/20 rounded-lg p-6 hover:border-cyan-400/50 transition-all"
                >
                  <IconComponent className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
                  <div className="text-3xl font-bold font-mono bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-xs font-mono text-gray-400">{stat.label}</div>
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
