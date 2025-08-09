"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Database, Globe, Server, Code2 } from "lucide-react"

const skillCategories = [
  {
    title: "FRONTEND",
    icon: Globe,
    color: "from-cyan-400 to-blue-500",
    skills: [
      { name: "React.js", level: 88, experience: "2+ years" },
      { name: "JavaScript", level: 90, experience: "3+ years" },
      { name: "TypeScript", level: 75, experience: "1+ years" },
      { name: "Tailwind CSS", level: 92, experience: "2+ years" },
    ],
  },
  {
    title: "BACKEND",
    icon: Server,
    color: "from-purple-400 to-pink-500",
    skills: [
      { name: "Node.js", level: 82, experience: "1+ years" },
      { name: "Express", level: 80, experience: "1+ years" },
      { name: "Java", level: 85, experience: "1+ years" },
      { name: "REST APIs", level: 87, experience: "1+ years" },
    ],
  },
  {
    title: "DATABASE",
    icon: Database,
    color: "from-green-400 to-emerald-500",
    skills: [
      { name: "MongoDB", level: 85, experience: "1+ years" },
      { name: "MySQL", level: 78, experience: "1+ years" },
    ],
  },
  {
    title: "TOOLS",
    icon: Code2,
    color: "from-orange-400 to-red-500",
    skills: [
      { name: "Git/GitHub", level: 90, experience: "1+ years" },
      { name: "VS Code", level: 95, experience: "1+ years" },
    ],
  },
]

const techStack = [
  "React.js",
  "Node.js",
  "Express",
  "MongoDB",
  "MySQL",
  "JavaScript",
  "TypeScript",
  "Java",
  "Tailwind CSS",
  "REST APIs",
  "Git",
  "GitHub",
  "Stripe",
  "JWT",
  "HTML5",
  "CSS3",
]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <section id="skills" className="py-32 relative">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 via-transparent to-purple-400/5" />
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/30 rounded-full"
            animate={{
              x: [0, window.innerWidth],
              y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          {/* Section Header */}
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.2 }}
              className="inline-block bg-black/30 backdrop-blur-sm border border-cyan-400/30 rounded-lg p-4 mb-8"
            >
              <span className="text-cyan-400 font-mono text-sm">03_SKILL_MATRIX</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.3 }}
              className="text-5xl lg:text-7xl font-bold font-mono mb-6"
            >
              <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                TECH_ARSENAL
              </span>
            </motion.h2>
          </div>

          {/* Skills Categories */}
          <div className="grid lg:grid-cols-2 gap-16 mb-20">
            {/* Category Selector */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ delay: 0.4 }}
              className="space-y-4"
            >
              {skillCategories.map((category, index) => {
                const IconComponent = category.icon
                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02, x: 10 }}
                    onClick={() => setActiveCategory(index)}
                    className={`cursor-pointer bg-black/20 backdrop-blur-sm border rounded-lg p-6 transition-all ${
                      activeCategory === index
                        ? "border-cyan-400/50 bg-cyan-400/10"
                        : "border-cyan-400/20 hover:border-cyan-400/40"
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div
                        className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center`}
                      >
                        <IconComponent className="w-6 h-6 text-black" />
                      </div>
                      <div>
                        <h3 className="font-mono text-lg text-white">{category.title}</h3>
                        <p className="text-sm text-gray-400">{category.skills.length} technologies</p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>

            {/* Skills Display */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ delay: 0.6 }}
              className="bg-black/20 backdrop-blur-sm border border-cyan-400/20 rounded-lg p-8"
            >
              <div className="mb-6">
                <h3 className="text-2xl font-mono text-cyan-400 mb-2">
                  {skillCategories[activeCategory].title}_SKILLS
                </h3>
                <div className="h-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded w-20" />
              </div>

              <div className="space-y-6">
                {skillCategories[activeCategory].skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-white">{skill.name}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-400">{skill.experience}</span>
                        <span className="text-sm text-cyan-400 font-mono">{skill.level}%</span>
                      </div>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ delay: 0.2 * index + 0.5, duration: 1, ease: "easeOut" }}
                        className={`h-full bg-gradient-to-r ${skillCategories[activeCategory].color} rounded-full relative`}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse" />
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Tech Stack Cloud */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.8 }}
            className="text-center"
          >
            <h3 className="text-2xl font-mono text-cyan-400 mb-8">TECHNOLOGY_STACK</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {techStack.map((tech, index) => (
                <motion.div
                  key={tech}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                  transition={{ delay: 0.1 * index + 1 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="px-4 py-2 bg-black/30 backdrop-blur-sm border border-cyan-400/20 rounded-lg font-mono text-sm text-white hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-all cursor-default"
                >
                  {tech}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
