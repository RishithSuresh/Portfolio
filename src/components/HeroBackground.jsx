import { useEffect, useRef } from 'react'
import { useTheme } from './ThemeProvider'

/**
 * Architectural Hero background focused on flowing line animations:
 * layered harmonic silk lines, sweeping dashed blueprint vectors,
 * breathing Lissajous curves, rotating astrolabe arcs, and light
 * pointer-reactive particles.
 */
export default function HeroBackground() {
  const canvasRef = useRef(null)
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false })
  const { theme, season } = useTheme()
  const isDark = theme === 'dark'

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let rafId = 0
    let width = 0
    let height = 0
    let time = 0
    let lastRippleAt = 0

    const seasonShades = {
      winter: isDark
        ? ['#bde4f7', '#edf6f9', '#219ebc', '#8ecae6', '#ffb703', '#83c5be', '#e0f4fc']
        : ['#219ebc', '#8ecae6', '#006d77', '#78a2b8', '#ff7d00', '#15616d', '#e0f4fc'],
      spring: isDark
        ? ['#f9a8c9', '#ffd6e2', '#95d5b2', '#52b788', '#ffb703', '#ffddd2', '#83c5be']
        : ['#52b788', '#f472a4', '#40916c', '#f9a8c9', '#ff7d00', '#006d77', '#ffd6e2'],
      summer: isDark
        ? ['#ffb703', '#ffecd1', '#00b4d8', '#83c5be', '#ff7d00', '#ffd166', '#90e0ef']
        : ['#0096c7', '#ffb703', '#006d77', '#fb8500', '#ff7d00', '#15616d', '#90e0ef'],
      autumn: isDark
        ? ['#f4a261', '#ffecd1', '#e76f51', '#e9c46a', '#ff7d00', '#83c5be', '#ffddd2']
        : ['#006d77', '#f4a261', '#e76f51', '#d95d39', '#ff7d00', '#78290f', '#ffddd2']
    }

    const shades = seasonShades[season] || seasonShades.autumn

    const fadeStop = isDark ? 'rgba(3, 19, 31, 0)' : 'rgba(237, 246, 249, 0)'

    // Gently reduced particle & polygon counts so the typography breathes
    const motes = Array.from({ length: 18 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00028,
      vy: -0.00014 - Math.random() * 0.00018,
      r: 1.5 + (i % 4) * 0.6,
      color: shades[i % shades.length],
      kind: i % 3 === 0 ? 'star' : i % 3 === 1 ? 'ring' : 'dot',
      phase: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.8
    }))

    const polygons = Array.from({ length: 4 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.0001 - Math.random() * 0.00012,
      size: 11 + (i % 3) * 5,
      sides: i % 2 === 0 ? 3 : 6,
      angle: Math.random() * Math.PI * 2,
      spin: (i % 2 === 0 ? 1 : -1) * 0.0035,
      color: shades[(i * 2) % shades.length]
    }))

    // Balanced set of sweeping blueprint lines
    const scanLines = [
      {
        axis: 'x',
        pos: 0.22,
        speed: 0.015,
        color: isDark ? 'rgba(131, 197, 190, 0.14)' : 'rgba(0, 109, 119, 0.09)',
        dash: [14, 22]
      },
      {
        axis: 'y',
        pos: 0.72,
        speed: -0.012,
        color: isDark ? 'rgba(226, 149, 120, 0.16)' : 'rgba(226, 149, 120, 0.11)',
        dash: [18, 20]
      }
    ]

    const ripples = []
    const bursts = []

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = parent.clientWidth
      height = parent.clientHeight
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const onPointerMove = e => {
      const rect = canvas.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width)
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height)
      pointerRef.current = { x: nx, y: ny, active: true }

      const now = performance.now()
      if (!reducedMotion && now - lastRippleAt > 240 && ripples.length < 7) {
        lastRippleAt = now
        ripples.push({
          x: nx * width,
          y: ny * height,
          r: 6,
          alpha: 0.34,
          color: ripples.length % 2 === 0 ? '131, 197, 190' : '226, 149, 120'
        })
      }
    }

    const onPointerDown = e => {
      if (reducedMotion) return
      const rect = canvas.getBoundingClientRect()
      const bx = e.clientX - rect.left
      const by = e.clientY - rect.top
      ripples.push({ x: bx, y: by, r: 8, alpha: 0.5, color: '255, 125, 0' })
      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.25
        const speed = 1.4 + Math.random() * 1.8
        bursts.push({
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 3 + Math.random() * 2.5,
          alpha: 0.85,
          color: shades[i % shades.length]
        })
      }
    }

    const onPointerLeave = () => {
      pointerRef.current.active = false
    }

    const parentEl = canvas.parentElement
    parentEl?.addEventListener('pointermove', onPointerMove, { passive: true })
    parentEl?.addEventListener('pointerdown', onPointerDown)
    parentEl?.addEventListener('pointerleave', onPointerLeave)

    const drawStar4 = (x, y, size, color, alpha, rotation = 0) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      ctx.globalAlpha = alpha
      ctx.fillStyle = color
      ctx.beginPath()
      const inner = size * 0.28
      ctx.moveTo(0, -size)
      ctx.lineTo(inner, -inner)
      ctx.lineTo(size, 0)
      ctx.lineTo(inner, inner)
      ctx.lineTo(0, size)
      ctx.lineTo(-inner, inner)
      ctx.lineTo(-size, 0)
      ctx.lineTo(-inner, -inner)
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }

    const drawPolygon = (x, y, size, sides, angle, color, alpha) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(angle)
      ctx.globalAlpha = alpha
      ctx.strokeStyle = color
      ctx.lineWidth = 1.15
      ctx.beginPath()
      for (let i = 0; i < sides; i++) {
        const a = (Math.PI * 2 * i) / sides
        const px = Math.cos(a) * size
        const py = Math.sin(a) * size
        if (i === 0) ctx.moveTo(px, py)
        else ctx.lineTo(px, py)
      }
      ctx.closePath()
      ctx.stroke()
      ctx.restore()
    }

    const drawBloom = (cx, cy, radius, rgba) => {
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius)
      grad.addColorStop(0, rgba)
      grad.addColorStop(1, fadeStop)
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(cx, cy, radius, 0, Math.PI * 2)
      ctx.fill()
    }

    const waveY = (nx, yRatio, amp, freq, speed, phaseOffset) =>
      height * yRatio +
      Math.sin(nx * freq + time * speed + phaseOffset) * amp +
      Math.cos(nx * (freq * 0.6) - time * speed * 0.75 + phaseOffset) * (amp * 0.42)

    const drawWaveBand = (yRatio, amp, freq, speed, strokeRgba, fillRgba, phaseOffset, pulseColor, pulseSpeed, dash = []) => {
      ctx.save()
      ctx.beginPath()
      for (let x = 0; x <= width; x += 8) {
        const nx = x / Math.max(1, width)
        const y = waveY(nx, yRatio, amp, freq, speed, phaseOffset)
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.strokeStyle = strokeRgba
      ctx.lineWidth = 1.25
      if (dash.length) {
        ctx.setLineDash(dash)
        ctx.lineDashOffset = -time * speed * 26
      }
      ctx.stroke()

      if (fillRgba) {
        ctx.setLineDash([])
        ctx.lineTo(width, height)
        ctx.lineTo(0, height)
        ctx.closePath()
        const grad = ctx.createLinearGradient(0, height * yRatio - amp, 0, height)
        grad.addColorStop(0, fillRgba)
        grad.addColorStop(1, fadeStop)
        ctx.fillStyle = grad
        ctx.fill()
      }

      if (pulseColor) {
        const pnx = ((time * pulseSpeed + phaseOffset * 0.2) % 1.2) - 0.1
        if (pnx >= 0 && pnx <= 1) {
          const px = pnx * width
          const py = waveY(pnx, yRatio, amp, freq, speed, phaseOffset)
          const glow = ctx.createRadialGradient(px, py, 0, px, py, 14)
          glow.addColorStop(0, pulseColor)
          glow.addColorStop(1, fadeStop)
          ctx.fillStyle = glow
          ctx.beginPath()
          ctx.arc(px, py, 14, 0, Math.PI * 2)
          ctx.fill()

          ctx.fillStyle = '#ffffff'
          ctx.beginPath()
          ctx.arc(px, py, 2, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.restore()
    }

    const drawLissajous = (cx, cy, rx, ry, aFreq, bFreq, phase, color, dash = []) => {
      ctx.save()
      ctx.strokeStyle = color
      ctx.lineWidth = 1.05
      if (dash.length) {
        ctx.setLineDash(dash)
        ctx.lineDashOffset = -time * 18
      }
      ctx.beginPath()
      const steps = 160
      for (let i = 0; i <= steps; i++) {
        const t = (Math.PI * 2 * i) / steps
        const x = cx + Math.sin(aFreq * t + phase) * rx
        const y = cy + Math.sin(bFreq * t) * ry
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
      ctx.restore()
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      // 1. Drifting multi-shade seasonal atmospheric blooms
      const seasonBloomSets = {
        winter: [
          isDark ? 'rgba(33, 158, 188, 0.28)' : 'rgba(142, 202, 230, 0.42)',
          isDark ? 'rgba(131, 197, 190, 0.16)' : 'rgba(224, 244, 252, 0.56)',
          isDark ? 'rgba(255, 183, 3, 0.12)' : 'rgba(189, 228, 247, 0.34)',
          isDark ? 'rgba(0, 109, 119, 0.2)' : 'rgba(33, 158, 188, 0.16)',
          isDark ? 'rgba(142, 202, 230, 0.14)' : 'rgba(131, 197, 190, 0.2)'
        ],
        spring: [
          isDark ? 'rgba(82, 183, 136, 0.22)' : 'rgba(149, 213, 178, 0.36)',
          isDark ? 'rgba(244, 114, 164, 0.16)' : 'rgba(255, 214, 226, 0.52)',
          isDark ? 'rgba(255, 183, 3, 0.11)' : 'rgba(255, 221, 210, 0.3)',
          isDark ? 'rgba(64, 145, 108, 0.18)' : 'rgba(82, 183, 136, 0.18)',
          isDark ? 'rgba(249, 168, 201, 0.15)' : 'rgba(249, 168, 201, 0.24)'
        ],
        summer: [
          isDark ? 'rgba(0, 150, 199, 0.26)' : 'rgba(144, 224, 239, 0.4)',
          isDark ? 'rgba(255, 183, 3, 0.16)' : 'rgba(255, 214, 112, 0.36)',
          isDark ? 'rgba(255, 125, 0, 0.15)' : 'rgba(255, 125, 0, 0.14)',
          isDark ? 'rgba(131, 197, 190, 0.18)' : 'rgba(0, 150, 199, 0.16)',
          isDark ? 'rgba(251, 133, 0, 0.16)' : 'rgba(255, 236, 209, 0.38)'
        ],
        autumn: [
          isDark ? 'rgba(0, 109, 119, 0.26)' : 'rgba(131, 197, 190, 0.32)',
          isDark ? 'rgba(231, 111, 81, 0.16)' : 'rgba(255, 221, 210, 0.52)',
          isDark ? 'rgba(255, 125, 0, 0.15)' : 'rgba(244, 162, 97, 0.18)',
          isDark ? 'rgba(131, 197, 190, 0.14)' : 'rgba(226, 149, 120, 0.18)',
          isDark ? 'rgba(155, 34, 38, 0.22)' : 'rgba(231, 111, 81, 0.2)'
        ]
      }
      const bCols = seasonBloomSets[season] || seasonBloomSets.autumn

      const blooms = [
        {
          x: width * (0.2 + Math.sin(time * 0.26) * 0.09),
          y: height * (0.3 + Math.cos(time * 0.22) * 0.08),
          r: Math.max(width, height) * 0.36,
          rgba: bCols[0]
        },
        {
          x: width * (0.8 + Math.cos(time * 0.24) * 0.09),
          y: height * (0.32 + Math.sin(time * 0.25) * 0.09),
          r: Math.max(width, height) * 0.34,
          rgba: bCols[1]
        },
        {
          x: width * (0.5 + Math.sin(time * 0.19 + 1.2) * 0.13),
          y: height * (0.68 + Math.cos(time * 0.22) * 0.08),
          r: Math.max(width, height) * 0.32,
          rgba: bCols[2]
        },
        {
          x: width * (0.62 + Math.cos(time * 0.18) * 0.1),
          y: height * (0.2 + Math.sin(time * 0.24) * 0.07),
          r: Math.max(width, height) * 0.26,
          rgba: bCols[3]
        },
        {
          x: width * (0.34 + Math.sin(time * 0.21 + 2.4) * 0.08),
          y: height * (0.72 + Math.cos(time * 0.18) * 0.07),
          r: Math.max(width, height) * 0.24,
          rgba: bCols[4]
        }
      ]
      blooms.forEach(b => drawBloom(b.x, b.y, b.r, b.rgba))

      // 2. Animated sweeping blueprint lines (horizontal, vertical & diagonal rays)
      scanLines.forEach(sl => {
        if (!reducedMotion) {
          sl.pos = (sl.pos + sl.speed * 0.016 + 1) % 1
        }
        ctx.save()
        ctx.strokeStyle = sl.color
        ctx.lineWidth = 0.9
        ctx.setLineDash(sl.dash)
        ctx.lineDashOffset = time * 22
        ctx.beginPath()
        if (sl.axis === 'x') {
          const x = sl.pos * width
          ctx.moveTo(x, 0)
          ctx.lineTo(x, height)
        } else {
          const y = sl.pos * height
          ctx.moveTo(0, y)
          ctx.lineTo(width, y)
        }
        ctx.stroke()
        ctx.restore()
      })

      const cx = width * 0.5
      const cy = height * 0.48

      // 3. Subtle Lissajous ribbon curve behind the centerpiece
      drawLissajous(
        cx,
        cy,
        width * 0.36,
        height * 0.25,
        2,
        3,
        time * 0.26,
        isDark ? 'rgba(131, 197, 190, 0.2)' : 'rgba(131, 197, 190, 0.15)',
        [10, 14]
      )

      // 4. 3 calmer layered harmonic wave lines + 2 surfing pulses
      drawWaveBand(
        0.24,
        20,
        4.8,
        0.48,
        isDark ? 'rgba(131, 197, 190, 0.22)' : 'rgba(0, 109, 119, 0.14)',
        isDark ? 'rgba(0, 109, 119, 0.08)' : 'rgba(131, 197, 190, 0.05)',
        0,
        isDark ? 'rgba(131, 197, 190, 0.58)' : 'rgba(0, 109, 119, 0.42)',
        0.11
      )
      drawWaveBand(
        0.55,
        22,
        5.2,
        0.42,
        isDark ? 'rgba(226, 149, 120, 0.28)' : 'rgba(226, 149, 120, 0.22)',
        isDark ? 'rgba(255, 125, 0, 0.04)' : 'rgba(255, 236, 209, 0.08)',
        2.1,
        isDark ? 'rgba(255, 125, 0, 0.65)' : 'rgba(255, 125, 0, 0.5)',
        0.13
      )
      drawWaveBand(
        0.78,
        17,
        4.6,
        -0.34,
        isDark ? 'rgba(255, 125, 0, 0.2)' : 'rgba(255, 125, 0, 0.14)',
        null,
        3.8,
        null,
        0,
        [8, 14]
      )

      // 5. Rotating degree dial & 2 astrolabe arcs with satellites
      const baseR = Math.min(width, height) * 0.44

      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(time * 0.045)
      ctx.strokeStyle = isDark ? 'rgba(131, 197, 190, 0.16)' : 'rgba(0, 109, 119, 0.09)'
      ctx.lineWidth = 0.85
      const tickR1 = baseR * 0.96
      const tickR2 = baseR * 1.01
      for (let i = 0; i < 24; i++) {
        const a = (Math.PI * 2 * i) / 24
        const len = i % 3 === 0 ? 1.04 : 1.0
        ctx.beginPath()
        ctx.moveTo(Math.cos(a) * tickR1, Math.sin(a) * tickR1)
        ctx.lineTo(Math.cos(a) * tickR2 * len, Math.sin(a) * tickR2 * len)
        ctx.stroke()
      }
      ctx.restore()

      const orbits = [
        {
          r: baseR * 0.72,
          start: time * 0.15,
          span: Math.PI * 1.05,
          color: isDark ? 'rgba(131, 197, 190, 0.22)' : 'rgba(0, 109, 119, 0.16)',
          dash: [],
          sat: '#ff7d00'
        },
        {
          r: baseR * 1.04,
          start: -time * 0.11 + 1.1,
          span: Math.PI * 0.95,
          color: isDark ? 'rgba(226, 149, 120, 0.26)' : 'rgba(226, 149, 120, 0.22)',
          dash: [4, 10],
          sat: isDark ? '#83c5be' : '#006d77'
        }
      ]

      orbits.forEach(o => {
        ctx.save()
        ctx.strokeStyle = o.color
        ctx.lineWidth = 1.1
        ctx.setLineDash(o.dash)
        ctx.beginPath()
        ctx.arc(cx, cy, o.r, o.start, o.start + o.span)
        ctx.stroke()

        const sx = cx + Math.cos(o.start) * o.r
        const sy = cy + Math.sin(o.start) * o.r
        ctx.setLineDash([])
        ctx.fillStyle = o.sat
        ctx.globalAlpha = 0.72
        ctx.beginPath()
        ctx.arc(sx, sy, 3.2, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })

      // 6. Subtle floating geometric polygons & calmer motes with constellation links
      polygons.forEach(p => {
        if (!reducedMotion) {
          p.x += p.vx
          p.y += p.vy
          p.angle += p.spin
          if (p.x < -0.05) p.x = 1.05
          if (p.x > 1.05) p.x = -0.05
          if (p.y < -0.05) p.y = 1.05
        }
        drawPolygon(p.x * width, p.y * height, p.size, p.sides, p.angle, p.color, 0.13)
      })

      const px = pointerRef.current.x * width
      const py = pointerRef.current.y * height

      const coords = motes.map(m => {
        if (!reducedMotion) {
          m.x += m.vx + Math.sin(time * 0.8 + m.phase) * 0.0001
          m.y += m.vy
          if (m.x < 0.01) m.x = 0.99
          if (m.x > 0.99) m.x = 0.01
          if (m.y < -0.02) m.y = 1.02
        }
        let x = m.x * width
        let y = m.y * height

        if (pointerRef.current.active) {
          const dx = x - px
          const dy = y - py
          const dist = Math.hypot(dx, dy)
          if (dist < 175 && dist > 1) {
            const push = (1 - dist / 175) * 15
            x += (dx / dist) * push
            y += (dy / dist) * push
          }
        }
        return { x, y, m }
      })

      for (let i = 0; i < coords.length; i++) {
        for (let j = i + 1; j < coords.length; j++) {
          const dx = coords[i].x - coords[j].x
          const dy = coords[i].y - coords[j].y
          const dist = Math.hypot(dx, dy)
          if (dist < 125) {
            ctx.save()
            ctx.strokeStyle = i % 2 === 0
              ? (isDark
                ? `rgba(131, 197, 190, ${(1 - dist / 125) * 0.2})`
                : `rgba(0, 109, 119, ${(1 - dist / 125) * 0.14})`)
              : (isDark
                ? `rgba(226, 149, 120, ${(1 - dist / 125) * 0.18})`
                : `rgba(226, 149, 120, ${(1 - dist / 125) * 0.12})`)
            ctx.lineWidth = 0.8
            ctx.beginPath()
            ctx.moveTo(coords[i].x, coords[i].y)
            ctx.lineTo(coords[j].x, coords[j].y)
            ctx.stroke()
            ctx.restore()
          }
        }
      }

      coords.forEach(({ x, y, m }) => {
        const twinkle = 0.42 + Math.sin(time * 2.2 + m.phase) * 0.24
        if (m.kind === 'star') {
          drawStar4(x, y, m.r * 2.3, m.color, twinkle + 0.15, time * m.spin)
        } else if (m.kind === 'ring') {
          ctx.save()
          ctx.globalAlpha = twinkle
          ctx.strokeStyle = m.color
          ctx.lineWidth = 1.2
          ctx.beginPath()
          ctx.arc(x, y, m.r * 1.4, 0, Math.PI * 2)
          ctx.stroke()
          ctx.restore()
        } else {
          ctx.save()
          ctx.globalAlpha = twinkle
          ctx.fillStyle = m.color
          ctx.beginPath()
          ctx.arc(x, y, m.r, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        }
      })

      // 7. Expanding ripples & click bursts
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i]
        rp.r += 1.75
        rp.alpha *= 0.966
        if (rp.alpha < 0.015) {
          ripples.splice(i, 1)
          continue
        }
        ctx.save()
        ctx.strokeStyle = `rgba(${rp.color}, ${rp.alpha})`
        ctx.lineWidth = 1.15
        ctx.beginPath()
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2)
        ctx.stroke()
        ctx.restore()
      }

      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i]
        b.x += b.vx
        b.y += b.vy
        b.vx *= 0.96
        b.vy *= 0.96
        b.alpha *= 0.94
        if (b.alpha < 0.03) {
          bursts.splice(i, 1)
          continue
        }
        drawStar4(b.x, b.y, b.size, b.color, b.alpha, time * 2)
      }

      if (!reducedMotion) {
        time += 0.016
        rafId = requestAnimationFrame(render)
      }
    }

    render()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      parentEl?.removeEventListener('pointermove', onPointerMove)
      parentEl?.removeEventListener('pointerdown', onPointerDown)
      parentEl?.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [isDark, season])

  return <canvas ref={canvasRef} className="hero-bg-canvas" aria-hidden="true" />
}
