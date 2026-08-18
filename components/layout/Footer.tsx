'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const links = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-gold/10 bg-bg-primary">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-full border border-gold/50 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-gold" />
              </div>
              <span className="font-display font-700 text-sm tracking-widest uppercase text-text-primary">
                Ndoye Philip
              </span>
            </div>
            <p className="font-body text-sm text-text-secondary leading-relaxed max-w-xs">
              Senior Fullstack Engineer building real products for real markets. Based in Buea, Cameroon. Available worldwide.
            </p>
          </div>

          <div>
            <p className="font-body text-xs tracking-[0.25em] uppercase text-gold/60 mb-4">Navigation</p>
            <div className="flex flex-col gap-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-body text-sm text-text-secondary hover:text-gold transition-colors duration-300 w-fit relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="font-body text-xs tracking-[0.25em] uppercase text-gold/60 mb-4">Connect</p>
            <div className="flex flex-col gap-2">
              {[
                { label: 'GitHub', href: '#' },
                { label: 'LinkedIn', href: '#' },
                { label: 'Email', href: 'mailto:#' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="font-body text-sm text-text-secondary hover:text-gold transition-colors duration-300 w-fit relative group"
                >
                  {s.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-gold/5">
          <p className="font-body text-xs text-text-muted tracking-wide">
            {year} Ndoye Philip. Built with Next.js and deployed on Vercel.
          </p>
          <div className="flex items-center gap-2">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-green-400"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="font-body text-xs text-text-secondary tracking-wide">
              Open to remote opportunities
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}