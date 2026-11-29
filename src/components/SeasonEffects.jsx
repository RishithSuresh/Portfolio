import { useEffect, useRef } from 'react'
import { useTheme } from './ThemeProvider'

/**
 * Full-viewport ambient seasonal canvas rendering subtle falling snow (winter),
 * drifting cherry-blossom petals (spring), rising warm sun-sparks (summer),
 * or swaying autumn maple leaves (autumn).
 */
export default function SeasonEffects() {
  const canvasRef = useRef(null)
  const { season, theme } = useTheme()
  const isDark = theme === 'dark'

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let rafId = 0
    let width = 0
    let height = 0
    let time = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const palettes = {
      winter: isDark
        ? ['#e0f4fc', '#bde4f7', '#ffffff', '#83c5be']
        : ['#ffffff', '#bce3f5', '#7ec4e2', '#9cd3ec'],
      spring: isDark
        ? ['#f9b4c4', '#ffd6e2', '#f472b6', '#95d5b2']
        : ['#f79ebb', '#f472a4', '#ffc8da', '#e5799f'],
      summer: isDark
        ? ['#ffd166', '#ff9f1c', '#83c5be', '#ffecd1']
        : ['#ff9f1c', '#f59e0b', '#00a896', '#ff7d00'],
      autumn: isDark
        ? ['#f4a261', '#e76f51', '#ffb703', '#e29578']
        : ['#d95d39', '#e07a2e', '#9b2226', '#c96f28']
    }

    const activeColors = palettes[season] || palettes.autumn
    const count = season === 'winter' ? 38 : season === 'summer' ? 24 : 26

    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size:
        season === 'winter'
          ? 2 + Math.random() * 3.4
          : season === 'summer'
            ? 2 + Math.random() * 2.8
            : 4.5 + Math.random() * 5,
      vx:
        season === 'autumn'
          ? 0.25 + Math.random() * 0.45
          : season === 'spring'
            ? 0.35 + Math.random() * 0.4
            : (Math.random() - 0.5) * 0.28,
      vy:
        season === 'summer'
          ? -(0.22 + Math.random() * 0.4)
          : season === 'winter'
            ? 0.5 + Math.random() * 0.75
            : 0.48 + Math.random() * 0.65,
      swayAmp: 0.35 + Math.random() * 0.75,
      swaySpeed: 0.7 + Math.random() * 1.1,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.025,
      phase: Math.random() * Math.PI * 2,
      alpha:
        season === 'winter'
          ? (isDark ? 0.42 + Math.random() * 0.38 : 0.5 + Math.random() * 0.35)
          : (isDark ? 0.38 + Math.random() * 0.32 : 0.32 + Math.random() * 0.32),
      color: activeColors[i % activeColors.length],
      crystal: season === 'winter' && i % 4 === 0
    }))

    const drawSnowflake = p => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.globalAlpha = p.alpha
      if (p.crystal) {
        ctx.rotate(p.rot)
        ctx.strokeStyle = p.color
        ctx.lineWidth = 1.1
        const arm = p.size * 1.55
        for (let a = 0; a < 3; a++) {
          ctx.beginPath()
          ctx.moveTo(-arm, 0)
          ctx.lineTo(arm, 0)
          ctx.stroke()
          ctx.rotate(Math.PI / 3)
        }
      } else {
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(0, 0, p.size, 0, Math.PI * 2)
        ctx.fill()
        if (!isDark) {
          ctx.strokeStyle = 'rgba(0, 109, 119, 0.16)'
          ctx.lineWidth = 0.6
          ctx.stroke()
        }
      }
      ctx.restore()
    }

    const drawPetal = p => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.scale(1, 0.65 + Math.sin(time * 2 + p.phase) * 0.25)
      ctx.globalAlpha = p.alpha
      ctx.fillStyle = p.color
      const s = p.size
      ctx.beginPath()
      ctx.moveTo(0, -s)
      ctx.bezierCurveTo(s * 0.9, -s * 0.6, s * 0.9, s * 0.6, 0, s * 0.85)
      ctx.bezierCurveTo(-s * 0.9, s * 0.6, -s * 0.9, -s * 0.6, 0, -s)
      ctx.fill()
      ctx.restore()
    }

    const drawSunMote = p => {
      const pulse = 0.6 + 0.4 * Math.sin(time * 2.4 + p.phase)
      ctx.save()
      ctx.globalAlpha = p.alpha * pulse
      const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3.4)
      glow.addColorStop(0, p.color)
      glow.addColorStop(1, 'rgba(255, 183, 3, 0)')
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size * 3.4, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    const drawLeaf = p => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.scale(1, 0.72 + Math.cos(time * 1.8 + p.phase) * 0.22)
      ctx.globalAlpha = p.alpha
      ctx.fillStyle = p.color
      const s = p.size
      ctx.beginPath()
      ctx.moveTo(0, -s * 1.1)
      ctx.quadraticCurveTo(s * 1.05, -s * 0.2, 0, s * 1.05)
      ctx.quadraticCurveTo(-s * 1.05, -s * 0.2, 0, -s * 1.1)
      ctx.fill()
      ctx.strokeStyle = isDark ? 'rgba(255, 236, 209, 0.35)' : 'rgba(120, 41, 15, 0.28)'
      ctx.lineWidth = 0.7
      ctx.beginPath()
      ctx.moveTo(0, -s * 0.7)
      ctx.lineTo(0, s * 1.25)
      ctx.stroke()
      ctx.restore()
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx + Math.sin(time * p.swaySpeed + p.phase) * p.swayAmp
          p.y += p.vy
          p.rot += p.rotSpeed

          if (p.y > height + 24) {
            p.y = -18
            p.x = Math.random() * width
          } else if (p.y < -24) {
            p.y = height + 18
            p.x = Math.random() * width
          }

          if (p.x > width + 24) p.x = -18
          else if (p.x < -24) p.x = width + 18
        }

        if (season === 'winter') drawSnowflake(p)
        else if (season === 'spring') drawPetal(p)
        else if (season === 'summer') drawSunMote(p)
        else drawLeaf(p)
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
    }
  }, [season, isDark])

  return <canvas ref={canvasRef} className="season-effects-canvas" aria-hidden="true" />
}
