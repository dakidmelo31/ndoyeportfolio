'use client'

import { motion } from 'framer-motion'

const stack = [
  'Next.js', 'Flutter', 'Node.js', 'TypeScript', 'React',
  'PostgreSQL', 'Three.js', 'Docker', 'Supabase', 'Prisma',
  'Framer Motion', 'Firebase', 'Redis', 'PHP', 'MySQL',
  'TailwindCSS', 'Dart', 'GSAP', 'Stripe', 'WordPress',
]

const doubled = [...stack, ...stack]

export default function TechMarquee() {
  return (
    <section className="relative py-10 overflow-hidden border-y border-gold/8">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(to right, #0a0a0a 0%, transparent 8%, transparent 92%, #0a0a0a 100%)' }}
      />

      <div className="flex gap-0 whitespace-nowrap">
        <motion.div
          className="flex gap-0 shrink-0"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        >
          {doubled.map((tech, i) => (
            <div key={i} className="flex items-center shrink-0">
              <span className="font-display font-600 text-xs tracking-[0.25em] uppercase px-6 py-1"
                style={{ color: i % 5 === 0 ? '#c9a84c' : 'rgba(240,237,232,0.25)' }}
              >
                {tech}
              </span>
              <span className="text-gold/20 text-xs shrink-0">*</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}