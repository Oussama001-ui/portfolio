'use client'

import { motion } from 'framer-motion'
import {
  Database,
  Server,
  Code2,
  Package,
  GitBranch,
  Shield,
  Layout,
  Terminal,
} from 'lucide-react'

export function TechStack() {
  const technologies = [
    {
      category: 'Backend',
      items: [
        { name: 'Spring Boot', icon: Server, color: '#6DB33F' },
        { name: 'Java', icon: Code2, color: '#007396' },
        { name: 'Node.js', icon: Terminal, color: '#339933' },
        { name: 'Express.js', icon: Server, color: '#ffffff' },
      ],
    },
    {
      category: 'Frontend',
      items: [
        { name: 'React', icon: Layout, color: '#61DAFB' },
        { name: 'Next.js', icon: Package, color: '#ffffff' },
        { name: 'TypeScript', icon: Code2, color: '#3178C6' },
        { name: 'HTML/CSS', icon: Layout, color: '#E34C26' },
      ],
    },
    {
      category: 'Database & Tools',
      items: [
        { name: 'PostgreSQL', icon: Database, color: '#336791' },
        { name: 'MongoDB', icon: Database, color: '#00ED64' },
        { name: 'Git', icon: GitBranch, color: '#F1502F' },
        { name: 'Docker', icon: Shield, color: '#2496ED' },
      ],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
      id="skills"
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
          Technologies I Work With
        </motion.h2>
        <motion.p
          className="text-center text-foreground/60 mb-16 text-lg"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          A comprehensive toolkit for building modern applications
        </motion.p>

        <motion.div
          className="space-y-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {technologies.map((category, categoryIndex) => (
            <motion.div key={categoryIndex} variants={itemVariants}>
              <h3 className="text-2xl font-bold text-foreground mb-8 text-center md:text-left">
                {category.category}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {category.items.map((tech, index) => {
                  const IconComponent = tech.icon
                  return (
                    <motion.div
                      key={index}
                      className="bg-secondary/50 backdrop-blur-sm border border-border rounded-xl p-6 text-center hover:border-accent/50 transition-all group"
                      whileHover={{
                        y: -10,
                        boxShadow: '0 0 20px rgba(0, 212, 255, 0.15)',
                      }}
                    >
                      <div className="flex justify-center mb-4">
                        <IconComponent
                          size={48}
                          style={{ color: tech.color }}
                          className="group-hover:scale-110 transition-transform"
                        />
                      </div>
                      <h4 className="font-semibold text-foreground text-sm md:text-base">
                        {tech.name}
                      </h4>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
