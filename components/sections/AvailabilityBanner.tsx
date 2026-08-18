'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'

export default function AvailabilityBanner() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 65%)',
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)' }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)' }}
      />

      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.div
          className="flex items-center justify-center gap-3 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/40" />
          <div className="flex items-center gap-2 px-3 py-1.5 border border-gold/20 rounded-full bg-gold/5">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-green-400"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="font-body text-xs text-gold/80 tracking-widest uppercase">
              Currently available
            </span>
          </div>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/40" />
        </motion.div>

        <div className="overflow-hidden mb-6">
          <motion.h2
            className="font-display font-800 leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.8rem, 6vw, 5.5rem)' }}
            initial={{ y: '100%' }}
            animate={inView ? { y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            Let's build
            <br />
            <span className="gold-gradient">something real.</span>
          </motion.h2>
        </div>

        <motion.p
          className="font-body text-text-secondary text-base md:text-lg leading-relaxed mb-12 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          Open to remote contracts, full-time roles, and product collaborations.
          GMT+1 timezone, EU and UK hours compatible.
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55, duration: 0.7 }}
        >
          <Link href="/contact">
            <motion.button
              className="relative px-10 py-4 font-display font-600 text-sm tracking-widest uppercase overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #c9a84c, #e05c2a)',
                color: '#0a0a0a',
                borderRadius: 4,
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <motion.div
                className="absolute inset-0 bg-white"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
                style={{ opacity: 0.12 }}
              />
              <span className="relative z-10">Start a Conversation</span>
            </motion.button>
          </Link>

          <a href="mailto:your@email.com">
            <motion.button
              className="px-10 py-4 font-display font-600 text-sm tracking-widest uppercase border border-gold/30 hover:border-gold/60 transition-colors duration-300 text-gold hover:text-gold-bright"
              style={{ borderRadius: 4 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Send an Email
            </motion.button>
          </a>
        </motion.div>
      </div>
    </section>
  )
}