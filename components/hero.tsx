'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react'

export function Hero() {
  const [displayText, setDisplayText] = useState('')
  const [textIndex, setTextIndex] = useState(0)

  const roles = [
    'Spring Boot Developer',
    'React Developer',
    'Next.js Developer',
    'Backend Engineer',
  ]

  useEffect(() => {
    const currentRole = roles[textIndex]
    let currentIndex = 0

    const interval = setInterval(() => {
      if (currentIndex <= currentRole.length) {
        setDisplayText(currentRole.slice(0, currentIndex))
        currentIndex++
      } else {
        setTextIndex((prev) => (prev + 1) % roles.length)
        currentIndex = 0
      }
    }, 100)

    return () => clearInterval(interval)
  }, [textIndex])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4 relative overflow-hidden">
      {/* Gradient background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/50 rounded-full filter blur-3xl"></div>
      </div>

      <motion.div
        className="max-w-4xl mx-auto text-center z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main Heading */}
        <motion.h1
          className="text-5xl md:text-7xl font-bold text-foreground mb-4 leading-tight"
          variants={itemVariants}
        >
          Full-Stack Developer
        </motion.h1>

        {/* Typing Effect */}
        <motion.div
          className="h-12 md:h-16 mb-6 flex items-center justify-center"
          variants={itemVariants}
        >
          <span className="text-2xl md:text-4xl font-semibold text-accent">
            {displayText}
            <span className="animate-pulse">|</span>
          </span>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-xl text-foreground/70 mb-4 max-w-2xl mx-auto"
          variants={itemVariants}
        >
          I build scalable web apps with modern technologies
        </motion.p>

        <motion.p
          className="text-base md:text-lg text-foreground/60 mb-8"
          variants={itemVariants}
        >
          Based in Morocco 🇲🇦 — Available for freelance projects worldwide
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          variants={itemVariants}
        >
          <motion.button
            className="px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-accent/50 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View My Work <ArrowRight size={20} />
          </motion.button>
          <motion.button
            className="px-8 py-3 bg-secondary text-foreground rounded-lg font-semibold border border-border hover:bg-secondary/80 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Me
          </motion.button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          className="flex justify-center gap-6"
          variants={itemVariants}
        >
          {[
            { icon: Github, label: 'GitHub' },
            { icon: Linkedin, label: 'LinkedIn' },
            { icon: Mail, label: 'Email' },
          ].map((social, index) => (
            <motion.a
              key={index}
              href="#"
              className="p-3 bg-secondary rounded-full text-foreground/70 hover:text-accent hover:bg-secondary/80 transition-all group"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <social.icon size={24} />
            </motion.a>
          ))}
        </motion.div>

        {/* Floating Tech Icons */}
        <motion.div
          className="absolute top-32 left-8 text-4xl opacity-20"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          ⚛️
        </motion.div>
        <motion.div
          className="absolute top-40 right-8 text-4xl opacity-20"
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          🚀
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-accent rounded-full flex items-center justify-center">
          <div className="w-1 h-2 bg-accent rounded-full animate-bounce"></div>
        </div>
      </motion.div>
    </section>
  )
}
