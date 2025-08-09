"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, CheckCircle, Star } from 'lucide-react'

const certificates = [
  {
    title: 'ISTQB Certified Tester',
    issuer: 'International Software Testing Qualifications Board',
    description: 'Foundation Level certification in software testing principles and practices',
    icon: CheckCircle,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Java Programming',
    issuer: 'HackerRank',
    description: 'Demonstrated proficiency in Java programming concepts and problem-solving',
    icon: Star,
    color: 'from-orange-500 to-red-500'
  },
  {
    title: 'MySQL Database',
    issuer: 'HackerRank',
    description: 'Certified in database design, queries, and optimization techniques',
    icon: Award,
    color: 'from-blue-600 to-indigo-600'
  },
  {
    title: 'Problem Solving',
    issuer: 'HackerRank',
    description: 'Validated algorithmic thinking and computational problem-solving skills',
    icon: CheckCircle,
    color: 'from-green-500 to-emerald-500'
  },
  {
    title: 'Prompt Engineering',
    issuer: 'Great Learning',
    description: 'Advanced techniques in AI prompt design and optimization',
    icon: Star,
    color: 'from-purple-500 to-pink-500'
  }
]

export default function Certificates() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="certificates" className="py-20 bg-muted/30">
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
              Certificates & <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Achievements</span>
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: '100px' } : { width: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert, index) => {
              const IconComponent = cert.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                  transition={{ delay: 0.1 * index + 0.3 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-background border rounded-2xl p-6 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${cert.color} text-white`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-2">{cert.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2 font-medium">
                        {cert.issuer}
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Achievement Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.8 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { number: '5+', label: 'Certifications' },
              { number: '3+', label: 'Years Learning' },
              { number: '10+', label: 'Projects' },
              { number: '100%', label: 'Dedication' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : { scale: 0 }}
                transition={{ delay: 0.9 + 0.1 * index }}
                className="text-center p-4 rounded-xl bg-gradient-to-br from-blue-500/5 to-purple-500/5 border"
              >
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
