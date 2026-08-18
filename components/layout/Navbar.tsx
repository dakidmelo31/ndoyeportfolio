'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

const links = [
  { href: '/', label: 'Home', num: '01' },
  { href: '/work', label: 'Work', num: '02' },
  { href: '/about', label: 'About', num: '03' },
  { href: '/contact', label: 'Contact', num: '04' },
]

const socials = [
  { label: 'GitHub', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Email', href: '#' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex items-center justify-between"
        animate={{
          backgroundColor: scrolled && !open ? 'rgba(10,10,10,0.85)' : 'transparent',
          backdropFilter: scrolled && !open ? 'blur(12px)' : 'blur(0px)',
        }}
        transition={{ duration: 0.4 }}
      >
        <Link href="/" onClick={() => setOpen(false)}>
          <motion.div
            className="relative z-[60] flex items-center gap-2 group"
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="w-8 h-8 rounded-full border border-gold/50 flex items-center justify-center"
              animate={{
                borderColor: open ? 'rgba(201,168,76,0.8)' : 'rgba(201,168,76,0.5)',
                rotate: open ? 180 : 0,
              }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-gold" />
            </motion.div>
            <motion.span
              className="font-display font-700 text-sm tracking-widest uppercase"
              animate={{ color: open ? '#c9a84c' : '#f0ede8' }}
              transition={{ duration: 0.3 }}
            >
              Ndoye Philip
            </motion.span>
          </motion.div>
        </Link>

        <motion.div className="relative z-[60] hidden md:flex items-center gap-8">
          {!open && links.map((link) => (
            <motion.div key={link.href} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Link
                href={link.href}
                className="font-body text-sm text-text-secondary hover:text-gold transition-colors duration-300 tracking-wide"
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <button
          onClick={() => setOpen(prev => !prev)}
          className="relative z-[60] flex flex-col items-end justify-center gap-[5px] w-10 h-10 focus:outline-none"
          aria-label="Toggle menu"
        >
          <motion.span
            className="block h-[1.5px] bg-current origin-center"
            animate={open
              ? { width: 28, rotate: 45, y: 6.5, backgroundColor: '#c9a84c' }
              : { width: 28, rotate: 0, y: 0, backgroundColor: '#f0ede8' }
            }
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.span
            className="block h-[1.5px] bg-current origin-center"
            animate={open
              ? { width: 28, opacity: 0, scaleX: 0, backgroundColor: '#c9a84c' }
              : { width: 20, opacity: 1, scaleX: 1, backgroundColor: '#f0ede8' }
            }
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.span
            className="block h-[1.5px] bg-current origin-center"
            animate={open
              ? { width: 28, rotate: -45, y: -6.5, backgroundColor: '#c9a84c' }
              : { width: 14, rotate: 0, y: 0, backgroundColor: '#f0ede8' }
            }
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          />
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="absolute inset-0"
              style={{ backgroundColor: '#080808' }}
            />

            <motion.div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              }}
            />

            <motion.div
              className="absolute top-1/2 -translate-y-1/2 right-16 text-[22vw] font-display font-800 leading-none select-none pointer-events-none"
              style={{ color: 'rgba(201,168,76,0.025)', letterSpacing: '-0.05em' }}
              initial={{ x: 80, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 80, opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            >
              MENU
            </motion.div>

            <div className="relative h-full flex flex-col justify-center px-10 md:px-20 lg:px-28">
              <motion.div
                className="mb-10"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: 0.15, duration: 0.5 }}
              >
                <span className="font-body text-xs tracking-[0.3em] uppercase text-gold/60">Navigation</span>
              </motion.div>

              <nav className="flex flex-col gap-1">
                {links.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -60, skewX: -4 }}
                    animate={{ opacity: 1, x: 0, skewX: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{
                      delay: 0.1 + i * 0.07,
                      duration: 0.65,
                      ease: [0.76, 0, 0.24, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-6 py-3 border-b border-gold/5 hover:border-gold/20 transition-colors duration-500"
                    >
                      <span className="font-body text-xs text-gold/40 group-hover:text-gold/70 transition-colors duration-300 w-6">
                        {link.num}
                      </span>
                      <motion.span
                        className="font-display font-800 text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight text-text-primary group-hover:text-gold transition-colors duration-300"
                        whileHover={{ x: 16 }}
                        transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
                      >
                        {link.label}
                      </motion.span>
                      <motion.span
                        className="ml-auto font-body text-xs text-gold/0 group-hover:text-gold/60 transition-colors duration-300 tracking-widest uppercase self-center"
                        initial={{ opacity: 0, x: -8 }}
                        whileHover={{ opacity: 1, x: 0 }}
                      >
                        View
                      </motion.span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                className="mt-16 flex items-center gap-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.45, duration: 0.5 }}
              >
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="font-body text-sm text-text-secondary hover:text-gold transition-colors duration-300 tracking-wide relative group"
                  >
                    {s.label}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-300" />
                  </a>
                ))}

                <div className="ml-auto flex items-center gap-2">
                  <motion.div
                    className="w-2 h-2 rounded-full bg-green-400"
                    animate={{ opacity: [1, 0.4, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className="font-body text-xs text-text-secondary tracking-wide">
                    Available for remote work
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[45] pointer-events-none"
            style={{ padding: '5vh 3vw' }}
            initial={{ opacity: 0, scale: 1, borderRadius: 0, rotateZ: 0 }}
            animate={{
              opacity: 1,
              scale: 0.82,
              borderRadius: 24,
              rotateZ: -1.5,
              y: -20,
            }}
            exit={{
              opacity: 0,
              scale: 1,
              borderRadius: 0,
              rotateZ: 0,
              y: 0,
            }}
            transition={{
              duration: 0.7,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            <div
              className="w-full h-full rounded-[inherit] overflow-hidden"
              style={{
                boxShadow: '0 40px 120px rgba(0,0,0,0.8), 0 0 0 1px rgba(201,168,76,0.15)',
              }}
            >
              <div
                id="page-snapshot"
                className="w-full h-full"
                style={{
                  background: 'linear-gradient(160deg, #111111 0%, #0a0a0a 100%)',
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}