'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

const traits = [
  'Fullstack Architecture',
  'Mobile Development',
  'SaaS Products',
  'API Design',
  'DevOps & Deployment',
  'Technical Leadership',
]

export default function AboutSnapshot() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="order-2 lg:order-1">
            <motion.div
              className="mb-6 flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="font-body text-xs tracking-[0.3em] uppercase text-gold/60">About</span>
              <div className="h-px w-8 bg-gold/30" />
            </motion.div>

            <div className="overflow-hidden mb-6">
              <motion.h2
                className="font-display font-800 leading-none tracking-tight"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
                initial={{ y: '100%' }}
                animate={inView ? { y: 0 } : {}}
                transition={{ delay: 0.1, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              >
                Building things
                <br />
                <span className="gold-gradient">that ship.</span>
              </motion.h2>
            </div>

            <motion.p
              className="font-body text-text-secondary leading-relaxed mb-6 text-base md:text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              I'm a Senior Fullstack Engineer from Buea, Cameroon with 8 years of production
              experience. I started freelancing and tutoring while completing my B.Tech in
              Computer Engineering, taking on real client projects from day one.
            </motion.p>

            <motion.p
              className="font-body text-text-secondary leading-relaxed mb-10 text-base md:text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              Today I lead the full technology lifecycle at a digital marketing agency while
              building my own SaaS products targeting African markets. I own every layer —
              from database schema to deployment pipeline.
            </motion.p>

            <motion.div
              className="grid grid-cols-2 gap-2 mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              {traits.map((trait, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-gold shrink-0" />
                  <span className="font-body text-sm text-text-secondary">{trait}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.7 }}
            >
              <Link href="/about">
                <button className="group flex items-center gap-3 font-display font-600 text-sm tracking-widest uppercase text-gold hover:text-gold-bright transition-colors duration-300">
                  Full Story
                  <motion.span
                    className="inline-block"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </button>
              </Link>
            </motion.div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9, rotateY: 8 }}
              animate={inView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            >
              <div
                className="absolute -inset-3 rounded-2xl opacity-60"
                style={{
                  background: 'linear-gradient(135deg, rgba(201,168,76,0.15), rgba(224,92,42,0.08))',
                  filter: 'blur(20px)',
                }}
              />

              <div
                className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl border border-gold/20"
                style={{ zIndex: 0 }}
              />

              <div
                className="relative w-72 h-96 md:w-80 md:h-[440px] rounded-2xl overflow-hidden border border-gold/15"
                style={{ zIndex: 1 }}
              >
                <Image
                  src="/images/profile.jpg"
                  alt="Ndoye Philip"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 288px, 320px"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.6) 0%, transparent 50%)' }}
                />
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display font-700 text-sm text-text-primary tracking-wide">Buea, Cameroon</p>
                      <p className="font-body text-xs text-gold/70 tracking-wide">GMT+1 - EU/UK Compatible</p>
                    </div>
                    <div
                      className="px-2 py-1 rounded-full border border-green-400/30 bg-green-400/10 flex items-center gap-1.5"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      <span className="font-body text-xs text-green-400">Open</span>
                    </div>
                  </div>
                </div>
              </div>

              <motion.div
                className="absolute -top-5 -left-5 px-4 py-2 rounded-lg border border-gold/20 bg-bg-card"
                style={{ zIndex: 2 }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <p className="font-display font-700 text-2xl text-gold leading-none">8+</p>
                <p className="font-body text-xs text-text-secondary tracking-wide">Years Exp.</p>
              </motion.div>

              <motion.div
                className="absolute -bottom-5 -left-8 px-4 py-2 rounded-lg border border-gold/20 bg-bg-card"
                style={{ zIndex: 2 }}
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                <p className="font-display font-700 text-2xl text-gold leading-none">15+</p>
                <p className="font-body text-xs text-text-secondary tracking-wide">Projects</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}