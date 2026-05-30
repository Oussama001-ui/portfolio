'use client'

import { motion } from 'framer-motion'

export function About() {
  const stats = [
    { number: '2+', label: 'Years of Coding' },
    { number: '10+', label: 'Projects Built' },
    { number: '5+', label: 'Technologies Mastered' },
    { number: '✅', label: 'Open to Work' },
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
      id="about"
      className="min-h-screen flex items-center justify-center py-20 px-4 bg-background relative"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-foreground mb-16 text-center"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Bio */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              I&apos;m a passionate full-stack developer who loves building clean, efficient, and
              scalable applications. I specialize in Java backend with Spring Boot and modern
              frontend with React and Next.js.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              With a strong foundation in both frontend and backend technologies, I create
              seamless user experiences backed by robust server-side logic. My goal is to
              deliver high-quality solutions that solve real-world problems and exceed client
              expectations.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            className="grid grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="bg-secondary/50 backdrop-blur-sm border border-border rounded-xl p-6 text-center hover:border-accent/50 transition-all hover:shadow-lg hover:shadow-accent/10"
                variants={itemVariants}
                whileHover={{ y: -10 }}
              >
                <div className="text-3xl md:text-4xl font-bold text-accent mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-foreground/70">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
