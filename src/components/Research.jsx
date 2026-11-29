import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, BookOpen } from 'lucide-react'
import { primaryResearch, researchPapers } from '../data/site'
import { useTheme } from './ThemeProvider'
import Reveal from './Reveal'
import SectionStickman from './SectionStickman'

function HarmonicWaveCanvas() {
  const canvasRef = useRef(null)
  const pointerRef = useRef({ x: 0.5, active: false })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let rafId = 0
    let phase = 0
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const waveYAt = (nx, cy, h, amp, freq, speed, offset) => {
      const focusX = pointerRef.current.active ? pointerRef.current.x : 0.5
      const envelope = Math.sin(nx * Math.PI)
      const boost = 1 + Math.exp(-Math.pow((nx - focusX) * 4.5, 2)) * 0.65
      return cy + Math.sin(nx * freq + phase * speed + offset) * amp * envelope * boost
    }

    const render = () => {
      const rect = canvas.getBoundingClientRect()
      const w = rect.width
      const h = rect.height
      ctx.clearRect(0, 0, w, h)

      // Subtle laboratory calibration gridlines
      ctx.strokeStyle = 'rgba(131, 197, 190, 0.1)'
      ctx.lineWidth = 1
      for (let gx = 1; gx < 6; gx++) {
        const px = (w / 6) * gx
        ctx.beginPath()
        ctx.moveTo(px, 0)
        ctx.lineTo(px, h)
        ctx.stroke()
      }
      for (let gy = 1; gy < 4; gy++) {
        const py = (h / 4) * gy
        ctx.beginPath()
        ctx.moveTo(0, py)
        ctx.lineTo(w, py)
        ctx.stroke()
      }

      const cy = h * 0.5

      const drawWave = (color, amp, freq, speed, width, offset, glow = false) => {
        ctx.save()
        if (glow) {
          ctx.shadowColor = color
          ctx.shadowBlur = 12
        }
        ctx.beginPath()
        ctx.strokeStyle = color
        ctx.lineWidth = width
        for (let x = 0; x <= w; x += 4) {
          const nx = x / w
          const y = waveYAt(nx, cy, h, amp, freq, speed, offset)
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
        ctx.restore()
      }

      drawWave('rgba(131, 197, 190, 0.85)', h * 0.24, 9, 0.9, 1.7, 0)
      drawWave('rgba(255, 221, 210, 0.72)', h * 0.18, 13, -1.1, 1.6, 1.4)
      drawWave('#ff7d00', h * 0.22, 7, 1.35, 2.7, 2.8, true)

      // Glowing signal tracer dots riding along the primary amber wave
      const nodePositions = [0.22, 0.52, 0.8]
      nodePositions.forEach((baseNx, idx) => {
        const nx = (baseNx + phase * 0.045 * (idx % 2 === 0 ? 1 : -1) + 1) % 1
        const px = nx * w
        const py = waveYAt(nx, cy, h, h * 0.22, 7, 1.35, 2.8)
        const aura = ctx.createRadialGradient(px, py, 0, px, py, 14)
        aura.addColorStop(0, 'rgba(255, 125, 0, 0.75)')
        aura.addColorStop(1, 'rgba(255, 125, 0, 0)')
        ctx.fillStyle = aura
        ctx.beginPath()
        ctx.arc(px, py, 14, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(px, py, 2.4, 0, Math.PI * 2)
        ctx.fill()
      })

      if (!reducedMotion) {
        phase += 0.026
        rafId = requestAnimationFrame(render)
      }
    }

    rafId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div
      className="research-canvas-wrap"
      onPointerMove={e => {
        const rect = e.currentTarget.getBoundingClientRect()
        pointerRef.current = {
          x: (e.clientX - rect.left) / rect.width,
          active: true
        }
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false
      }}
    >
      <canvas ref={canvasRef} className="research-canvas" aria-hidden="true" />
      <SectionStickman variant="surfer" className="stickman-wave-rider stickman-on-dark" width={44} height={42} />
    </div>
  )
}

export default function Research() {
  const { season } = useTheme()
  const showOnPanel = season === 'winter' || season === 'spring'
  const paperSlotIdx = season === 'summer' ? 0 : 2

  return (
    <section className="section" id="research">
      <Reveal className="section-heading">
        <div>
          <span className="eyebrow">03 / Research</span>
          <h2>
            Questions worth
            <br />
            <em>investigating.</em>
          </h2>
        </div>
        <p>
          Conference publications, cross-dataset evaluation, and deep-dive technical investigations
          across vision, audio, and clinical ML.
        </p>
      </Reveal>

      <Reveal className="research-panel">
        {showOnPanel && (
          <SectionStickman variant="telescope" className="stickman-research-ledge" width={46} height={42} />
        )}
        <div className="research-copy">
          <span className="eyebrow">{primaryResearch.eyebrow}</span>
          <h3>{primaryResearch.title}</h3>
          <span className="research-venue">{primaryResearch.venue}</span>
          <p>{primaryResearch.summary}</p>
          {primaryResearch.highlights?.length > 0 && (
            <div className="research-metrics">
              {primaryResearch.highlights.map(item => (
                <span key={item} className="research-metric-pill">
                  {item}
                </span>
              ))}
            </div>
          )}
          <Link className="text-link" to={primaryResearch.url}>
            {primaryResearch.ctaLabel} <ArrowUpRight size={16} />
          </Link>
        </div>

        <HarmonicWaveCanvas />
      </Reveal>

      <div className="papers-grid">
        {researchPapers.map((paper, idx) => {
          const isExternalFile = paper.url?.startsWith('/certificates/') || /^https?:\/\//i.test(paper.url || '')
          const cardContent = (
            <>
              <div className="paper-card-top">
                <span className="paper-status">{paper.status}</span>
                <BookOpen size={15} />
              </div>
              <h4>{paper.title}</h4>
              <span className="paper-venue">{paper.venue}</span>
              <p>{paper.summary}</p>
              {paper.url && (
                <span className="paper-card-footer">
                  {paper.ctaLabel || (isExternalFile ? 'View certificate' : 'Explore study')}
                  <ArrowUpRight size={14} />
                </span>
              )}
            </>
          )

          return (
            <Reveal
              key={paper.title}
              delay={idx * 0.06}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="paper-card-wrap"
            >
              {!showOnPanel && idx === paperSlotIdx && (
                <SectionStickman
                  variant="telescope"
                  className="stickman-paper-ledge"
                  width={44}
                  height={40}
                />
              )}
              {isExternalFile ? (
                <a className="paper-card" href={paper.url} target="_blank" rel="noreferrer">
                  {cardContent}
                </a>
              ) : paper.url ? (
                <Link className="paper-card" to={paper.url}>
                  {cardContent}
                </Link>
              ) : (
                <div className="paper-card">{cardContent}</div>
              )}
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
