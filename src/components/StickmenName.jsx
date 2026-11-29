import { useEffect, useState } from 'react'
import { useTheme } from './ThemeProvider'
import { SeasonalHeadgear } from './SeasonalGear'

const DISPLAY_NAME = 'Rishith Suresh'
const BASELINE_Y = 230
const FONT_SIZE = 224
const CENTER_X = 680

// Default anchors verified from Maellen-e9j06.otf contours at 224px (BASELINE_Y = 230)
const DEFAULT_SPOTS = [
  { x: 192, y: 145 },  // 0: R left sweeping curl
  { x: 282, y: 66 },   // 1: R wide upper crown
  { x: 466, y: 162 },  // 2: s1 smooth dome
  { x: 524, y: 66 },   // 3: h1 narrow tall crown
  { x: 636, y: 63 },   // 4: t_h twin-loop broad crown
  { x: 681, y: 114 },  // 5: t_h projecting crossbar tip
  { x: 820, y: 111 },  // 6: S smooth left plateau
  { x: 930, y: 67 },   // 7: S towering right hood
  { x: 1026, y: 141 }, // 8: r sharp crest
  { x: 1216, y: 66 }   // 9: h2 tall loop crown
]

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

function renderWinterStickmen(spots) {
  return (
    <>
      {/* 1. Cocoa-sipping chilly friend waving in knit scarf & beanie */}
      <g transform={`translate(${spots[0].x}, ${spots[0].y})`}>
        <path d="M-5 0 L0 -9 M5 0 L0 -9" className="stick-limb" />
        <g transform="translate(0, -9)">
          <g className="anim-sway-torso">
            <path d="M0 0 L0 -14" className="stick-limb" />
            <circle cx="0" cy="-18" r="3.8" fill="#ff7d00" stroke="#001524" strokeWidth="1.2" />
            <SeasonalHeadgear season="winter" x={0} y={-18} r={3.8} neck />
            <g transform="translate(0, -10)">
              <path d="M0 0 L6 -4" className="stick-limb anim-sip-arm" />
              <rect x="4" y="-8" width="4" height="4.5" rx="0.8" fill="#ffddd2" stroke="#78290f" strokeWidth="0.9" className="anim-sip-arm" />
            </g>
            <path d="M0 -10 L-6 -14" className="stick-limb" />
            <g transform="translate(-6, -14)">
              <path d="M0 0 L-4 -6" className="stick-limb anim-elbow-wave-left" />
            </g>
          </g>
        </g>
      </g>

      {/* 2. Freestyle Snowboarder popping airs & grabs off R crown */}
      <g transform={`translate(${spots[1].x}, ${spots[1].y})`}>
        <g className="anim-skate-real">
          <g className="anim-skate-crouch">
            <circle cx="0" cy="-27" r="3.8" fill="#bde4f7" stroke="#001524" strokeWidth="1.2" />
            <SeasonalHeadgear season="winter" x={0} y={-27} r={3.8} neck />
            <path d="M0 -23 L-1 -11" className="stick-limb" />
            <path d="M-1 -11 L-5 -6 L-4 -2 M-1 -11 L5 -6 L4 -2" className="stick-limb" />
            <path d="M0 -19 L-9 -14 L-12 -19 M0 -19 L8 -15 L11 -20" className="stick-limb" />
          </g>
          <path d="M-13 -3 Q-10 -0.5 -6 -0.5 L6 -0.5 Q10 -0.5 13 -3" fill="none" stroke="#219ebc" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="-14" cy="0" r="1.4" fill="#ffffff" />
          <circle cx="-17" cy="-2.5" r="1.1" fill="#bde4f7" />
        </g>
      </g>

      {/* 3. Snow Shoveler scooping & tossing powder bursts overhead */}
      <g transform={`translate(${spots[2].x}, ${spots[2].y})`}>
        <path d="M-5 0 L-1 -9 L4 -9 L6 0" className="stick-limb" />
        <g transform="translate(1, -9)" className="anim-shovel-body">
          <path d="M0 0 L0 -13" className="stick-limb" />
          <circle cx="0" cy="-17" r="3.8" fill="#006d77" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="winter" x={0} y={-17} r={3.8} neck />
          <g className="anim-shovel-arm">
            <path d="M0 -9 L8 -4" className="stick-limb" />
            <line x1="6" y1="-8" x2="14" y2="2" className="stick-prop" />
            <path d="M13 1 L17 4 L12 6 Z" fill="#8ecae6" stroke="#006d77" strokeWidth="0.9" />
          </g>
        </g>
        <circle cx="15" cy="-12" r="2" fill="#ffffff" stroke="#8ecae6" strokeWidth="0.6" className="anim-snow-puff-a" />
        <circle cx="19" cy="-17" r="1.5" fill="#e0f4fc" className="anim-snow-puff-b" />
      </g>

      {/* 4. Ice Figure-Skater spinning cleanly on h1 crown */}
      <g transform={`translate(${spots[3].x}, ${spots[3].y})`}>
        <g className="anim-ice-spin">
          <circle cx="0" cy="-26" r="3.8" fill="#8ecae6" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="winter" x={0} y={-26} r={3.8} neck />
          <path d="M0 -22 L0 -9" className="stick-limb" />
          <path d="M0 -9 L0 0 M-3 0 L3 0" className="stick-limb" />
          <path d="M0 -9 L8 -13 L11 -11" className="stick-limb" />
          <path d="M0 -18 L-9 -21 M0 -18 L9 -21" className="stick-limb" />
        </g>
      </g>

      {/* 5. Cross-Country Skier gliding with twin poles across t_h twin crown */}
      <g transform={`translate(${spots[4].x}, ${spots[4].y})`}>
        <g className="anim-sprint-turn">
          <g className="anim-run-bounce">
            <g transform="rotate(11 0 -12)">
              <circle cx="1" cy="-26" r="3.8" fill="#e29578" stroke="#001524" strokeWidth="1.2" />
              <SeasonalHeadgear season="winter" x={1} y={-26} r={3.8} neck />
              <path d="M0 -22 L0 -8" className="stick-limb" />
              <g transform="translate(0, -8)">
                <g className="anim-stride-a">
                  <path d="M0 0 L3 5 L-1 8" className="stick-limb" />
                  <line x1="-7" y1="8" x2="7" y2="8" stroke="#219ebc" strokeWidth="1.7" strokeLinecap="round" />
                </g>
                <g className="anim-stride-b">
                  <path d="M0 0 L-3 5 L-6 7" className="stick-limb" />
                  <line x1="-11" y1="7" x2="3" y2="7" stroke="#83c5be" strokeWidth="1.5" strokeLinecap="round" />
                </g>
              </g>
              <g transform="translate(0, -18)">
                <g className="anim-arm-a">
                  <path d="M0 0 L4 4 L8 1" className="stick-limb" />
                  <line x1="8" y1="1" x2="2" y2="18" className="stick-prop" />
                </g>
                <g className="anim-arm-b">
                  <path d="M0 0 L-4 4 L-1 7" className="stick-limb" />
                  <line x1="-1" y1="7" x2="-6" y2="20" className="stick-prop" />
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>

      {/* 6. Ice-Axe Mountaineer ascending frozen rope on t crossbar */}
      <g transform={`translate(${spots[5].x}, ${spots[5].y})`}>
        <circle cx="0" cy="0" r="1.7" fill="#219ebc" />
        <line x1="0" y1="0" x2="0" y2={BASELINE_Y - spots[5].y - 4} className="stick-line" />
        <g className="anim-climb-pull">
          <circle cx="5" cy="44" r="3.8" fill="#78290f" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="winter" x={5} y={44} r={3.8} />
          <path d="M5 48 L5 64" className="stick-limb" />
          <g transform="translate(5, 64)">
            <path d="M0 0 L-5 4 L-2 9" className="stick-limb anim-knee-a" />
            <path d="M0 0 L4 5 L2 10" className="stick-limb anim-knee-b" />
          </g>
          <g transform="translate(5, 53)">
            <g className="anim-reach-a">
              <path d="M0 0 L-5 -7" className="stick-limb" />
              <path d="M-5 -7 L-8 -9 L-3 -10" stroke="#8ecae6" strokeWidth="1.3" fill="none" />
            </g>
            <path d="M0 0 L-5 5" className="stick-limb anim-reach-b" />
          </g>
        </g>
      </g>

      {/* 7. Campfire Hand-Warmer rubbing hands by crackling winter hearth */}
      <g transform={`translate(${spots[6].x}, ${spots[6].y})`}>
        <g className="anim-warm-hands">
          <circle cx="-4" cy="-20" r="3.8" fill="#ff7d00" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="winter" x={-4} y={-20} r={3.8} neck />
          <path d="M-4 -16 L-5 -2 L1 0 L4 2 M-5 -2 L-9 2" className="stick-limb" />
          <path d="M-4 -12 L4 -10 L8 -12" className="stick-limb anim-type" />
          <path d="M-4 -10 L3 -8 L7 -10" className="stick-limb anim-type-alt" />
        </g>
        {/* Crackling hearth flames */}
        <g transform="translate(13, 0)">
          <line x1="-4" y1="0" x2="4" y2="0" stroke="#78290f" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M-3 0 Q0 -11 3 0 Z" fill="#ff7d00" className="anim-fire-flicker" />
          <path d="M-1.5 0 Q0 -7 1.5 0 Z" fill="#ffb703" className="anim-fire-flicker" />
        </g>
      </g>

      {/* 8. Bundled Ice-Hole Fisherman over frozen ice ring */}
      <g transform={`translate(${spots[7].x}, ${spots[7].y})`}>
        <path d="M0 -2 L7 0 L8 5 M0 -2 L4 5" className="stick-limb" />
        <g transform="translate(0, -2)">
          <g className="anim-fish-lean">
            <circle cx="0" cy="-20" r="3.8" fill="#ffc300" stroke="#001524" strokeWidth="1.2" />
            <SeasonalHeadgear season="winter" x={0} y={-20} r={3.8} neck />
            <path d="M0 -16 L0 0" className="stick-limb" />
            <path d="M0 -12 L9 -11" className="stick-limb" />
            <path d="M9 -11 Q19 -22 28 -12" className="stick-prop" fill="none" />
          </g>
        </g>
        <line x1="28" y1="-14" x2="28" y2="54" className="stick-line anim-bite-bob" />
        <circle cx="28" cy="54" r="2.4" fill="#219ebc" className="anim-bite-bob" />
        <ellipse
          cx="28"
          cy="54"
          rx="6.8"
          ry="2"
          className="stick-ripple anim-ripple"
          style={{ stroke: '#bde4f7', fill: 'rgba(189, 228, 247, 0.25)' }}
        />
      </g>

      {/* 9. Snowball Pitcher winding up & chucking snowballs across r -> h */}
      <g transform={`translate(${spots[8].x}, ${spots[8].y})`}>
        <g className="anim-throw-lean">
          <circle cx="0" cy="-25" r="3.7" fill="#78290f" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="winter" x={0} y={-25} r={3.7} />
          <path d="M0 -21 L0 -8 L-5 0 M0 -8 L5 0" className="stick-limb" />
          <path d="M0 -17 L-6 -12" className="stick-limb" />
          <g transform="translate(0, -17)">
            <path d="M0 0 L8 -4" className="stick-limb anim-throw" />
          </g>
        </g>
        <circle cx="14" cy="-23" r="3.3" fill="#ffffff" stroke="#219ebc" strokeWidth="1" className="anim-plane" />
      </g>

      {/* 10. Snowman Builder placing snow-head & waving winter flag */}
      <g transform={`translate(${spots[9].x}, ${spots[9].y})`}>
        <path d="M-5 0 L0 -9 M5 0 L0 -9" className="stick-limb" />
        <g transform="translate(0, -9)">
          <g className="anim-sway-torso">
            <path d="M0 0 L0 -14" className="stick-limb" />
            <circle cx="0" cy="-18" r="3.9" fill="#e29578" stroke="#001524" strokeWidth="1.2" />
            <SeasonalHeadgear season="winter" x={0} y={-18} r={3.9} neck />
            <path d="M0 -10 L-8 -4" className="stick-limb anim-pat-snow" />
            <path d="M0 -10 L7 -14" className="stick-limb" />
            <g transform="translate(7, 9)">
              <line x1="0" y1="0" x2="0" y2="-36" className="stick-prop" />
              <path d="M0 -36 L11 -32 L0 -28 Z" fill="#219ebc" stroke="#001524" strokeWidth="0.8" className="anim-flag-flutter" />
            </g>
          </g>
        </g>
        {/* Frosty snowman built right beside */}
        <g transform="translate(-14, 0)">
          <circle cx="0" cy="-3.5" r="3.6" fill="#ffffff" stroke="#219ebc" strokeWidth="0.9" />
          <circle cx="0" cy="-9.2" r="2.6" fill="#ffffff" stroke="#219ebc" strokeWidth="0.9" className="anim-bob-soft" />
          <path d="M0 -9.2 L3.4 -8.6" stroke="#ff7d00" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      </g>
    </>
  )
}

function renderSpringStickmen(spots) {
  return (
    <>
      {/* 1. Gardener tipping a blue watering can over a sprouting flower */}
      <g transform={`translate(${spots[0].x}, ${spots[0].y})`}>
        <path d="M-5 0 L0 -9 M5 0 L0 -9" className="stick-limb" />
        <g transform="translate(0, -9)">
          <g className="anim-water-tilt">
            <path d="M0 0 L0 -14" className="stick-limb" />
            <circle cx="0" cy="-18" r="3.8" fill="#ff7d00" stroke="#001524" strokeWidth="1.2" />
            <SeasonalHeadgear season="spring" x={0} y={-18} r={3.8} />
            <path d="M0 -10 L-8 -9" className="stick-limb" />
            {/* Tiny watering can */}
            <rect x="-14" y="-11" width="5.5" height="4.5" rx="1" fill="#48cae4" stroke="#006d77" strokeWidth="0.9" />
            <path d="M-14 -9 L-18 -11" stroke="#006d77" strokeWidth="1.1" />
          </g>
        </g>
        {/* Blue water drops & blooming flower */}
        <line x1="-19" y1="-15" x2="-20" y2="-11" stroke="#48cae4" strokeWidth="1.2" className="anim-drop-fall" />
        <line x1="-22" y1="-12" x2="-23" y2="-8" stroke="#48cae4" strokeWidth="1.2" className="anim-drop-fall" />
        <g transform="translate(-21, 0)" className="anim-bloom-grow">
          <line x1="0" y1="0" x2="0" y2="-9" stroke="#40916c" strokeWidth="1.3" />
          <circle cx="0" cy="-10" r="2.7" fill="#f9a8c9" stroke="#f472a4" strokeWidth="0.8" />
          <circle cx="0" cy="-10" r="1" fill="#ffb703" />
        </g>
      </g>

      {/* 2. Joyful Rain-Puddle Jumper splashing spring raindrops on R */}
      <g transform={`translate(${spots[1].x}, ${spots[1].y})`}>
        <g className="anim-puddle-jump">
          <circle cx="0" cy="-26" r="3.8" fill="#ffd6e2" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="spring" x={0} y={-26} r={3.8} />
          <path d="M0 -22 L0 -9 L-5 -1 M0 -9 L5 -1" className="stick-limb" />
          <path d="M0 -18 L-8 -24 M0 -18 L8 -24" className="stick-limb" />
        </g>
        <ellipse cx="0" cy="0" rx="8" ry="2" className="stick-ripple anim-ripple" style={{ stroke: '#48cae4' }} />
        <circle cx="-7" cy="-5" r="1.2" fill="#48cae4" className="anim-snow-puff-a" />
        <circle cx="7" cy="-6" r="1.2" fill="#90e0ef" className="anim-snow-puff-b" />
      </g>

      {/* 3. Butterfly-Net Sweeper chasing a fluttering spring butterfly */}
      <g transform={`translate(${spots[2].x}, ${spots[2].y})`}>
        <circle cx="0" cy="-25" r="3.8" fill="#52b788" stroke="#001524" strokeWidth="1.2" />
        <SeasonalHeadgear season="spring" x={0} y={-25} r={3.8} />
        <path d="M0 -21 L0 -8 L-5 0 M0 -8 L5 0" className="stick-limb" />
        <path d="M0 -17 L-5 -12" className="stick-limb" />
        <g transform="translate(0, -17)">
          <g className="anim-net-sweep">
            <path d="M0 0 L10 -8" className="stick-limb" />
            <ellipse cx="13" cy="-11" rx="3.8" ry="2.2" transform="rotate(-35 13 -11)" fill="rgba(255,214,226,0.35)" stroke="#78290f" strokeWidth="1.1" />
          </g>
        </g>
        {/* Fluttering pink/gold butterfly */}
        <g transform="translate(18, -32)" className="anim-butterfly-flap">
          <ellipse cx="-2" cy="0" rx="2.5" ry="1.7" fill="#f9a8c9" />
          <ellipse cx="2" cy="0" rx="2.5" ry="1.7" fill="#ffb703" />
        </g>
      </g>

      {/* 4. Garden Yoga Sun-Salutation Balancer on h1 */}
      <g transform={`translate(${spots[3].x}, ${spots[3].y})`}>
        <g className="anim-sun-salute">
          <circle cx="0" cy="-26" r="3.8" fill="#006d77" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="spring" x={0} y={-26} r={3.8} />
          <path d="M0 -22 L0 -8 L0 0" className="stick-limb" />
          <path d="M0 -9 L6 -13 L2 -6" className="stick-limb" />
          <path d="M0 -18 Q-8 -25 -2 -33 M0 -18 Q8 -25 2 -33" className="stick-limb" />
        </g>
        <circle cx="-10" cy="-28" r="1.5" fill="#f9a8c9" className="anim-twinkle" />
        <circle cx="10" cy="-30" r="1.5" fill="#95d5b2" className="anim-twinkle-delay" />
      </g>

      {/* 5. Kite Runner sprinting with soaring spring diamond kite */}
      <g transform={`translate(${spots[4].x}, ${spots[4].y})`}>
        <g className="anim-sprint-turn">
          <g className="anim-run-bounce">
            <g transform="rotate(8 0 -12)">
              <circle cx="1" cy="-26" r="3.8" fill="#e29578" stroke="#001524" strokeWidth="1.2" />
              <SeasonalHeadgear season="spring" x={1} y={-26} r={3.8} />
              <path d="M0 -22 L0 -8" className="stick-limb" />
              <g transform="translate(0, -8)">
                <path d="M0 0 L3 5 L-1 8" className="stick-limb anim-stride-a" />
                <path d="M0 0 L-3 5 L-6 7" className="stick-limb anim-stride-b" />
              </g>
              <g transform="translate(0, -18)">
                <path d="M0 0 L4 4 L8 1" className="stick-limb anim-arm-a" />
                <path d="M0 0 L-6 -7" className="stick-limb" />
                {/* Kite string + fluttering diamond kite */}
                <line x1="-6" y1="-7" x2="-22" y2="-28" className="stick-line" />
                <g transform="translate(-22, -28)" className="anim-kite-bob">
                  <path d="M0 -6 L4 0 L0 6 L-4 0 Z" fill="#f472a4" stroke="#001524" strokeWidth="0.9" />
                  <path d="M0 6 Q2 10 -2 13" fill="none" stroke="#ffb703" strokeWidth="1" />
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>

      {/* 6. Leafy Botanical Vine Climber */}
      <g transform={`translate(${spots[5].x}, ${spots[5].y})`}>
        <circle cx="0" cy="0" r="1.7" fill="#40916c" />
        <line x1="0" y1="0" x2="0" y2={BASELINE_Y - spots[5].y - 4} stroke="#52b788" strokeWidth="1.4" />
        <ellipse cx="-3" cy="24" rx="2.7" ry="1.3" fill="#52b788" />
        <ellipse cx="3" cy="54" rx="2.7" ry="1.3" fill="#40916c" />
        <g className="anim-climb-pull">
          <circle cx="5" cy="44" r="3.8" fill="#52b788" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="spring" x={5} y={44} r={3.8} />
          <path d="M5 48 L5 64" className="stick-limb" />
          <g transform="translate(5, 64)">
            <path d="M0 0 L-5 4 L-2 9" className="stick-limb anim-knee-a" />
            <path d="M0 0 L4 5 L2 10" className="stick-limb anim-knee-b" />
          </g>
          <g transform="translate(5, 53)">
            <path d="M0 0 L-5 -7" className="stick-limb anim-reach-a" />
            <path d="M0 0 L-5 5" className="stick-limb anim-reach-b" />
          </g>
        </g>
      </g>

      {/* 7. Garden-Bench Music Coder with blooming tulip */}
      <g transform={`translate(${spots[6].x}, ${spots[6].y})`}>
        <g className="anim-music-groove">
          <circle cx="0" cy="-21" r="3.8" fill="#ff7d00" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="spring" x={0} y={-21} r={3.8} />
          <path d="M0 -17 L0 -2 L6 0 L8 2" className="stick-limb" />
          <path d="M0 -2 L-4 2" className="stick-limb" />
          <g transform="translate(0, -13)">
            <path d="M0 0 L6 5 L10 3" className="stick-limb anim-type" />
            <path d="M0 0 L5 6 L9 5" className="stick-limb anim-type-alt" />
          </g>
        </g>
        <path d="M9 -1 L15 -1 L17 -7" className="stick-prop" />
        <g transform="translate(-11, 0)">
          <line x1="0" y1="0" x2="0" y2="-7" stroke="#40916c" strokeWidth="1.2" />
          <circle cx="0" cy="-8" r="2.2" fill="#f9a8c9" />
        </g>
        <text x="-8" y="-30" className="stick-note anim-note-float">♪</text>
      </g>

      {/* 8. Pond Skimmer watching blooming lily ripples */}
      <g transform={`translate(${spots[7].x}, ${spots[7].y})`}>
        <path d="M0 -2 L7 0 L8 5 M0 -2 L4 5" className="stick-limb" />
        <g transform="translate(0, -2)">
          <g className="anim-fish-lean">
            <circle cx="0" cy="-20" r="3.8" fill="#95d5b2" stroke="#001524" strokeWidth="1.2" />
            <SeasonalHeadgear season="spring" x={0} y={-20} r={3.8} />
            <path d="M0 -16 L0 0" className="stick-limb" />
            <path d="M0 -12 L9 -11" className="stick-limb" />
            <path d="M9 -11 Q19 -22 28 -12" className="stick-prop" fill="none" />
          </g>
        </g>
        <line x1="28" y1="-14" x2="28" y2="54" className="stick-line anim-bite-bob" />
        <circle cx="28" cy="54" r="2.4" fill="#f472a4" className="anim-bite-bob" />
        <ellipse cx="28" cy="54" rx="5.5" ry="1.8" className="stick-ripple anim-ripple" style={{ stroke: '#95d5b2' }} />
      </g>

      {/* 9. Sakura Origami Glider Thrower */}
      <g transform={`translate(${spots[8].x}, ${spots[8].y})`}>
        <g className="anim-throw-lean">
          <circle cx="0" cy="-25" r="3.7" fill="#52b788" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="spring" x={0} y={-25} r={3.7} />
          <path d="M0 -21 L0 -8 L-5 0 M0 -8 L5 0" className="stick-limb" />
          <path d="M0 -17 L-6 -12" className="stick-limb" />
          <g transform="translate(0, -17)">
            <path d="M0 0 L8 -4" className="stick-limb anim-throw" />
          </g>
        </g>
        <path d="M11 -24 L22 -27 L14 -19 Z" fill="#ffd6e2" stroke="#001524" strokeWidth="0.9" className="anim-plane" />
      </g>

      {/* 10. Spring Pinwheel Spinner holding spinning breeze pinwheel */}
      <g transform={`translate(${spots[9].x}, ${spots[9].y})`}>
        <path d="M-5 0 L0 -9 M5 0 L0 -9" className="stick-limb" />
        <g transform="translate(0, -9)">
          <g className="anim-sway-torso">
            <path d="M0 0 L0 -14" className="stick-limb" />
            <circle cx="0" cy="-18" r="3.9" fill="#e29578" stroke="#001524" strokeWidth="1.2" />
            <SeasonalHeadgear season="spring" x={0} y={-18} r={3.9} />
            <path d="M0 -10 L-6 -14" className="stick-limb" />
            <g transform="translate(-6, -14)">
              <path d="M0 0 L-3 -6" className="stick-limb anim-elbow-wave-left" />
            </g>
            <path d="M0 -10 L7 -14" className="stick-limb" />
            <g transform="translate(7, 9)">
              <line x1="0" y1="0" x2="0" y2="-33" className="stick-prop" />
              <g transform="translate(0, -33)">
                <g className="anim-spin-fast">
                  <path d="M0 0 L-5 -3 L0 -6 Z" fill="#f9a8c9" />
                  <path d="M0 0 L3 -5 L6 0 Z" fill="#95d5b2" />
                  <path d="M0 0 L5 3 L0 6 Z" fill="#ffd6e2" />
                  <path d="M0 0 L-3 5 L-6 0 Z" fill="#ffb703" />
                </g>
              </g>
            </g>
          </g>
        </g>
        <g transform="translate(-13, 0)">
          <line x1="0" y1="0" x2="0" y2="-8" stroke="#40916c" strokeWidth="1.2" />
          <circle cx="0" cy="-9" r="2.5" fill="#ffd6e2" stroke="#f472a4" strokeWidth="0.8" />
        </g>
      </g>
    </>
  )
}

function renderSummerStickmen(spots) {
  return (
    <>
      {/* 1. Beach Ukulele Strummer jamming in cool shades */}
      <g transform={`translate(${spots[0].x}, ${spots[0].y})`}>
        <path d="M-5 0 L0 -9 M5 0 L0 -9" className="stick-limb" />
        <g transform="translate(0, -9)">
          <g className="anim-music-groove">
            <path d="M0 0 L0 -14" className="stick-limb" />
            <circle cx="0" cy="-18" r="3.8" fill="#ffb703" stroke="#001524" strokeWidth="1.2" />
            <SeasonalHeadgear season="summer" x={0} y={-18} r={3.8} />
            <path d="M0 -10 L-7 -7 L-3 -4" className="stick-limb" />
            <path d="M0 -10 L6 -5" className="stick-limb anim-strum" />
            <ellipse cx="1" cy="-6" rx="5.5" ry="3" transform="rotate(-18 1 -6)" fill="#e29578" stroke="#78290f" strokeWidth="1" />
          </g>
        </g>
        <text x="-11" y="-32" className="stick-note anim-note-float">♫</text>
      </g>

      {/* 2. Barrel Ocean Wave Surfer carving high crests */}
      <g transform={`translate(${spots[1].x}, ${spots[1].y})`}>
        <g className="anim-skate-real">
          <g className="anim-skate-crouch">
            <circle cx="0" cy="-27" r="3.8" fill="#ffddd2" stroke="#001524" strokeWidth="1.2" />
            <SeasonalHeadgear season="summer" x={0} y={-27} r={3.8} />
            <path d="M0 -23 L-1 -11" className="stick-limb" />
            <path d="M-1 -11 L-5 -6 L-4 -2 M-1 -11 L5 -6 L4 -2" className="stick-limb" />
            <path d="M0 -19 L-9 -22 M0 -19 L10 -15" className="stick-limb" />
          </g>
          <path d="M-13 -2 Q0 1.5 13 -3" fill="none" stroke="#ffb703" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M-15 1 Q-10 -2 -6 1" fill="none" stroke="#83c5be" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      </g>

      {/* 3. Beach Volleyball Setter bumping a colorful ball */}
      <g transform={`translate(${spots[2].x}, ${spots[2].y})`}>
        <g className="anim-volley-jump">
          <circle cx="0" cy="-24" r="3.8" fill="#006d77" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="summer" x={0} y={-24} r={3.8} />
          <path d="M0 -20 L0 -8 L-5 0 M0 -8 L5 0" className="stick-limb" />
          <path d="M0 -17 L-5 -25 M0 -17 L5 -25" className="stick-limb" />
        </g>
        <circle cx="0" cy="-34" r="3.6" fill="#ffb703" stroke="#001524" strokeWidth="0.9" className="anim-volley-ball" />
        <path d="M-3 -34 Q0 -37 3 -34" stroke="#ffffff" strokeWidth="0.8" fill="none" className="anim-volley-ball" />
      </g>

      {/* 4. Springboard Diver bouncing cleanly with splash droplets */}
      <g transform={`translate(${spots[3].x}, ${spots[3].y})`}>
        <g className="anim-handstand">
          <path d="M-3.5 0 L0 -9 M3.5 0 L0 -9" className="stick-limb" />
          <path d="M0 -9 L0 -22" className="stick-limb" />
          <circle cx="0" cy="-5" r="3.8" fill="#0096c7" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="summer" x={0} y={-5} r={3.8} />
          <g transform="translate(0, -22)">
            <path d="M0 0 L-5 -9" className="stick-limb anim-scissor-a" />
            <path d="M0 0 L5 -8" className="stick-limb anim-scissor-b" />
          </g>
        </g>
      </g>

      {/* 5. Sunny Beach Sprinter dashing with sunglasses */}
      <g transform={`translate(${spots[4].x}, ${spots[4].y})`}>
        <g className="anim-sprint-turn">
          <g className="anim-run-bounce">
            <g transform="rotate(11 0 -12)">
              <circle cx="1" cy="-26" r="3.8" fill="#ffb703" stroke="#001524" strokeWidth="1.2" />
              <SeasonalHeadgear season="summer" x={1} y={-26} r={3.8} />
              <path d="M0 -22 L0 -8" className="stick-limb" />
              <g transform="translate(0, -8)">
                <path d="M0 0 L3 5 L-1 8" className="stick-limb anim-stride-a" />
                <path d="M0 0 L-3 5 L-6 7" className="stick-limb anim-stride-b" />
              </g>
              <g transform="translate(0, -18)">
                <path d="M0 0 L4 4 L8 1" className="stick-limb anim-arm-a" />
                <path d="M0 0 L-4 4 L-1 7" className="stick-limb anim-arm-b" />
              </g>
            </g>
          </g>
        </g>
      </g>

      {/* 6. Tarzan Vine/Rope Pendulum Swinger off t crossbar */}
      <g transform={`translate(${spots[5].x}, ${spots[5].y})`}>
        <circle cx="0" cy="0" r="1.7" fill="#fb8500" />
        <g className="anim-tarzan-swing">
          <line x1="0" y1="0" x2="0" y2="54" className="stick-line" />
          <circle cx="3" cy="54" r="3.8" fill="#0096c7" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="summer" x={3} y={54} r={3.8} />
          <path d="M3 58 L3 72" className="stick-limb" />
          <path d="M3 72 L-2 78 M3 72 L9 76" className="stick-limb" />
          <path d="M3 62 L-1 51 M3 62 L-2 54" className="stick-limb" />
        </g>
      </g>

      {/* 7. Iced-Smoothie Summer Sunbather typing by the sea */}
      <g transform={`translate(${spots[6].x}, ${spots[6].y})`}>
        <g className="anim-music-groove">
          <circle cx="0" cy="-21" r="3.8" fill="#ff7d00" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="summer" x={0} y={-21} r={3.8} />
          <path d="M0 -17 L0 -2 L6 0 L8 2" className="stick-limb" />
          <path d="M0 -2 L-4 2" className="stick-limb" />
          <g transform="translate(0, -13)">
            <path d="M0 0 L6 5 L10 3" className="stick-limb anim-type" />
            <path d="M0 0 L5 6 L9 5" className="stick-limb anim-type-alt" />
          </g>
        </g>
        <path d="M9 -1 L15 -1 L17 -7" className="stick-prop" />
        <g transform="translate(-10, -6)">
          <rect x="0" y="0" width="4.2" height="6" rx="0.8" fill="#90e0ef" stroke="#0096c7" strokeWidth="0.9" />
          <path d="M2 0 L3.6 -3.8 L5.4 -4.2" stroke="#ff7d00" strokeWidth="1" fill="none" />
        </g>
        <text x="-8" y="-30" className="stick-note anim-note-float">♪</text>
      </g>

      {/* 8. Deep-Sea Reef Angler reeling a golden summer fish */}
      <g transform={`translate(${spots[7].x}, ${spots[7].y})`}>
        <path d="M0 -2 L7 0 L8 5 M0 -2 L4 5" className="stick-limb" />
        <g transform="translate(0, -2)">
          <g className="anim-fish-lean">
            <circle cx="0" cy="-20" r="3.8" fill="#ffc300" stroke="#001524" strokeWidth="1.2" />
            <SeasonalHeadgear season="summer" x={0} y={-20} r={3.8} />
            <path d="M0 -16 L0 0" className="stick-limb" />
            <path d="M0 -12 L9 -11" className="stick-limb" />
            <path d="M9 -11 Q19 -22 28 -12" className="stick-prop" fill="none" />
          </g>
        </g>
        <line x1="28" y1="-14" x2="28" y2="54" className="stick-line anim-bite-bob" />
        <ellipse cx="28" cy="54" rx="3.4" ry="1.8" fill="#ffb703" className="anim-bite-bob" />
        <ellipse cx="28" cy="54" rx="5.5" ry="1.8" className="stick-ripple anim-ripple" />
      </g>

      {/* 9. Beach Frisbee Thrower sidearm-flinging a neon disc */}
      <g transform={`translate(${spots[8].x}, ${spots[8].y})`}>
        <g className="anim-throw-lean">
          <circle cx="0" cy="-25" r="3.7" fill="#0096c7" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="summer" x={0} y={-25} r={3.7} />
          <path d="M0 -21 L0 -8 L-5 0 M0 -8 L5 0" className="stick-limb" />
          <path d="M0 -17 L-6 -12" className="stick-limb" />
          <g transform="translate(0, -17)">
            <path d="M0 0 L8 -4" className="stick-limb anim-throw" />
          </g>
        </g>
        <ellipse cx="15" cy="-23" rx="5.8" ry="1.8" fill="#ffb703" stroke="#001524" strokeWidth="0.9" className="anim-plane" />
      </g>

      {/* 10. Cabana Summiteer cheering beside striped beach umbrella */}
      <g transform={`translate(${spots[9].x}, ${spots[9].y})`}>
        <path d="M-5 0 L0 -9 M5 0 L0 -9" className="stick-limb" />
        <g transform="translate(0, -9)">
          <g className="anim-jump-soft">
            <path d="M0 0 L0 -14" className="stick-limb" />
            <circle cx="0" cy="-18" r="3.9" fill="#ffb703" stroke="#001524" strokeWidth="1.2" />
            <SeasonalHeadgear season="summer" x={0} y={-18} r={3.9} />
            <path d="M0 -10 L-7 -17 M0 -10 L7 -17" className="stick-limb" />
          </g>
        </g>
        <g transform="translate(10, 0)">
          <line x1="0" y1="0" x2="0" y2="-28" className="stick-prop" />
          <path d="M-11 -26 Q0 -36 11 -26 Z" fill="#ffb703" stroke="#001524" strokeWidth="0.9" className="anim-flag-flutter" />
          <path d="M-5 -26 Q0 -36 5 -26 Z" fill="#ff7d00" className="anim-flag-flutter" />
        </g>
      </g>
    </>
  )
}

function renderAutumnStickmen(spots) {
  return (
    <>
      {/* 1. Leaf-Pile Jumper kicking swirling autumn leaves */}
      <g transform={`translate(${spots[0].x}, ${spots[0].y})`}>
        <g className="anim-puddle-jump">
          <path d="M-5 0 L0 -9 M5 0 L0 -9" className="stick-limb" />
          <path d="M0 -9 L0 -23" className="stick-limb" />
          <circle cx="0" cy="-27" r="3.8" fill="#e76f51" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="autumn" x={0} y={-27} r={3.8} neck />
          <path d="M0 -19 L-7 -25 M0 -19 L7 -25" className="stick-limb" />
        </g>
        {/* Crunch leaf pile */}
        <ellipse cx="-6" cy="-1" rx="3" ry="1.5" fill="#e76f51" />
        <ellipse cx="0" cy="-2" rx="3.4" ry="1.6" fill="#f4a261" />
        <ellipse cx="6" cy="-1" rx="3" ry="1.5" fill="#9b2226" />
        <ellipse cx="-8" cy="-8" rx="2.1" ry="1.1" fill="#f4a261" className="anim-snow-puff-a" />
        <ellipse cx="8" cy="-9" rx="2.1" ry="1.1" fill="#e76f51" className="anim-snow-puff-b" />
      </g>

      {/* 2. Leaf-Trail Longboarder carving past amber breeze */}
      <g transform={`translate(${spots[1].x}, ${spots[1].y})`}>
        <g className="anim-skate-real">
          <g className="anim-skate-crouch">
            <circle cx="0" cy="-27" r="3.8" fill="#ffddd2" stroke="#001524" strokeWidth="1.2" />
            <SeasonalHeadgear season="autumn" x={0} y={-27} r={3.8} neck />
            <path d="M0 -23 L-1 -11" className="stick-limb" />
            <path d="M-1 -11 L-5 -6 L-4 -2 M-1 -11 L5 -6 L4 -2" className="stick-limb" />
            <path d="M0 -19 L-8 -15 L-11 -18 M0 -19 L8 -16 L10 -20" className="stick-limb" />
          </g>
          <line x1="-10" y1="-2" x2="10" y2="-2" stroke="#e76f51" strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="-6" cy="-0.4" r="1.5" fill="#001524" />
          <circle cx="6" cy="-0.4" r="1.5" fill="#001524" />
        </g>
      </g>

      {/* 3. Harvest Pumpkin & Apple Orbs Juggler */}
      <g transform={`translate(${spots[2].x}, ${spots[2].y})`}>
        <circle cx="0" cy="-25" r="3.8" fill="#006d77" stroke="#001524" strokeWidth="1.2" />
        <SeasonalHeadgear season="autumn" x={0} y={-25} r={3.8} />
        <path d="M0 -21 L0 -8 L-5 0 M0 -8 L5 0" className="stick-limb" />
        <path d="M0 -17 L-5 -14" className="stick-limb" />
        <g transform="translate(-5, -14)">
          <path d="M0 0 L-4 2" className="stick-limb anim-toss-l" />
        </g>
        <path d="M0 -17 L5 -14" className="stick-limb" />
        <g transform="translate(5, -14)">
          <path d="M0 0 L4 2" className="stick-limb anim-toss-r" />
        </g>
        <circle cx="-8" cy="-19" r="2.3" fill="#e76f51" className="anim-parabola-a" />
        <circle cx="0" cy="-34" r="2.3" fill="#e9c46a" className="anim-parabola-b" />
        <circle cx="8" cy="-19" r="2.3" fill="#9b2226" className="anim-parabola-c" />
      </g>

      {/* 4. Crisp Breeze Scarf Handstander */}
      <g transform={`translate(${spots[3].x}, ${spots[3].y})`}>
        <g className="anim-handstand">
          <path d="M-3.5 0 L0 -9 M3.5 0 L0 -9" className="stick-limb" />
          <path d="M0 -9 L0 -22" className="stick-limb" />
          <circle cx="0" cy="-5" r="3.8" fill="#006d77" stroke="#001524" strokeWidth="1.2" />
          <g transform="translate(0, -22)">
            <path d="M0 0 L-5 -9" className="stick-limb anim-scissor-a" />
            <path d="M0 0 L5 -8" className="stick-limb anim-scissor-b" />
          </g>
        </g>
      </g>

      {/* 5. Leaf Raker sweeping crunchy leaves across t_h twin crown */}
      <g transform={`translate(${spots[4].x}, ${spots[4].y})`}>
        <circle cx="0" cy="-25" r="3.8" fill="#e29578" stroke="#001524" strokeWidth="1.2" />
        <SeasonalHeadgear season="autumn" x={0} y={-25} r={3.8} neck />
        <path d="M0 -21 L0 -8 L-5 0 M0 -8 L5 0" className="stick-limb" />
        <g className="anim-rake-sweep">
          <path d="M0 -16 L8 -10" className="stick-limb" />
          <line x1="2" y1="-15" x2="14" y2="0" className="stick-prop" />
          <path d="M11 0 L17 0 M13 0 L13 -2 M15 0 L15 -2" stroke="#78290f" strokeWidth="1.2" />
        </g>
        <ellipse cx="14" cy="-1" rx="3.2" ry="1.6" fill="#e76f51" />
        <ellipse cx="18" cy="-1.5" rx="2.8" ry="1.4" fill="#f4a261" />
      </g>

      {/* 6. Orchard Apple Picker climbing the t rope */}
      <g transform={`translate(${spots[5].x}, ${spots[5].y})`}>
        <circle cx="0" cy="0" r="1.7" fill="#78290f" />
        <circle cx="4" cy="4" r="2.5" fill="#9b2226" />
        <line x1="0" y1="0" x2="0" y2={BASELINE_Y - spots[5].y - 4} className="stick-line" />
        <g className="anim-climb-pull">
          <circle cx="5" cy="44" r="3.8" fill="#78290f" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="autumn" x={5} y={44} r={3.8} />
          <path d="M5 48 L5 64" className="stick-limb" />
          <g transform="translate(5, 64)">
            <path d="M0 0 L-5 4 L-2 9" className="stick-limb anim-knee-a" />
            <path d="M0 0 L4 5 L2 10" className="stick-limb anim-knee-b" />
          </g>
          <g transform="translate(5, 53)">
            <path d="M0 0 L-5 -7" className="stick-limb anim-reach-a" />
            <path d="M0 0 L-5 5" className="stick-limb anim-reach-b" />
          </g>
        </g>
      </g>

      {/* 7. Spiced-Latte Coder grooving on S */}
      <g transform={`translate(${spots[6].x}, ${spots[6].y})`}>
        <g className="anim-music-groove">
          <circle cx="0" cy="-21" r="3.8" fill="#ff7d00" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="autumn" x={0} y={-21} r={3.8} neck />
          <path d="M0 -17 L0 -2 L6 0 L8 2" className="stick-limb" />
          <path d="M0 -2 L-4 2" className="stick-limb" />
          <g transform="translate(0, -13)">
            <path d="M0 0 L6 5 L10 3" className="stick-limb anim-type" />
            <path d="M0 0 L5 6 L9 5" className="stick-limb anim-type-alt" />
          </g>
        </g>
        <path d="M9 -1 L15 -1 L17 -7" className="stick-prop" />
        <g transform="translate(-10, -5)">
          <rect x="0" y="0" width="4" height="4.5" rx="0.8" fill="#ffddd2" stroke="#78290f" strokeWidth="0.9" />
          <path d="M2 -1 Q3 -4 2 -6" className="stick-line anim-steam" />
        </g>
        <text x="-8" y="-30" className="stick-note anim-note-float">♪</text>
      </g>

      {/* 8. Dusk Lantern Holder casting warm light down S */}
      <g transform={`translate(${spots[7].x}, ${spots[7].y})`}>
        <path d="M0 -2 L7 0 L8 5 M0 -2 L4 5" className="stick-limb" />
        <g transform="translate(0, -2)">
          <circle cx="0" cy="-20" r="3.8" fill="#e9c46a" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="autumn" x={0} y={-20} r={3.8} neck />
          <path d="M0 -16 L0 0" className="stick-limb" />
          <path d="M0 -12 L11 -14" className="stick-limb" />
          <g transform="translate(11, -14)" className="anim-lantern-swing">
            <line x1="0" y1="0" x2="0" y2="7" className="stick-line" />
            <rect x="-2.8" y="7" width="5.6" height="6.5" rx="1.2" fill="#ffb703" stroke="#78290f" strokeWidth="1" />
          </g>
        </g>
      </g>

      {/* 9. Autumn Maple Glider Thrower */}
      <g transform={`translate(${spots[8].x}, ${spots[8].y})`}>
        <g className="anim-throw-lean">
          <circle cx="0" cy="-25" r="3.7" fill="#78290f" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="autumn" x={0} y={-25} r={3.7} />
          <path d="M0 -21 L0 -8 L-5 0 M0 -8 L5 0" className="stick-limb" />
          <path d="M0 -17 L-6 -12" className="stick-limb" />
          <g transform="translate(0, -17)">
            <path d="M0 0 L8 -4" className="stick-limb anim-throw" />
          </g>
        </g>
        <path d="M11 -24 L21 -26 L14 -20 Z" fill="#f4a261" stroke="#001524" strokeWidth="0.9" className="anim-plane" />
      </g>

      {/* 10. Bonfire Marshmallow Roaster beside pumpkin on h2 */}
      <g transform={`translate(${spots[9].x}, ${spots[9].y})`}>
        <path d="M-5 0 L0 -9 M5 0 L0 -9" className="stick-limb" />
        <g transform="translate(0, -9)">
          <g className="anim-sway-torso">
            <path d="M0 0 L0 -14" className="stick-limb" />
            <circle cx="0" cy="-18" r="3.9" fill="#e29578" stroke="#001524" strokeWidth="1.2" />
            <SeasonalHeadgear season="autumn" x={0} y={-18} r={3.9} neck />
            <g className="anim-roast-stick">
              <path d="M0 -10 L7 -12" className="stick-limb" />
              <line x1="7" y1="-12" x2="18" y2="-11" className="stick-prop" />
              <circle cx="19" cy="-11" r="1.8" fill="#ffffff" stroke="#e29578" strokeWidth="0.6" />
            </g>
            <path d="M0 -10 L-6 -14" className="stick-limb" />
            <g transform="translate(-6, -14)">
              <path d="M0 0 L-3 -6" className="stick-limb anim-elbow-wave-left" />
            </g>
          </g>
        </g>
        {/* Bonfire + pumpkin */}
        <g transform="translate(19, 0)">
          <line x1="-3.5" y1="0" x2="3.5" y2="0" stroke="#78290f" strokeWidth="1.5" />
          <path d="M-2.8 0 Q0 -9 2.8 0 Z" fill="#ff7d00" className="anim-fire-flicker" />
        </g>
        <g transform="translate(-14, 0)">
          <ellipse cx="0" cy="-3" rx="4.2" ry="3" fill="#e76f51" stroke="#78290f" strokeWidth="0.8" />
          <path d="M0 -6 Q1 -8.5 2.2 -8.5" stroke="#40916c" strokeWidth="1" fill="none" />
        </g>
      </g>
    </>
  )
}

export default function StickmenName() {
  const [spots, setSpots] = useState(DEFAULT_SPOTS)
  const { season } = useTheme()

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

        <text
          x={CENTER_X + 1.8}
          y={BASELINE_Y + 2}
          textAnchor="middle"
          className="maellen-name-trace"
          aria-hidden="true"
        >
          {DISPLAY_NAME}
        </text>

        <text
          x={CENTER_X}
          y={BASELINE_Y}
          textAnchor="middle"
          className="maellen-name-text"
        >
          {DISPLAY_NAME}
        </text>

        <g className="stickmen-layer">
          {season === 'winter' && renderWinterStickmen(spots)}
          {season === 'spring' && renderSpringStickmen(spots)}
          {season === 'summer' && renderSummerStickmen(spots)}
          {season === 'autumn' && renderAutumnStickmen(spots)}
        </g>
      </svg>
    </div>
  )
}
