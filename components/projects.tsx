'use client'

import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'

export function Projects() {
  const projects = [
    {
      name: 'E-Commerce API',
      description: 'RESTful backend with JWT authentication, role-based access, and comprehensive database design.',
      tags: ['Spring Boot', 'Java', 'PostgreSQL', 'REST API'],
      github: '#',
      demo: '#',
    },
    {
      name: 'Task Manager App',
      description: 'Full-stack web application with real-time task synchronization and intuitive user interface.',
      tags: ['React', 'Express.js', 'MongoDB', 'Node.js'],
      github: '#',
      demo: '#',
    },
    {
      name: 'Portfolio Website',
      description: 'Modern portfolio built with Next.js and deployed on Vercel with smooth animations.',
      tags: ['Next.js', 'React', 'TypeScript', 'Tailwind'],
      github: '#',
      demo: '#',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20 px-4 bg-background"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Featured Projects
        </motion.h2>
        <motion.p
          className="text-center text-foreground/60 mb-16 text-lg"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          A selection of my best work and expertise
        </motion.p>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-secondary/30 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-accent/50 transition-all flex flex-col group relative overflow-hidden"
              variants={itemVariants}
              whileHover={{
                y: -10,
                boxShadow: '0 0 30px rgba(0, 212, 255, 0.1)',
              }}
            >
              {/* Top accent border */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-accent opacity-0 group-hover:opacity-100 transition-opacity"></div>

              <h3 className="text-xl font-bold text-foreground mb-3">{project.name}</h3>
              <p className="text-foreground/70 mb-6 text-sm flex-grow">{project.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-3 py-1 bg-accent/10 text-accent text-xs rounded-full border border-accent/30 hover:bg-accent/20 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4">
                <motion.a
                  href={project.github}
                  className="flex items-center gap-2 px-4 py-2 bg-secondary text-foreground rounded-lg text-sm font-medium hover:bg-secondary/80 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Github size={16} />
                  GitHub
                </motion.a>
                <motion.a
                  href={project.demo}
                  className="flex items-center gap-2 px-4 py-2 bg-accent/20 text-accent rounded-lg text-sm font-medium hover:bg-accent/30 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ExternalLink size={16} />
                  Demo
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
