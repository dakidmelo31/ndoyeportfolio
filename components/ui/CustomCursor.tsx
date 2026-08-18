'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [trail, setTrail] = useState({ x: -100, y: -100 })
  const [clicking, setClicking] = useState(false)
  const [hovering, setHovering] = useState(false)
  const rafRef = useRef<number>(0)
  const trailRef = useRef({ x: -100, y: -100 })
  const targetRef = useRef({ x: -100, y: -100 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY }
      setPos({ x: e.clientX, y: e.clientY })
    }

    const onDown = () => setClicking(true)
    const onUp = () => setClicking(false)

    const onEnterLink = (e: Event) => {
      if ((e.target as HTMLElement).closest('a, button')) setHovering(true)
    }
    const onLeaveLink = (e: Event) => {
      if ((e.target as HTMLElement).closest('a, button')) setHovering(false)
    }

    const animate = () => {
      trailRef.current = {
        x: trailRef.current.x + (targetRef.current.x - trailRef.current.x) * 0.1,
        y: trailRef.current.y + (targetRef.current.y - trailRef.current.y) * 0.1,
      }
      setTrail({ ...trailRef.current })
      rafRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('mouseover', onEnterLink)
    window.addEventListener('mouseout', onLeaveLink)
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('mouseover', onEnterLink)
      window.removeEventListener('mouseout', onLeaveLink)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99999] mix-blend-difference"
        animate={{
          x: trail.x - 20,
          y: trail.y - 20,
          scale: clicking ? 0.7 : hovering ? 1.8 : 1,
        }}
        transition={{ type: 'tween', duration: 0 }}
        style={{ width: 40, height: 40 }}
      >
        <div
          className="w-full h-full rounded-full border border-gold/60"
          style={{
            background: hovering ? 'rgba(201,168,76,0.12)' : 'transparent',
            transition: 'background 0.3s, transform 0.3s',
          }}
        />
      </motion.div>

      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99999]"
        animate={{ x: pos.x - 3, y: pos.y - 3 }}
        transition={{ type: 'tween', duration: 0 }}
        style={{ width: 6, height: 6 }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background: clicking ? '#e05c2a' : '#c9a84c',
            transition: 'background 0.15s',
          }}
        />
      </motion.div>
    </>
  )
}