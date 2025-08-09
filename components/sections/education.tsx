"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react'

const education = [
  {
    degree: 'Bachelor of Engineering in Computer Science',
    institution: 'Karpagam Institute of Technology',
    location: 'Coimbatore, Tamil Nadu',
    period: '2020 - 2024',
    cgpa: '7.69 CGPA',
    description: 'Comprehensive study of computer science fundamentals including programming, data structures, algorithms, database systems, and software engineering.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Paavendhar Matric HR. Sec. School',
    location: 'Salem, Tamil Nadu',
    period: '2019 - 2020',
    cgpa: '73%',
    description: 'Focused on Mathematics, Physics, Chemistry, and Computer Science with strong foundation in analytical thinking.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Paavendhar Matric HR. Sec. School',
    location: 'Salem, Tamil Nadu',
    period: '2017 - 2018',
    cgpa: '95%',
    description: 'Excellent academic performance with strong foundation in core subjects and extracurricular activities.',
    color: 'from-green-500 to-emerald-500'
  }
]

export default function Education() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="education" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.2 }}
              className="text-4xl lg:text-5xl font-bold mb-4"
            >
              <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Education</span>
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: '100px' } : { width: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded"
            />
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                transition={{ delay: 0.2 * index + 0.3 }}
                whileHover={{ scale: 1.02 }}
                className="bg-background border rounded-2xl p-6 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-6">
                  {/* Icon */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ delay: 0.2 * index + 0.5 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${edu.color} flex items-center justify-center text-white mb-4 lg:mb-0 flex-shrink-0`}
                  >
                    <GraduationCap className="w-8 h-8" />
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-3">
                      <h3 className="text-xl font-bold mb-2 lg:mb-0">{edu.degree}</h3>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.period}</span>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2 text-muted-foreground">
                        <Award className="w-4 h-4" />
                        <span className="font-medium">{edu.institution}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span>{edu.location}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-muted-foreground">Academic Performance:</span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${edu.color} text-white`}>
                        {edu.cgpa}
                      </span>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Academic Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.8 }}
            className="mt-16 text-center"
          >
            <h3 className="text-2xl font-semibold mb-8">Academic Highlights</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/5 to-cyan-500/5 border">
                <div className="text-3xl font-bold text-blue-500 mb-2">7.69</div>
                <div className="text-sm text-muted-foreground">Engineering CGPA</div>
              </div>
              <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/5 to-pink-500/5 border">
                <div className="text-3xl font-bold text-purple-500 mb-2">73%</div>
                <div className="text-sm text-muted-foreground">HSC Percentage</div>
              </div>
              <div className="p-6 rounded-2xl bg-gradient-to-br from-green-500/5 to-emerald-500/5 border">
                <div className="text-3xl font-bold text-green-500 mb-2">95%</div>
                <div className="text-sm text-muted-foreground">SSLC Percentage</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
