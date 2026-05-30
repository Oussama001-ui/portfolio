'use client'

import { motion } from 'framer-motion'
import { Code, Palette, Zap } from 'lucide-react'

export function Services() {
  const services = [
    {
      icon: Zap,
      title: 'Backend Development',
      description:
        'Building robust REST APIs, authentication systems, and database architecture with Spring Boot and Node.js',
    },
    {
      icon: Palette,
      title: 'Frontend Development',
      description:
        'Creating responsive, modern web interfaces with React and Next.js that are both beautiful and functional',
    },
    {
      icon: Code,
      title: 'Full-Stack Projects',
      description:
        'Delivering complete web applications from database design to UI, fully tested and production-ready',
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
      id="services"
      className="min-h-screen flex items-center justify-center py-20 px-4 bg-background relative"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          What I Can Build For You
        </motion.h2>
        <motion.p
          className="text-center text-foreground/60 mb-16 text-lg"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Services tailored for modern web applications
        </motion.p>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <motion.div
                key={index}
                className="bg-secondary/40 backdrop-blur-sm border border-border rounded-xl p-8 hover:border-accent/50 transition-all group"
                variants={itemVariants}
                whileHover={{
                  y: -10,
                  boxShadow: '0 0 30px rgba(0, 212, 255, 0.15)',
                }}
              >
                <div className="mb-6 inline-block">
                  <div className="p-4 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                    <IconComponent size={32} className="text-accent" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">{service.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{service.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
