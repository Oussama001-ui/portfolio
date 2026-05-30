'use client'

import { motion } from 'framer-motion'
import { Mail, Linkedin, Send } from 'lucide-react'
import { useState } from 'react'

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    
    const formElement = e.currentTarget
    const formData = new FormData(formElement)
    
    try {
      const response = await fetch('https://formspree.io/f/xbdbelze', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json',
        },
      })
      
      if (response.ok) {
        setIsSubmitted(true)
        formElement.reset()
        setTimeout(() => setIsSubmitted(false), 5000)
      } else {
        setError('Something went wrong. Please try again.')
      }
    } catch (err) {
      setError('Failed to send message. Please try again.')
    }
  }

  const contactLinks = [
    {
      icon: Mail,
      label: 'Email',
      value: 'oussama.hatoch200@gmail.com',
      href: 'mailto:hello@example.com',
    },
    
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'https://www.linkedin.com/in/oussama-hatoch-0b282325b/',
      href: '#',
    },
    {
      icon: Mail,
      label: 'Fiverr',
      value: 'fiverr.com/yourprofile',
      href: '#',
    },
    {
      icon: Mail,
      label: 'Upwork',
      value: 'upwork.com/yourprofile',
      href: '#',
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
      id="contact"
      className="min-h-screen flex items-center justify-center py-20 px-4 bg-background"
    >
      <div className="max-w-4xl mx-auto w-full">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Let&apos;s Work Together
        </motion.h2>
        <motion.p
          className="text-center text-foreground/60 mb-4 text-lg"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Available for freelance projects — Response within 24h
        </motion.p>
        <motion.p
          className="text-center text-foreground/50 mb-16"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          🌍 Working with clients from Europe, USA & worldwide
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {isSubmitted && (
              <motion.div
                className="p-4 bg-accent/10 border border-accent rounded-lg text-accent"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Message sent! I&apos;ll reply within 24h ✅
              </motion.div>
            )}
            {error && (
              <motion.div
                className="p-4 bg-red-500/10 border border-red-500 rounded-lg text-red-500"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {error}
              </motion.div>
            )}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Name</label>
              <input
                type="text"
                name="name"
                className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent transition-colors"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input
                type="email"
                name="email"
                className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent transition-colors"
                placeholder="your@email.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Message</label>
              <textarea
                name="message"
                rows={5}
                className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent transition-colors resize-none"
                placeholder="Tell me about your project..."
                required
              ></textarea>
            </div>
            <motion.button
              type="submit"
              className="w-full px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-accent/50 transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Send Message <Send size={20} />
            </motion.button>
          </motion.form>

          {/* Contact Links */}
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {contactLinks.map((link, index) => {
              const IconComponent = link.icon
              return (
                <motion.a
                  key={index}
                  href={link.href}
                  className="block bg-secondary/40 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-accent/50 transition-all group"
                  variants={itemVariants}
                  whileHover={{
                    x: 10,
                    boxShadow: '0 0 20px rgba(0, 212, 255, 0.1)',
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                      <IconComponent size={24} className="text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{link.label}</h3>
                      <p className="text-foreground/60 text-sm">{link.value}</p>
                    </div>
                  </div>
                </motion.a>
              )
            })}

            {/* Additional Info */}
            <motion.div
              className="bg-secondary/20 border border-accent/30 rounded-xl p-6 mt-8"
              variants={itemVariants}
            >
              <p className="text-foreground/70 text-sm leading-relaxed">
                I&apos;m excited to hear about your project. Whether you need a complete web
                application, API development, or frontend work, let&apos;s connect and discuss
                how I can help bring your vision to life.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
