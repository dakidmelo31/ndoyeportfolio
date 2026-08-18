'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import Link from 'next/link'

const HeroMesh = dynamic(() => import('@/components/three/HeroMesh'), { ssr: false })

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&'

function useScramble(text: string, trigger: boolean, delay = 0) {
  const [display, setDisplay] = useState(() => text.split('').map(() => ' '))
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (!trigger) return
    const timeout = setTimeout(() => {
      let iteration = 0
      const total = text.length * 6
      intervalRef.current = setInterval(() => {
        setDisplay(
          text.split('').map((char, i) => {
            if (char === ' ') return ' '
            if (iteration > i * 6 + 6) return char
            if (iteration > i * 5) return char
            return CHARS[Math.floor(Math.random() * CHARS.length)]
          })
        )
        iteration++
        if (iteration > total) {
          if (intervalRef.current) clearInterval(intervalRef.current)
          setDisplay(text.split(''))
        }
      }, 30)
    }, delay)
    return () => {
      clearTimeout(timeout)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [trigger, text, delay])

  return display.join('')
}

export default function Hero() {
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), 300)
    return () => clearTimeout(t)
  }, [])

  const firstName = useScramble('NDOYE', started, 0)
  const lastName = useScramble('PHILIP', started, 300)

  return (
    <section className="relative w-full min-h-screen flex flex-col overflow-hidden bg-bg-primary">
      <HeroMesh />

      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 90% 70% at 50% 40%, rgba(201,168,76,0.05) 0%, transparent 65%)',
      }} />
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `linear-gradient(rgba(201,168,76,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.025) 1px, transparent 1px)`,
        backgroundSize: '80px 80px',
      }} />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'linear-gradient(to bottom, rgba(10,10,10,0.5) 0%, transparent 15%, transparent 70%, rgba(10,10,10,1) 100%)',
      }} />

      <div className="relative z-10 flex flex-col justify-center flex-1 max-w-7xl mx-auto w-full px-6 md:px-12 pt-36 pb-32">
        <motion.div
          className="mb-8 flex items-center gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="flex items-center gap-2 px-4 py-2 border border-gold/25 rounded-full"
            style={{ background: 'rgba(201,168,76,0.06)' }}>
            <motion.div
              className="w-2 h-2 rounded-full bg-green-400"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="font-body text-xs text-gold/90 tracking-[0.2em] uppercase">
              Available for remote work
            </span>
          </div>
        </motion.div>

        <div className="overflow-hidden mb-1">
          <motion.h1
            className="font-display font-800 leading-[0.88] tracking-tighter text-text-primary"
            style={{ fontSize: 'clamp(5rem, 16vw, 15rem)' }}
            initial={{ y: '105%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.1, duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            {firstName}
          </motion.h1>
        </div>

        <div className="overflow-hidden mb-10">
          <motion.h1
            className="font-display font-800 leading-[0.88] tracking-tighter gold-gradient"
            style={{ fontSize: 'clamp(5rem, 16vw, 15rem)' }}
            initial={{ y: '105%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.22, duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            {lastName}
          </motion.h1>
        </div>

        <motion.div
          className="flex items-center gap-5 mb-4"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.85, duration: 0.6 }}
        >
          <div className="h-px w-10 bg-gold/50 shrink-0" />
          <p className="font-body text-sm md:text-base uppercase tracking-[0.18em]"
            style={{ color: 'rgba(240,237,232,0.45)' }}>
            Senior Fullstack Engineer &amp; Mobile Developer
          </p>
        </motion.div>

        <motion.p
          className="font-body max-w-lg text-base md:text-lg leading-relaxed mb-12"
          style={{ color: 'rgba(154,149,144,0.75)' }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.7 }}
        >
          8 years building production SaaS platforms, mobile apps, and backend systems.
          Based in Buea, Cameroon — building for global markets.
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.7 }}
        >
          <Link href="/work">
            <motion.button
              className="relative px-8 py-3.5 font-display font-700 text-sm tracking-[0.15em] uppercase overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #c9a84c, #e05c2a)', color: '#0a0a0a', borderRadius: 3 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <motion.div
                className="absolute inset-0 bg-white"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.35 }}
                style={{ opacity: 0.1 }}
              />
              <span className="relative z-10">View My Work</span>
            </motion.button>
          </Link>

          <Link href="/contact">
            <motion.button
              className="px-8 py-3.5 font-display font-700 text-sm tracking-[0.15em] uppercase"
              style={{ color: '#c9a84c', border: '1px solid rgba(201,168,76,0.3)', borderRadius: 3 }}
              whileHover={{ scale: 1.03, borderColor: 'rgba(201,168,76,0.65)' } as never}
              whileTap={{ scale: 0.97 }}
            >
              Get In Touch
            </motion.button>
          </Link>

          <div className="hidden lg:flex items-center ml-4">
            {[
              { label: 'Years', value: '8+' },
              { label: 'Projects', value: '15+' },
              { label: 'Markets', value: '3' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center px-6 border-l border-gold/10">
                <span className="font-display font-800 text-2xl leading-none" style={{ color: '#c9a84c' }}>
                  {stat.value}
                </span>
                <span className="font-body text-xs tracking-[0.2em] uppercase mt-1.5"
                  style={{ color: 'rgba(90,85,80,1)' }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 0.8 }}
      >
        <span className="font-body text-[10px] tracking-[0.4em] uppercase"
          style={{ color: 'rgba(90,85,80,0.8)' }}>
          Scroll
        </span>
        <div className="w-px h-14 relative overflow-hidden" style={{ background: 'rgba(201,168,76,0.12)' }}>
          <motion.div
            className="absolute top-0 left-0 w-full"
            style={{ height: '45%', background: 'linear-gradient(to bottom, #c9a84c, rgba(201,168,76,0))' }}
            animate={{ y: ['0%', '230%', '230%', '0%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', times: [0, 0.5, 0.5, 1] }}
          />
        </div>
      </motion.div>
    </section>
  )
}