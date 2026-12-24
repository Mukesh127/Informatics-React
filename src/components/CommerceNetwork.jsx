import { useEffect, useRef } from 'react'

/**
 * Radial "commerce network" burst — rays fan out from a point near the bottom,
 * each tipped with a node, with a travelling glow and pointer interaction.
 * Ported from the provided reference animation. Self-contained canvas 2D.
 */
export default function CommerceNetwork() {
  const canvasRef = useRef(null)
  const hostRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = hostRef.current
    if (!canvas || !host) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const context = canvas.getContext('2d')
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, strength: 0, targetStrength: 0 }
    let paths = [], width = 0, height = 0, dpr = 1, frame

    // Deterministic randomness keeps the network stable when its canvas is resized.
    const random = (seed) => {
      const value = Math.sin(seed * 999.91) * 43758.5453
      return value - Math.floor(value)
    }
    const pointAt = (path, t) => ({
      x: path.startX + (path.endX - path.startX) * t,
      y: path.startY + (path.endY - path.startY) * t,
    })

    function makePaths() {
      const count = Math.min(300, Math.max(150, Math.round(width / 5.8)))
      paths = Array.from({ length: count }, (_, index) => {
        const spread = random(index + 2)
        const heightBias = random(index + 91)
        const startX = width * (0.5 + (random(index + 41) - 0.5) * 0.075)
        const startY = height * 1.02
        const endX = width * (0.04 + spread * 0.92)
        const endY = height * (0.05 + Math.pow(heightBias, 0.85) * 0.88)
        return {
          startX, startY, endX, endY,
          hue: 276 + random(index + 61) * 60,
          alpha: 0.22 + random(index + 71) * 0.38,
          duration: 18000 + random(index + 81) * 16000,
          delay: random(index + 101) * 34000,
          endpoint: random(index + 111) > 0.13,
        }
      })
    }

    function resize() {
      const bounds = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.round(bounds.width)
      height = Math.round(bounds.height)
      canvas.width = width * dpr
      canvas.height = height * dpr
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      pointer.x = pointer.targetX = width * 0.5
      pointer.y = pointer.targetY = height * 0.66
      makePaths()
    }

    function draw(now = 0) {
      context.clearRect(0, 0, width, height)
      pointer.x += (pointer.targetX - pointer.x) * 0.085
      pointer.y += (pointer.targetY - pointer.y) * 0.085
      pointer.strength += (pointer.targetStrength - pointer.strength) * 0.08

      paths.forEach((path) => {
        const distance = Math.hypot(path.endX - pointer.x, path.endY - pointer.y)
        const influence = Math.max(0, 1 - distance / 220) ** 2 * pointer.strength
        const directionX = distance ? (path.endX - pointer.x) / distance : 0
        const directionY = distance ? (path.endY - pointer.y) / distance : 0
        const shiftX = directionX * influence * 25
        const shiftY = directionY * influence * 25
        context.beginPath()
        context.moveTo(path.startX, path.startY)
        context.lineTo(path.endX + shiftX, path.endY + shiftY)
        context.lineWidth = 0.6 + influence * 0.72
        context.strokeStyle = `hsla(${path.hue}, 88%, 54%, ${path.alpha + influence * 0.32})`
        context.stroke()
        if (path.endpoint) {
          context.beginPath()
          context.arc(path.endX + shiftX, path.endY + shiftY, 2 + influence * 1.5 + Math.sin((now + path.delay) / 5000) * 0.35, 0, Math.PI * 2)
          context.fillStyle = `hsla(${path.hue}, 88%, 48%, ${Math.min(path.alpha + 0.3, 0.74)})`
          context.fill()
        }
        if (!reduceMotion.matches) {
          const progress = ((now + path.delay) % path.duration) / path.duration
          const glow = pointAt(path, progress)
          const fade = Math.sin(Math.PI * progress)
          context.beginPath()
          context.arc(glow.x, glow.y, 1.8, 0, Math.PI * 2)
          context.fillStyle = `hsla(${path.hue}, 100%, 62%, ${fade * 0.75})`
          context.fill()
        }
      })
      if (!reduceMotion.matches || pointer.strength > 0.01) frame = requestAnimationFrame(draw)
    }

    const onMove = (event) => {
      const bounds = host.getBoundingClientRect()
      pointer.targetX = event.clientX - bounds.left
      pointer.targetY = event.clientY - bounds.top
      pointer.targetStrength = 1
      if (!reduceMotion.matches) cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    }
    const onLeave = () => { pointer.targetStrength = 0 }
    const onReduceChange = ({ matches }) => {
      cancelAnimationFrame(frame)
      draw(performance.now())
      if (!matches) frame = requestAnimationFrame(draw)
    }

    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)
    reduceMotion.addEventListener('change', onReduceChange)
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    resize()
    draw(performance.now())

    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      reduceMotion.removeEventListener('change', onReduceChange)
    }
  }, [])

  return (
    <div ref={hostRef} className="edt-net">
      <canvas ref={canvasRef} className="edt-net-canvas" aria-hidden="true" />
    </div>
  )
}
