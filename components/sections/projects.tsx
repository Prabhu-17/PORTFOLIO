"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Github, Code } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const projects = [
  {
    title: 'Thiran360AI Portfolio Site',
    description: 'Modern, responsive portfolio website built with React and Tailwind CSS, featuring smooth animations and optimized performance.',
    tech: ['React', 'Tailwind CSS', 'MERN Stack', 'Framer Motion'],
    github: 'https://github.com/Prabhu-17',
    live: '#',
    image: '/placeholder.svg?height=300&width=500',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with Stripe integration, admin panel, and comprehensive product management system.',
    tech: ['MERN Stack', 'Stripe', 'Admin Panel', 'JWT', 'MongoDB'],
    github: 'https://github.com/Prabhu-17',
    live: '#',
    image: '/placeholder.svg?height=300&width=500',
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Automated Car Rental System',
    description: 'Streamlined car rental management system with booking automation, user management, and real-time availability tracking.',
    tech: ['JavaScript', 'React', 'Node.js', 'Express', 'MySQL'],
    github: 'https://github.com/Prabhu-17',
    live: '#',
    image: '/placeholder.svg?height=300&width=500',
    color: 'from-green-500 to-emerald-500'
  },
  {
    title: 'Odin Project Mini Apps',
    description: 'Collection of interactive web applications including Color Generator and Grocery Buddy, showcasing various JavaScript concepts.',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'DOM Manipulation'],
    github: 'https://github.com/Prabhu-17',
    live: '#',
    image: '/placeholder.svg?height=300&width=500',
    color: 'from-orange-500 to-red-500'
  }
]

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-20">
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
              Featured <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Projects</span>
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: '100px' } : { width: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ delay: 0.2 * index + 0.3 }}
              >
                <Card className="h-full overflow-hidden group hover:shadow-xl transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                  </div>
                  
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {project.title}
                      <Code className="w-5 h-5 text-muted-foreground" />
                    </CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 text-xs bg-muted rounded-full font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex space-x-3">
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </a>
                      </Button>
                      <Button size="sm" asChild>
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Live Demo
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
