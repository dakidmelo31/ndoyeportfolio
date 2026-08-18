'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function HeroMesh() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = mountRef.current
    if (!el) return

    const W = window.innerWidth
    const H = window.innerHeight

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 100)
    camera.position.set(0, 0, 5)

    const cols = 60
    const rows = 40
    const positions: number[] = []
    const indices: number[] = []
    const basePositions: number[] = []

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c / (cols - 1) - 0.5) * 16
        const y = (r / (rows - 1) - 0.5) * 9
        positions.push(x, y, 0)
        basePositions.push(x, y)
      }
    }

    for (let r = 0; r < rows - 1; r++) {
      for (let c = 0; c < cols - 1; c++) {
        const a = r * cols + c
        const b = a + 1
        const d = a + cols
        const e = d + 1
        indices.push(a, b, d, b, e, d)
      }
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setIndex(indices)
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xc9a84c,
      wireframe: true,
      transparent: true,
      opacity: 0.09,
    })
    const mesh = new THREE.Mesh(geometry, wireMat)
    scene.add(mesh)

    const dotPositions: number[] = []
    for (let r = 0; r < rows; r += 4) {
      for (let c = 0; c < cols; c += 4) {
        const i = r * cols + c
        dotPositions.push(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2])
      }
    }
    const dotGeo = new THREE.BufferGeometry()
    dotGeo.setAttribute('position', new THREE.Float32BufferAttribute(dotPositions, 3))
    const dotMat = new THREE.PointsMaterial({ color: 0xe8c46a, size: 0.04, transparent: true, opacity: 0.6 })
    scene.add(new THREE.Points(dotGeo, dotMat))

    const mouse = { x: 0, y: 0 }
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', handleMouseMove)

    const posAttr = geometry.attributes.position as THREE.BufferAttribute
    let frame = 0
    let rafId: number

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      frame++
      const t = frame * 0.007

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c
          const bx = basePositions[i * 2]
          const by = basePositions[i * 2 + 1]
          const wave =
            Math.sin(bx * 0.35 + t) * 0.22 +
            Math.sin(bx * 0.18 - t * 0.6 + r * 0.12) * 0.14 +
            Math.sin(c * 0.09 + t * 0.45) * 0.09
          posAttr.setY(i, by + wave)
          posAttr.setZ(i, wave * 0.4 + mouse.x * 0.08 * Math.sin(r * 0.18))
        }
      }
      posAttr.needsUpdate = true

      mesh.rotation.x += (mouse.y * 0.06 - mesh.rotation.x) * 0.035
      mesh.rotation.y += (mouse.x * 0.06 - mesh.rotation.y) * 0.035
      wireMat.opacity = 0.07 + Math.sin(t * 0.5) * 0.025

      renderer.render(scene, camera)
    }
    animate()

    const handleResize = () => {
      const nw = window.innerWidth
      const nh = window.innerHeight
      camera.aspect = nw / nh
      camera.updateProjectionMatrix()
      renderer.setSize(nw, nh)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    />
  )
}