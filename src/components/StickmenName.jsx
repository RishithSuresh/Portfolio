import { useEffect, useState } from 'react'
import { useTheme } from './ThemeProvider'
import { SeasonalHeadgear } from './SeasonalGear'

const DISPLAY_NAME = 'Rishith Suresh'
const BASELINE_Y = 230
const FONT_SIZE = 224
const CENTER_X = 680

// Default anchors verified from Maellen-e9j06.otf contours at 224px (BASELINE_Y = 230)
const DEFAULT_SPOTS = [
  { x: 192, y: 145 },  // 0: R left sweeping curl (greeting wave)
  { x: 282, y: 66 },   // 1: R wide upper crown (boarder / snowboarder / surfer)
  { x: 466, y: 162 },  // 2: s1 smooth dome (seasonal orb juggler)
  { x: 524, y: 66 },   // 3: h1 narrow tall crown (handstand balancer)
  { x: 636, y: 63 },   // 4: t_h twin-loop broad crown (skier / sprinter)
  { x: 681, y: 114 },  // 5: t_h projecting crossbar tip (ice/vine/palm climber)
  { x: 820, y: 111 },  // 6: S smooth left plateau (seasonal drink & laptop coder)
  { x: 930, y: 67 },   // 7: S towering right hood (ice/pond/reef angler)
  { x: 1026, y: 141 }, // 8: r sharp crest (snowball / glider / frisbee thrower)
  { x: 1216, y: 66 }   // 9: h2 tall loop crown (seasonal summiteer & prop)
]

const JUGGLE_COLORS = {
  winter: ['#e0f4fc', '#219ebc', '#ffffff'],
  spring: ['#f9a8c9', '#ffd6e2', '#95d5b2'],
  summer: ['#ffb703', '#00a8e8', '#ff7d00'],
  autumn: ['#f4a261', '#e76f51', '#9b2226']
}

function Star4({ cx, cy, size = 8.5, className = 'ornament-star' }) {
  const s = size
  const i = size * 0.28
  return (
    <path
      d={`M ${cx} ${cy - s} L ${cx + i} ${cy - i} L ${cx + s} ${cy} L ${cx + i} ${cy + i} L ${cx} ${cy + s} L ${cx - i} ${cy + i} L ${cx - s} ${cy} L ${cx - i} ${cy - i} Z`}
      className={className}
    />
  )
}

export default function StickmenName() {
  const [spots, setSpots] = useState(DEFAULT_SPOTS)
  const { season } = useTheme()
  const juggles = JUGGLE_COLORS[season] || JUGGLE_COLORS.autumn

  useEffect(() => {
    let cancelled = false

    const measureInk = () => {
      try {
        const canvas = document.createElement('canvas')
        canvas.width = 1360
        canvas.height = 340
        const ctx = canvas.getContext('2d', { willReadFrequently: true })
        if (!ctx) return

        ctx.clearRect(0, 0, canvas.width, canvas.height)
        ctx.font = `${FONT_SIZE}px 'Maellen'`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'alphabetic'
        ctx.fillStyle = '#000'
        ctx.fillText(DISPLAY_NAME, CENTER_X, BASELINE_Y)

        const metrics = ctx.measureText(DISPLAY_NAME)
        const totalW = metrics.width || 1095
        const startX = CENTER_X - totalW / 2
        const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data

        const hasInk = (x, y) => {
          const px = Math.round(x)
          const py = Math.round(y)
          if (px < 0 || px >= canvas.width || py < 0 || py >= canvas.height) return false
          return img[(py * canvas.width + px) * 4 + 3] > 85
        }

        const findTopY = (targetX, minY = 20, maxY = BASELINE_Y - 6) => {
          const cx = Math.round(targetX)
          for (let y = minY; y <= maxY; y++) {
            for (let dx = -1; dx <= 1; dx++) {
              if (hasInk(cx + dx, y)) return y
            }
          }
          return null
        }

        const findCrownSpot = (rMin, rMax, fallback, minY = 20, maxY = BASELINE_Y - 6) => {
          const xStart = Math.round(startX + totalW * rMin)
          const xEnd = Math.round(startX + totalW * rMax)
          let bestY = Infinity
          const bestXs = []

          for (let x = xStart; x <= xEnd; x += 2) {
            const y = findTopY(x, minY, maxY)
            if (y !== null) {
              if (y < bestY - 1) {
                bestY = y
                bestXs.length = 0
                bestXs.push(x)
              } else if (Math.abs(y - bestY) <= 1) {
                bestXs.push(x)
              }
            }
          }

          if (bestXs.length === 0) return fallback
          const midX = bestXs[Math.floor(bestXs.length / 2)]
          return { x: midX, y: bestY }
        }

        const findCrossbarTip = (rMin, rMax, yMin, yMax, fallback) => {
          const xStart = Math.round(startX + totalW * rMin)
          const xEnd = Math.round(startX + totalW * rMax)
          for (let x = xEnd; x >= xStart; x--) {
            for (let y = yMin; y <= yMax; y++) {
              if (hasInk(x, y)) return { x: x - 1, y }
            }
          }
          return fallback
        }

        const specs = [
          () => {
            const x = Math.round(startX + totalW * 0.054)
            return { x, y: findTopY(x, 120, 175) ?? DEFAULT_SPOTS[0].y }
          },
          () => findCrownSpot(0.125, 0.148, DEFAULT_SPOTS[1], 45, 95),
          () => findCrownSpot(0.295, 0.312, DEFAULT_SPOTS[2], 145, 185),
          () => findCrownSpot(0.348, 0.368, DEFAULT_SPOTS[3], 40, 95),
          () => findCrownSpot(0.452, 0.470, DEFAULT_SPOTS[4], 40, 95),
          () => findCrossbarTip(0.488, 0.518, 102, 126, DEFAULT_SPOTS[5]),
          () => {
            const x = Math.round(startX + totalW * 0.628)
            return { x, y: findTopY(x, 96, 138) ?? DEFAULT_SPOTS[6].y }
          },
          () => findCrownSpot(0.718, 0.742, DEFAULT_SPOTS[7], 40, 95),
          () => findCrownSpot(0.806, 0.826, DEFAULT_SPOTS[8], 125, 165),
          () => findCrownSpot(0.978, 0.996, DEFAULT_SPOTS[9], 40, 95)
        ]

        const computed = specs.map(fn => fn())
        if (!cancelled) setSpots(computed)
      } catch {
        // Keep fontTools-verified fallback coordinates
      }
    }

    const loadFont = async () => {
      try {
        if (document.fonts?.load) {
          await document.fonts.load(`${FONT_SIZE}px 'Maellen'`)
          await document.fonts.ready
        }
      } catch {
        // Ignore font loading errors
      }
      if (!cancelled) measureInk()
    }

    loadFont()
    window.addEventListener('resize', measureInk)
    return () => {
      cancelled = true
      window.removeEventListener('resize', measureInk)
    }
  }, [])

  const boardColor =
    season === 'winter'
      ? '#219ebc'
      : season === 'spring'
        ? '#f472b6'
        : season === 'summer'
          ? '#ffb703'
          : '#e76f51'

  const flagColor =
    season === 'winter'
      ? '#219ebc'
      : season === 'spring'
        ? '#f472b6'
        : season === 'summer'
          ? '#ffb703'
          : '#d95d39'

  return (
    <div className="stickmen-stage">
      <svg
        className="stickmen-svg"
        viewBox="30 8 1300 322"
        shapeRendering="geometricPrecision"
        role="img"
        aria-label={`Rishith Suresh in Maellen decorative font with ${season}-themed animated stickmen`}
      >
        <defs>
          <linearGradient id="glyphGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#001524" />
            <stop offset="55%" stopColor="#063744" />
            <stop offset="100%" stopColor="#001524" />
          </linearGradient>

          <linearGradient id="glyphGradDark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffecd1" />
            <stop offset="55%" stopColor="#edf6f9" />
            <stop offset="100%" stopColor="#83c5be" />
          </linearGradient>

          <filter id="textGlow" x="-16%" y="-24%" width="132%" height="148%">
            <feGaussianBlur stdDeviation="6.5" result="blurA" />
            <feColorMatrix
              in="blurA"
              type="matrix"
              values="0 0 0 0 1   0 0 0 0 0.8   0 0 0 0 0.56  0 0 0 0.72 0"
              result="warmGlow"
            />
            <feMerge>
              <feMergeNode in="warmGlow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Gossamer Compass Circles & Twinkling Stars framing Maellen script */}
        <g aria-hidden="true">
          <g className="anim-orbit-cw" style={{ transformOrigin: '240px 160px' }}>
            <circle cx="240" cy="160" r="92" className="ornament-arc" />
          </g>
          <g className="anim-orbit-ccw" style={{ transformOrigin: '840px 165px' }}>
            <circle cx="840" cy="165" r="90" className="ornament-arc-accent" />
          </g>
          <ellipse cx="680" cy="175" rx="575" ry="122" className="ornament-orbit" />

          <Star4 cx={spots[1].x + 128} cy={spots[1].y + 24} size={8} className="ornament-star anim-twinkle" />
          <Star4 cx={spots[7].x - 42} cy={spots[7].y - 24} size={7.5} className="ornament-star anim-twinkle-delay" />
          <Star4 cx={spots[9].x + 22} cy={spots[9].y - 38} size={8.5} className="ornament-star-teal anim-twinkle" />
        </g>

        {/* Soft luminous light glow behind Maellen lettering */}
        <text
          x={CENTER_X}
          y={BASELINE_Y}
          textAnchor="middle"
          className="maellen-name-glow"
          filter="url(#textGlow)"
          aria-hidden="true"
        >
          {DISPLAY_NAME}
        </text>

        {/* Crisp 1px bottom-right hairline trace */}
        <text
          x={CENTER_X + 1.8}
          y={BASELINE_Y + 2}
          textAnchor="middle"
          className="maellen-name-trace"
          aria-hidden="true"
        >
          {DISPLAY_NAME}
        </text>

        {/* Main Maellen Font Text */}
        <text
          x={CENTER_X}
          y={BASELINE_Y}
          textAnchor="middle"
          className="maellen-name-text"
        >
          {DISPLAY_NAME}
        </text>

        {/* 10 Articulated Seasonal Stickmen Performing Diverse Activities */}
        <g className="stickmen-layer">
          {/* 1. Greeter on R's left curl wearing seasonal attire */}
          <g transform={`translate(${spots[0].x}, ${spots[0].y})`}>
            <path d="M-5 0 L0 -9 M5 0 L0 -9" className="stick-limb" />
            <g transform="translate(0, -9)">
              <g className="anim-sway-torso">
                <path d="M0 0 L0 -14" className="stick-limb" />
                <circle cx="0" cy="-18" r="3.8" fill="#ff7d00" stroke="#001524" strokeWidth="1.2" />
                <SeasonalHeadgear season={season} x={0} y={-18} r={3.8} neck />
                <path d="M0 -10 L6 -3" className="stick-limb" />
                <path d="M0 -10 L-6 -14" className="stick-limb" />
                <g transform="translate(-6, -14)">
                  <path d="M0 0 L-4 -6" className="stick-limb anim-elbow-wave-left" />
                </g>
              </g>
            </g>
          </g>

          {/* 2. Season-adapted Boarder: Snowboarder (Winter), Wave Surfer (Summer), Petal/Leaf Carver */}
          <g transform={`translate(${spots[1].x}, ${spots[1].y})`}>
            <g className="anim-skate-real">
              <g className="anim-skate-crouch">
                <circle cx="0" cy="-27" r="3.8" fill="#ffddd2" stroke="#001524" strokeWidth="1.2" />
                <SeasonalHeadgear season={season} x={0} y={-27} r={3.8} neck />
                <path d="M0 -23 L-1 -11" className="stick-limb" />
                <path d="M-1 -11 L-5 -6 L-4 -2 M-1 -11 L5 -6 L4 -2" className="stick-limb" />
                <path d="M0 -19 L-8 -15 L-11 -18 M0 -19 L8 -16 L10 -20" className="stick-limb" />
              </g>
              {season === 'winter' ? (
                <>
                  {/* Turned-tip snowboard & frost spray */}
                  <path d="M-13 -3 Q-11 -1 -7 -1 L7 -1 Q11 -1 13 -3" fill="none" stroke={boardColor} strokeWidth="2.6" strokeLinecap="round" />
                  <circle cx="-13" cy="0" r="1.3" fill="#ffffff" />
                  <circle cx="-16" cy="-2" r="1" fill="#bde4f7" />
                </>
              ) : season === 'summer' ? (
                <>
                  {/* Surfboard fin + wave spray */}
                  <path d="M-13 -2 Q0 1 13 -3" fill="none" stroke={boardColor} strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M-15 1 Q-10 -2 -6 1" fill="none" stroke="#83c5be" strokeWidth="1.1" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <line x1="-10" y1="-2" x2="10" y2="-2" stroke={boardColor} strokeWidth="2.2" strokeLinecap="round" />
                  <circle cx="-6" cy="-0.4" r="1.5" fill="#001524" />
                  <circle cx="6" cy="-0.4" r="1.5" fill="#001524" />
                </>
              )}
            </g>
          </g>

          {/* 3. Seasonal Orbs Juggler (Snowballs / Blossoms / Beach Balls / Harvest Orbs) */}
          <g transform={`translate(${spots[2].x}, ${spots[2].y})`}>
            <circle cx="0" cy="-25" r="3.8" fill="#006d77" stroke="#001524" strokeWidth="1.2" />
            <SeasonalHeadgear season={season} x={0} y={-25} r={3.8} />
            <path d="M0 -21 L0 -8 L-5 0 M0 -8 L5 0" className="stick-limb" />
            <path d="M0 -17 L-5 -14" className="stick-limb" />
            <g transform="translate(-5, -14)">
              <path d="M0 0 L-4 2" className="stick-limb anim-toss-l" />
            </g>
            <path d="M0 -17 L5 -14" className="stick-limb" />
            <g transform="translate(5, -14)">
              <path d="M0 0 L4 2" className="stick-limb anim-toss-r" />
            </g>
            <circle cx="-8" cy="-19" r="2.2" fill={juggles[0]} className="anim-parabola-a" />
            <circle cx="0" cy="-34" r="2.2" fill={juggles[1]} className="anim-parabola-b" />
            <circle cx="8" cy="-19" r="2.2" fill={juggles[2]} className="anim-parabola-c" />
          </g>

          {/* 4. One-arm scissor-leg handstand balancer with seasonal shades/hat */}
          <g transform={`translate(${spots[3].x}, ${spots[3].y})`}>
            <g className="anim-handstand">
              <path d="M-3.5 0 L0 -9 M3.5 0 L0 -9" className="stick-limb" />
              <path d="M0 -9 L0 -22" className="stick-limb" />
              <circle cx="0" cy="-5" r="3.8" fill="#006d77" stroke="#001524" strokeWidth="1.2" />
              {season === 'summer' && <SeasonalHeadgear season="summer" x={0} y={-5} r={3.8} />}
              <g transform="translate(0, -22)">
                <path d="M0 0 L-5 -9" className="stick-limb anim-scissor-a" />
                <path d="M0 0 L5 -8" className="stick-limb anim-scissor-b" />
              </g>
            </g>
          </g>

          {/* 5. Cross-Country Skier (Winter) or Sprinter (Spring / Summer / Autumn) */}
          <g transform={`translate(${spots[4].x}, ${spots[4].y})`}>
            <g className="anim-sprint-turn">
              <g className="anim-run-bounce">
                <g transform="rotate(10 0 -12)">
                  <circle cx="1" cy="-26" r="3.8" fill="#e29578" stroke="#001524" strokeWidth="1.2" />
                  <SeasonalHeadgear season={season} x={1} y={-26} r={3.8} neck />
                  <path d="M0 -22 L0 -8" className="stick-limb" />
                  <g transform="translate(0, -8)">
                    <g className="anim-stride-a">
                      <path d="M0 0 L3 5 L-1 8" className="stick-limb" />
                      {season === 'winter' && <line x1="-6" y1="8" x2="6" y2="8" stroke="#219ebc" strokeWidth="1.6" strokeLinecap="round" />}
                    </g>
                    <g className="anim-stride-b">
                      <path d="M0 0 L-3 5 L-6 7" className="stick-limb" />
                      {season === 'winter' && <line x1="-10" y1="7" x2="2" y2="7" stroke="#83c5be" strokeWidth="1.5" strokeLinecap="round" />}
                    </g>
                  </g>
                  <g transform="translate(0, -18)">
                    <g className="anim-arm-a">
                      <path d="M0 0 L4 4 L8 1" className="stick-limb" />
                      {season === 'winter' && <line x1="8" y1="1" x2="2" y2="17" className="stick-prop" />}
                    </g>
                    <g className="anim-arm-b">
                      <path d="M0 0 L-4 4 L-1 7" className="stick-limb" />
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>

          {/* 6. Ice Climber (Winter), Vine Climber (Spring), Coastal/Autumn Climber */}
          <g transform={`translate(${spots[5].x}, ${spots[5].y})`}>
            <circle cx="0" cy="0" r="1.6" fill={season === 'winter' ? '#219ebc' : season === 'spring' ? '#40916c' : '#78290f'} />
            <line
              x1="0"
              y1="0"
              x2="0"
              y2={BASELINE_Y - spots[5].y - 4}
              className="stick-line"
              style={season === 'spring' ? { stroke: '#52b788', strokeDasharray: 'none' } : undefined}
            />
            {season === 'spring' && (
              <>
                <ellipse cx="-2.5" cy="22" rx="2.4" ry="1.2" fill="#52b788" />
                <ellipse cx="2.5" cy="56" rx="2.4" ry="1.2" fill="#52b788" />
              </>
            )}
            <g className="anim-climb-pull">
              <circle cx="5" cy="44" r="3.8" fill="#78290f" stroke="#001524" strokeWidth="1.2" />
              <SeasonalHeadgear season={season} x={5} y={44} r={3.8} />
              <path d="M5 48 L5 64" className="stick-limb" />
              <g transform="translate(5, 64)">
                <path d="M0 0 L-5 4 L-2 9" className="stick-limb anim-knee-a" />
                <path d="M0 0 L4 5 L2 10" className="stick-limb anim-knee-b" />
              </g>
              <g transform="translate(5, 53)">
                <path d="M0 0 L-5 -7" className="stick-limb anim-reach-a" />
                {season === 'winter' && <path d="M-5 -7 L-8 -9 L-3 -9" stroke="#8ecae6" strokeWidth="1.2" fill="none" />}
                <path d="M0 0 L-5 5" className="stick-limb anim-reach-b" />
              </g>
            </g>
          </g>

          {/* 7. Laptop Coder with Cocoa (Winter), Garden Sprout (Spring), Iced Drink (Summer), Latte (Autumn) */}
          <g transform={`translate(${spots[6].x}, ${spots[6].y})`}>
            <g className="anim-music-groove">
              <circle cx="0" cy="-21" r="3.8" fill="#ff7d00" stroke="#001524" strokeWidth="1.2" />
              <SeasonalHeadgear season={season} x={0} y={-21} r={3.8} neck />
              <path d="M0 -17 L0 -2 L6 0 L8 2" className="stick-limb" />
              <path d="M0 -2 L-4 2" className="stick-limb" />
              <g transform="translate(0, -13)">
                <path d="M0 0 L6 5 L10 3" className="stick-limb anim-type" />
                <path d="M0 0 L5 6 L9 5" className="stick-limb anim-type-alt" />
              </g>
            </g>
            <path d="M9 -1 L15 -1 L17 -7" className="stick-prop" />
            {(season === 'winter' || season === 'autumn') && (
              <g transform="translate(-10, -5)">
                <rect x="0" y="0" width="4" height="4.5" rx="0.8" fill="#ffddd2" stroke="#78290f" strokeWidth="0.9" />
                <path d="M2 -1 Q3 -4 2 -6" className="stick-line anim-steam" />
              </g>
            )}
            {season === 'summer' && (
              <g transform="translate(-10, -6)">
                <rect x="0" y="0" width="3.8" height="5.5" rx="0.7" fill="#8ecae6" stroke="#006d77" strokeWidth="0.8" />
                <path d="M2 0 L3.5 -3.5 L5 -4" stroke="#ff7d00" strokeWidth="0.9" fill="none" />
              </g>
            )}
            <text x="-8" y="-30" className="stick-note anim-note-float">♪</text>
          </g>

          {/* 8. Ice / Pond / Reef Angler on S's towering right hood */}
          <g transform={`translate(${spots[7].x}, ${spots[7].y})`}>
            <path d="M0 -2 L7 0 L8 5 M0 -2 L4 5" className="stick-limb" />
            <g transform="translate(0, -2)">
              <g className="anim-fish-lean">
                <circle cx="0" cy="-20" r="3.8" fill="#ffc300" stroke="#001524" strokeWidth="1.2" />
                <SeasonalHeadgear season={season} x={0} y={-20} r={3.8} neck />
                <path d="M0 -16 L0 0" className="stick-limb" />
                <path d="M0 -12 L9 -11" className="stick-limb" />
                <path d="M9 -11 Q19 -22 28 -12" className="stick-prop" fill="none" />
              </g>
            </g>
            <line x1="28" y1="-14" x2="28" y2="54" className="stick-line anim-bite-bob" />
            <circle cx="28" cy="54" r="2.3" fill={season === 'winter' ? '#219ebc' : '#ff7d00'} className="anim-bite-bob" />
            <ellipse
              cx="28"
              cy="54"
              rx={season === 'winter' ? 6.5 : 5}
              ry="1.8"
              className="stick-ripple anim-ripple"
              style={season === 'winter' ? { stroke: '#bde4f7', fill: 'rgba(189, 228, 247, 0.25)' } : undefined}
            />
          </g>

          {/* 9. Snowball (Winter), Sakura Glider (Spring), Beach Frisbee (Summer), Maple Leaf Glider (Autumn) */}
          <g transform={`translate(${spots[8].x}, ${spots[8].y})`}>
            <g className="anim-throw-lean">
              <circle cx="0" cy="-25" r="3.7" fill="#78290f" stroke="#001524" strokeWidth="1.2" />
              <SeasonalHeadgear season={season} x={0} y={-25} r={3.7} />
              <path d="M0 -21 L0 -8 L-5 0 M0 -8 L5 0" className="stick-limb" />
              <path d="M0 -17 L-6 -12" className="stick-limb" />
              <g transform="translate(0, -17)">
                <path d="M0 0 L8 -4" className="stick-limb anim-throw" />
              </g>
            </g>
            {season === 'winter' ? (
              <circle
                cx="14"
                cy="-23"
                r="3.1"
                fill="#ffffff"
                stroke="#219ebc"
                strokeWidth="1"
                className="anim-plane"
              />
            ) : season === 'summer' ? (
              <ellipse
                cx="15"
                cy="-23"
                rx="5.5"
                ry="1.8"
                fill="#ffb703"
                stroke="#001524"
                strokeWidth="0.9"
                className="anim-plane"
              />
            ) : (
              <path
                d="M11 -24 L21 -26 L14 -20 Z"
                fill={season === 'spring' ? '#ffd6e2' : '#f4a261'}
                stroke="#001524"
                strokeWidth="0.9"
                className="anim-plane"
              />
            )}
          </g>

          {/* 10. Summiteer with Snowman (Winter), Daisy (Spring), Beach Umbrella (Summer), Pumpkin (Autumn) */}
          <g transform={`translate(${spots[9].x}, ${spots[9].y})`}>
            <path d="M-5 0 L0 -9 M5 0 L0 -9" className="stick-limb" />
            <g transform="translate(0, -9)">
              <g className="anim-sway-torso">
                <path d="M0 0 L0 -14" className="stick-limb" />
                <circle cx="0" cy="-18" r="3.9" fill="#e29578" stroke="#001524" strokeWidth="1.2" />
                <SeasonalHeadgear season={season} x={0} y={-18} r={3.9} neck />
                <path d="M0 -10 L-6 -14" className="stick-limb" />
                <g transform="translate(-6, -14)">
                  <path d="M0 0 L-3 -6" className="stick-limb anim-elbow-wave-left" />
                </g>
                <path d="M0 -10 L7 -14" className="stick-limb" />
                <g transform="translate(7, 9)">
                  <line x1="0" y1="0" x2="0" y2="-36" className="stick-prop" />
                  {season === 'summer' ? (
                    <path d="M-9 -34 Q0 -42 9 -34 Z" fill="#ffb703" stroke="#001524" strokeWidth="0.9" className="anim-flag-flutter" />
                  ) : (
                    <path d="M0 -36 L11 -32 L0 -28 Z" fill={flagColor} stroke="#001524" strokeWidth="0.8" className="anim-flag-flutter" />
                  )}
                </g>
              </g>
            </g>
            {/* Seasonal companion ornament beside summiteer */}
            {season === 'winter' && (
              <g transform="translate(-14, 0)">
                <circle cx="0" cy="-3.5" r="3.5" fill="#ffffff" stroke="#219ebc" strokeWidth="0.9" />
                <circle cx="0" cy="-9" r="2.5" fill="#ffffff" stroke="#219ebc" strokeWidth="0.9" />
                <path d="M0 -9 L3 -8.5" stroke="#ff7d00" strokeWidth="1.1" strokeLinecap="round" />
              </g>
            )}
            {season === 'autumn' && (
              <g transform="translate(-14, 0)">
                <ellipse cx="0" cy="-3" rx="4.2" ry="3" fill="#e76f51" stroke="#78290f" strokeWidth="0.8" />
                <path d="M0 -6 Q1 -8.5 2.2 -8.5" stroke="#40916c" strokeWidth="1" fill="none" />
              </g>
            )}
            {season === 'spring' && (
              <g transform="translate(-13, 0)">
                <line x1="0" y1="0" x2="0" y2="-9" stroke="#40916c" strokeWidth="1.2" />
                <circle cx="0" cy="-10" r="2.6" fill="#ffd6e2" stroke="#f472b6" strokeWidth="0.8" />
                <circle cx="0" cy="-10" r="1" fill="#ffb703" />
              </g>
            )}
          </g>
        </g>
      </svg>
    </div>
  )
}
