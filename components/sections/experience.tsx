"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, MapPin, Building } from 'lucide-react'

const experiences = [
  {
    title: 'Junior Software Engineer',
    company: 'Thiran360AI',
    location: 'Erode, Tamil NAdu',
    period: 'Sep 2024 – Present',
    description: [
      'Developed and maintained web applications using MERN stack',
      'Collaborated with cross-functional teams to deliver high-quality software solutions',
      'Implemented responsive designs and optimized application performance',
      'Participated in code reviews and contributed to best practices'
    ],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'QA Intern',
    company: 'Virtusa',
    location: 'Chennai, Tamil Nadu',
    period: 'Jan 2023 – Mar 2023',
    description: [
      'Performed manual and automated testing of web applications',
      'Created comprehensive test cases and documented defects',
      'Collaborated with development teams to ensure quality standards',
      'Gained experience in ISTQB testing methodologies'
    ],
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Web Development Intern',
    company: 'TechVolt',
    location: 'Remote',
    period: 'Nov 2021 – Dec 2021',
    description: [
      'Built responsive web interfaces using HTML, CSS, and JavaScript',
      'Learned modern web development frameworks and tools',
      'Contributed to front-end development projects',
      'Gained hands-on experience in web technologies'
    ],
    color: 'from-green-500 to-emerald-500'
  }
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-20 bg-muted/30">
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
              Work <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Experience</span>
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: '100px' } : { width: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded"
            />
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500" />

              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                  transition={{ delay: 0.2 * index + 0.3 }}
                  className="relative flex items-start mb-12 last:mb-0"
                >
                  {/* Timeline dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ delay: 0.2 * index + 0.5 }}
                    className={`w-4 h-4 rounded-full bg-gradient-to-r ${exp.color} border-4 border-background relative z-10 mt-6`}
                  />

                  {/* Content */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="ml-8 flex-1 bg-background border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                        <div className="flex items-center space-x-4 text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Building className="w-4 h-4" />
                            <span className="font-medium">{exp.company}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground mt-2 lg:mt-0">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {exp.description.map((item, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                          transition={{ delay: 0.2 * index + 0.7 + 0.1 * i }}
                          className="text-muted-foreground flex items-start"
                        >
                          <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
