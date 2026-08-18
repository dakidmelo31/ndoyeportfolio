'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { featuredProjects } from '@/data/projects'

function ProjectCard({ project, index }: { project: typeof featuredProjects[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: y * -10, y: x * 10 })
  }

  const onMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setHovered(false)
  }

  const categoryColors: Record<string, string> = {
    backend: '#c9a84c',
    mobile: '#e05c2a',
    web: '#6ab4e8',
    wordpress: '#a0c878',
  }

  return (
    <motion.div
      ref={cardRef}
      className="relative group cursor-pointer"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ delay: index * 0.15, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onMouseLeave}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
        z: hovered ? 20 : 0,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 } as never}
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
    >
      <Link href={`/work/${project.slug}`}>
        <div
          className="relative overflow-hidden rounded-2xl border transition-all duration-500"
          style={{
            background: 'linear-gradient(145deg, #141414, #0f0f0f)',
            borderColor: hovered ? 'rgba(201,168,76,0.3)' : 'rgba(201,168,76,0.08)',
            boxShadow: hovered ? '0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(201,168,76,0.15)' : 'none',
          }}
        >
          <div className="relative h-52 overflow-hidden bg-bg-elevated">
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${categoryColors[project.category]}10, transparent)`,
              }}
            >
              <span
                className="font-display font-800 text-8xl opacity-5 select-none"
                style={{ color: categoryColors[project.category] }}
              >
                {project.title.charAt(0)}
              </span>
            </div>

            <motion.div
              className="absolute inset-0"
              animate={{ opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.4 }}
              style={{
                background: `linear-gradient(135deg, ${categoryColors[project.category]}08, transparent)`,
              }}
            />

            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <div
                className="px-2.5 py-1 rounded-full text-xs font-body tracking-widest uppercase"
                style={{
                  color: categoryColors[project.category],
                  background: `${categoryColors[project.category]}15`,
                  border: `1px solid ${categoryColors[project.category]}30`,
                }}
              >
                {project.category}
              </div>
              <span className="font-body text-xs text-text-muted">{project.year}</span>
            </div>
          </div>

          <div className="p-6">
            <h3 className="font-display font-700 text-xl text-text-primary mb-1 group-hover:text-gold transition-colors duration-300">
              {project.title}
            </h3>
            <p className="font-body text-sm text-gold/60 mb-3 tracking-wide">{project.tagline}</p>
            <p className="font-body text-sm text-text-secondary leading-relaxed mb-5 line-clamp-2">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-5">
              {project.stack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 text-xs font-body rounded border"
                  style={{
                    color: 'rgba(240,237,232,0.5)',
                    borderColor: 'rgba(201,168,76,0.12)',
                    background: 'rgba(201,168,76,0.04)',
                  }}
                >
                  {tech}
                </span>
              ))}
              {project.stack.length > 4 && (
                <span className="px-2 py-0.5 text-xs font-body text-text-muted">
                  +{project.stack.length - 4}
                </span>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gold/5">
              <span className="font-display font-600 text-xs tracking-widest uppercase text-gold group-hover:text-gold-bright transition-colors duration-300">
                View Case Study
              </span>
              <motion.span
                className="text-gold text-sm"
                animate={{ x: hovered ? 4 : 0 }}
                transition={{ duration: 0.3 }}
              >
                →
              </motion.span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default function FeaturedProjects() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative py-32">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(201,168,76,0.02) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <motion.div
              className="mb-4 flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="font-body text-xs tracking-[0.3em] uppercase text-gold/60">Selected Work</span>
              <div className="h-px w-8 bg-gold/30" />
            </motion.div>

            <div className="overflow-hidden">
              <motion.h2
                className="font-display font-800 leading-none tracking-tight"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
                initial={{ y: '100%' }}
                animate={inView ? { y: 0 } : {}}
                transition={{ delay: 0.1, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              >
                Things I've
                <br />
                <span className="gold-gradient">shipped.</span>
              </motion.h2>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <Link href="/work">
              <button className="group flex items-center gap-3 font-display font-600 text-sm tracking-widest uppercase text-gold hover:text-gold-bright transition-colors duration-300 border border-gold/20 hover:border-gold/50 px-6 py-3 rounded">
                All Projects
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </button>
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: '1200px' }}>
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}