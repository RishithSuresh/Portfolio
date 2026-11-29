import { useTheme } from './ThemeProvider'
import { SeasonalHeadgear } from './SeasonalGear'

// Note: Outer positioning <g transform="translate(...)"> is ALWAYS kept separate from
// inner <g className="anim-..."> so CSS keyframe transforms never overwrite translate().
const VARIANTS = {
  // 1. Season-reactive Desk / Campfire / Garden / Ukulele Performer (About card rim)
  laptop: {
    viewBox: '-22 -38 48 48',
    render: season => {
      if (season === 'winter') {
        return (
          <>
            <g className="anim-warm-hands">
              <circle cx="-4" cy="-20" r="3.8" fill="#ff7d00" stroke="#001524" strokeWidth="1.25" />
              <SeasonalHeadgear season="winter" x={-4} y={-20} r={3.8} neck />
              <path d="M-4 -16 L-5 -2 L1 0 L4 2 M-5 -2 L-9 2" className="stick-limb" />
              <g transform="translate(-4, -12)">
                <path d="M0 0 L8 2 L12 0" className="stick-limb anim-type" />
                <path d="M0 2 L7 4 L11 2" className="stick-limb anim-type-alt" />
              </g>
            </g>
            <g transform="translate(13, 0)">
              <line x1="-4" y1="0" x2="4" y2="0" stroke="#78290f" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M-3 0 Q0 -11 3 0 Z" fill="#ff7d00" className="anim-fire-flicker" />
              <path d="M-1.5 0 Q0 -7 1.5 0 Z" fill="#ffb703" className="anim-fire-flicker" />
            </g>
          </>
        )
      }
      if (season === 'spring') {
        return (
          <>
            <g className="anim-water-tilt">
              <circle cx="-2" cy="-21" r="3.8" fill="#52b788" stroke="#001524" strokeWidth="1.25" />
              <SeasonalHeadgear season="spring" x={-2} y={-21} r={3.8} />
              <path d="M-2 -17 L-2 -1 L5 0 M-2 -1 L-6 6" className="stick-limb" />
              <path d="M-2 -12 L8 -10" className="stick-limb" />
              <rect x="7" y="-12" width="5.5" height="4.2" rx="1" fill="#48cae4" stroke="#006d77" strokeWidth="0.9" />
            </g>
            <line x1="13" y1="-9" x2="14" y2="-4" stroke="#48cae4" strokeWidth="1.2" className="anim-drop-fall" />
            <g transform="translate(16, 0)">
              <g className="anim-bloom-grow">
                <line x1="0" y1="0" x2="0" y2="-8" stroke="#40916c" strokeWidth="1.2" />
                <circle cx="0" cy="-9" r="2.4" fill="#f9a8c9" />
              </g>
            </g>
          </>
        )
      }
      if (season === 'summer') {
        return (
          <>
            <g className="anim-music-groove">
              <circle cx="0" cy="-21" r="3.9" fill="#ffb703" stroke="#001524" strokeWidth="1.25" />
              <SeasonalHeadgear season="summer" x={0} y={-21} r={3.9} />
              <path d="M0 -17 L0 -1 L8 0 M0 -1 L-4 7" className="stick-limb anim-kick-soft" />
              <path d="M0 -12 L-6 -8 L-2 -5" className="stick-limb" />
              <g transform="translate(0, -12)">
                <path d="M0 0 L7 6" className="stick-limb anim-strum" />
              </g>
              <ellipse cx="2" cy="-7" rx="5.5" ry="3" transform="rotate(-18 2 -7)" fill="#e29578" stroke="#78290f" strokeWidth="1" />
            </g>
            <text x="-11" y="-29" className="stick-note anim-note-float">♫</text>
          </>
        )
      }
      return (
        <>
          <g className="anim-music-groove">
            <circle cx="0" cy="-21" r="3.9" fill="#ff7d00" stroke="#001524" strokeWidth="1.25" />
            <SeasonalHeadgear season="autumn" x={0} y={-21} r={3.9} neck />
            <path d="M0 -17 L0 -1 L8 0" className="stick-limb" />
            <path d="M0 -1 L-4 7" className="stick-limb anim-kick-soft" />
            <g transform="translate(0, -12)">
              <path d="M0 0 L7 5 L11 3" className="stick-limb anim-type" />
              <path d="M0 0 L6 6 L10 5" className="stick-limb anim-type-alt" />
            </g>
          </g>
          <path d="M9 -1 L16 -1 L18 -8" className="stick-prop" />
          <g transform="translate(-10, -5)">
            <rect x="0" y="0" width="4" height="4.5" rx="0.8" fill="#ffddd2" stroke="#78290f" strokeWidth="0.9" />
            <path d="M2 -1 Q3 -4 2 -6" className="stick-line anim-steam" />
          </g>
          <text x="-11" y="-29" className="stick-note anim-note-float">♪</text>
        </>
      )
    }
  },

  // 2. Seasonal Floating / Snow-Angel / Lotus / Sunbath / Leaf-Shower Meditator
  meditator: {
    viewBox: '-20 -34 40 38',
    render: season => {
      if (season === 'winter') {
        return (
          <g>
            <circle cx="0" cy="-22" r="3.8" fill="#bde4f7" stroke="#001524" strokeWidth="1.25" />
            <SeasonalHeadgear season="winter" x={0} y={-22} r={3.8} neck />
            <path d="M0 -18 L0 -6" className="stick-limb" />
            <g transform="translate(0, -6)">
              <path d="M0 0 L-7 6 M0 0 L7 6" className="stick-limb anim-kick-soft" />
            </g>
            <g transform="translate(0, -15)">
              <path d="M0 0 L-9 -5" className="stick-limb anim-sweep-glass" />
              <path d="M0 0 L9 -5" className="stick-limb anim-sweep-glass" />
            </g>
            <circle cx="-11" cy="-24" r="1.4" fill="#ffffff" className="anim-twinkle" />
            <circle cx="11" cy="-25" r="1.4" fill="#8ecae6" className="anim-twinkle-delay" />
          </g>
        )
      }
      if (season === 'summer') {
        return (
          <g className="anim-levitate">
            <circle cx="0" cy="-22" r="3.8" fill="#ffb703" stroke="#001524" strokeWidth="1.25" />
            <SeasonalHeadgear season="summer" x={0} y={-22} r={3.8} />
            <path d="M0 -18 L0 -6 L-8 -2 L0 0 L8 -2 L0 -6 M0 -14 L-7 -9 L-4 -5 M0 -14 L7 -9 L4 -5" className="stick-limb" />
            <circle cx="-12" cy="-24" r="1.7" fill="#ffb703" className="anim-twinkle" />
            <circle cx="12" cy="-24" r="1.7" fill="#00a8e8" className="anim-twinkle-delay" />
          </g>
        )
      }
      if (season === 'autumn') {
        return (
          <g className="anim-levitate">
            <circle cx="0" cy="-22" r="3.8" fill="#e76f51" stroke="#001524" strokeWidth="1.25" />
            <SeasonalHeadgear season="autumn" x={0} y={-22} r={3.8} neck />
            <path d="M0 -18 L0 -6 L-8 -2 L0 0 L8 -2 L0 -6 M0 -14 L-7 -9 L-4 -5 M0 -14 L7 -9 L4 -5" className="stick-limb" />
            <ellipse cx="-11" cy="-23" rx="2.2" ry="1.1" fill="#f4a261" className="anim-twinkle" />
            <ellipse cx="11" cy="-24" rx="2.2" ry="1.1" fill="#9b2226" className="anim-twinkle-delay" />
          </g>
        )
      }
      return (
        <g className="anim-levitate">
          <circle cx="0" cy="-22" r="3.8" fill="#83c5be" stroke="#001524" strokeWidth="1.25" />
          <SeasonalHeadgear season="spring" x={0} y={-22} r={3.8} />
          <path d="M0 -18 L0 -6 L-8 -2 L0 0 L8 -2 L0 -6 M0 -14 L-7 -9 L-4 -5 M0 -14 L7 -9 L4 -5" className="stick-limb" />
          <circle cx="-11" cy="-22" r="1.7" fill="#f9a8c9" className="anim-twinkle" />
          <circle cx="11" cy="-24" r="1.7" fill="#52b788" className="anim-twinkle-delay" />
        </g>
      )
    }
  },

  // 3. Season-reactive Explorer (Track Finder / Butterfly Spotter / Shell Collector / Forager)
  curious: {
    viewBox: '-18 -36 42 42',
    render: season => (
      <g className="anim-peek">
        <circle cx="0" cy="-24" r="3.8" fill={season === 'summer' ? '#ffb703' : season === 'spring' ? '#52b788' : '#006d77'} stroke="#001524" strokeWidth="1.25" />
        <SeasonalHeadgear season={season} x={0} y={-24} r={3.8} />
        <path d="M0 -20 L0 -8 L-5 0 M0 -8 L5 0 M0 -16 L-6 -10" className="stick-limb" />
        <g transform="translate(0, -16)">
          <g className="anim-sweep-glass">
            <path d="M0 0 L9 -5" className="stick-limb" />
            {season === 'spring' ? (
              <ellipse cx="12" cy="-7" rx="3.4" ry="2.1" transform="rotate(-30 12 -7)" fill="rgba(255,214,226,0.45)" stroke="#78290f" strokeWidth="1.2" />
            ) : (
              <circle cx="12" cy="-7" r="3.6" fill="rgba(131,197,190,0.35)" stroke="#78290f" strokeWidth="1.25" />
            )}
          </g>
        </g>
        {season === 'winter' ? (
          <circle cx="14" cy="0" r="1.6" fill="#ffffff" stroke="#8ecae6" strokeWidth="0.6" />
        ) : season === 'spring' ? (
          <g transform="translate(-9, -31)">
            <g className="anim-butterfly-flap">
              <ellipse cx="-1.5" cy="0" rx="1.8" ry="1.2" fill="#f9a8c9" />
              <ellipse cx="1.5" cy="0" rx="1.8" ry="1.2" fill="#ffb703" />
            </g>
          </g>
        ) : season === 'autumn' ? (
          <ellipse cx="13" cy="-1" rx="2.4" ry="1.2" fill="#e76f51" />
        ) : (
          <circle cx="-8" cy="-30" r="1.6" fill="#ffb703" className="anim-twinkle" />
        )}
      </g>
    )
  },

  // 4. Season-reactive Spinner (Ice Yo-yo / Kite Reel / Sun Diabolo / Swinging Lantern)
  yoyo: {
    viewBox: '-18 -36 38 52',
    render: season => (
      <>
        <circle cx="0" cy="-24" r="3.7" fill="#e29578" stroke="#001524" strokeWidth="1.25" />
        <SeasonalHeadgear season={season} x={0} y={-24} r={3.7} />
        <path d="M0 -20 L0 -8 L-5 0 M0 -8 L5 0 M0 -16 L-6 -11" className="stick-limb" />
        {season === 'autumn' ? (
          <g transform="translate(0, -16)">
            <path d="M0 0 L8 -2" className="stick-limb" />
            <g transform="translate(8, -2)">
              <g className="anim-lantern-swing">
                <line x1="0" y1="0" x2="0" y2="9" className="stick-line" />
                <rect x="-2.4" y="9" width="4.8" height="5.5" rx="1" fill="#ffb703" stroke="#78290f" strokeWidth="0.9" />
              </g>
            </g>
          </g>
        ) : season === 'spring' ? (
          <g transform="translate(0, -16)">
            <path d="M0 0 L8 -6" className="stick-limb anim-yoyo-wrist" />
            <line x1="8" y1="-6" x2="14" y2="-22" className="stick-line" />
            <g transform="translate(14, -22)">
              <path d="M0 -5 L3 0 L0 5 L-3 0 Z" fill="#f472a4" stroke="#001524" strokeWidth="0.8" className="anim-kite-bob" />
            </g>
          </g>
        ) : (
          <>
            <g transform="translate(0, -16)">
              <path d="M0 0 L8 2" className="stick-limb anim-yoyo-wrist" />
            </g>
            <line x1="8" y1="-13" x2="8" y2="6" className="stick-line anim-yoyo-line" />
            <circle
              cx="8"
              cy="6"
              r="2.9"
              fill={season === 'winter' ? '#bde4f7' : '#ffb703'}
              stroke="#001524"
              strokeWidth="1"
              className="anim-yoyo-disc"
            />
          </>
        )}
      </>
    )
  },

  // 5. Season-reactive Showcase Bezel Performer (Projects)
  observer: {
    viewBox: '-18 -32 38 44',
    render: season => {
      if (season === 'winter') {
        return (
          <g className="anim-sway-torso">
            <circle cx="0" cy="-20" r="3.9" fill="#bde4f7" stroke="#001524" strokeWidth="1.25" />
            <SeasonalHeadgear season="winter" x={0} y={-20} r={3.9} neck />
            <path d="M0 -16 L0 0 M0 0 L-7 2" className="stick-limb" />
            <path d="M0 0 L3 9" className="stick-limb anim-kick-seated" />
            <path d="M0 -11 L-7 -15" className="stick-limb" />
            <g transform="translate(0, -11)">
              <path d="M0 0 L8 -5" className="stick-limb anim-throw" />
            </g>
            <circle cx="11" cy="-16" r="2.3" fill="#ffffff" stroke="#8ecae6" strokeWidth="0.7" className="anim-plane" />
          </g>
        )
      }
      if (season === 'spring') {
        return (
          <g className="anim-sway-torso">
            <circle cx="0" cy="-20" r="3.9" fill="#ffd6e2" stroke="#001524" strokeWidth="1.25" />
            <SeasonalHeadgear season="spring" x={0} y={-20} r={3.9} />
            <path d="M0 -16 L0 0 M0 0 L-7 2" className="stick-limb" />
            <path d="M0 0 L3 9" className="stick-limb anim-kick-seated" />
            <g transform="translate(0, -11)">
              <g className="anim-net-sweep">
                <path d="M0 0 L9 -8" className="stick-limb" />
                <ellipse cx="12" cy="-10" rx="3.4" ry="2" transform="rotate(-30 12 -10)" fill="rgba(255,214,226,0.4)" stroke="#78290f" strokeWidth="1" />
              </g>
            </g>
          </g>
        )
      }
      if (season === 'summer') {
        return (
          <g className="anim-sway-torso">
            <circle cx="0" cy="-20" r="3.9" fill="#ffb703" stroke="#001524" strokeWidth="1.25" />
            <SeasonalHeadgear season="summer" x={0} y={-20} r={3.9} />
            <path d="M0 -16 L0 0 M0 0 L-7 2 M0 -11 L-6 -14 M0 -11 L7 -6" className="stick-limb" />
            <path d="M0 0 L5 7" className="stick-limb anim-kick-seated" />
            <circle cx="9" cy="10" r="2.8" fill="#00a8e8" stroke="#001524" strokeWidth="0.8" className="anim-volley-ball" />
          </g>
        )
      }
      return (
        <>
          <g className="anim-sway-torso">
            <circle cx="0" cy="-20" r="3.9" fill="#ffddd2" stroke="#001524" strokeWidth="1.25" />
            <SeasonalHeadgear season="autumn" x={0} y={-20} r={3.9} neck />
            <path d="M0 -16 L0 0 M0 -11 L7 -6 L11 -1 M0 -11 L-6 -14" className="stick-limb" />
          </g>
          <path d="M0 0 L-7 2" className="stick-limb" />
          <path d="M0 0 L3 9" className="stick-limb anim-kick-seated" />
          <ellipse cx="6" cy="10" rx="2.4" ry="1.2" fill="#e76f51" className="anim-snow-puff-a" />
        </>
      )
    }
  },

  // 6. Seasonal Action Tinkerer (Snow Shoveling / Watering / Wrench / Leaf Raking)
  tinker: {
    viewBox: '-18 -36 38 40',
    render: season => {
      if (season === 'winter') {
        return (
          <>
            <circle cx="0" cy="-25" r="3.7" fill="#bde4f7" stroke="#001524" strokeWidth="1.25" />
            <SeasonalHeadgear season="winter" x={0} y={-25} r={3.7} />
            <path d="M0 -21 L0 -8 L-5 0 M0 -8 L5 0 M0 -16 L-6 -10" className="stick-limb" />
            <g transform="translate(0, -16)">
              <g className="anim-shovel-arm">
                <path d="M0 0 L9 -2" className="stick-limb" />
                <line x1="7" y1="-4" x2="14" y2="3" className="stick-prop" />
              </g>
            </g>
            <circle cx="14" cy="-8" r="1.6" fill="#ffffff" className="anim-snow-puff-a" />
          </>
        )
      }
      if (season === 'spring') {
        return (
          <>
            <g className="anim-water-tilt">
              <circle cx="0" cy="-25" r="3.7" fill="#95d5b2" stroke="#001524" strokeWidth="1.25" />
              <SeasonalHeadgear season="spring" x={0} y={-25} r={3.7} />
              <path d="M0 -21 L0 -8 L-5 0 M0 -8 L5 0 M0 -16 L8 -12" className="stick-limb" />
              <rect x="8" y="-14" width="5" height="4" rx="1" fill="#48cae4" stroke="#006d77" strokeWidth="0.9" />
            </g>
            <g transform="translate(15, 0)">
              <g className="anim-bloom-grow">
                <line x1="0" y1="0" x2="0" y2="-8" stroke="#40916c" strokeWidth="1.2" />
                <circle cx="0" cy="-9" r="2.2" fill="#f9a8c9" />
              </g>
            </g>
          </>
        )
      }
      if (season === 'autumn') {
        return (
          <>
            <circle cx="0" cy="-25" r="3.7" fill="#e29578" stroke="#001524" strokeWidth="1.25" />
            <SeasonalHeadgear season="autumn" x={0} y={-25} r={3.7} />
            <path d="M0 -21 L0 -8 L-5 0 M0 -8 L5 0 M0 -16 L-6 -10" className="stick-limb" />
            <g transform="translate(0, -16)">
              <g className="anim-rake-sweep">
                <path d="M0 0 L8 6" className="stick-limb" />
                <line x1="3" y1="1" x2="13" y2="16" className="stick-prop" />
              </g>
            </g>
            <ellipse cx="13" cy="-1" rx="2.5" ry="1.3" fill="#e76f51" />
          </>
        )
      }
      return (
        <>
          <circle cx="0" cy="-25" r="3.7" fill="#83c5be" stroke="#001524" strokeWidth="1.25" />
          <SeasonalHeadgear season="summer" x={0} y={-25} r={3.7} />
          <path d="M0 -21 L0 -8 L-5 0 M0 -8 L5 0 M0 -16 L-6 -10" className="stick-limb" />
          <g transform="translate(0, -16)">
            <g className="anim-wrench">
              <path d="M0 0 L8 -5" className="stick-limb" />
              <path d="M7 -4 L13 -10 M11 -12 L15 -8" className="stick-prop" />
            </g>
          </g>
        </>
      )
    }
  },

  // 7. Astronomer adjusting telescope focus lens (Research card rim) with seasonal sky targets
  telescope: {
    viewBox: '-18 -36 46 42',
    render: season => (
      <>
        <circle cx="0" cy="-24" r="3.8" fill="#ffc300" stroke="#001524" strokeWidth="1.25" />
        <SeasonalHeadgear season={season} x={0} y={-24} r={3.8} neck={season === 'winter'} />
        <path d="M0 -20 L0 -8 L-5 0 M0 -8 L5 0" className="stick-limb" />
        <path d="M0 -16 L9 -20 M0 -14 L7 -14" className="stick-limb anim-focus-hand" />
        <g className="anim-bob-soft">
          <path d="M6 -21 L19 -28" stroke="#78290f" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="12" y1="-24" x2="10" y2="0" className="stick-prop" />
          <line x1="12" y1="-24" x2="16" y2="0" className="stick-prop" />
        </g>
        {season === 'winter' && <circle cx="23" cy="-31" r="1.5" fill="#e0f4fc" className="anim-twinkle" />}
        {season === 'spring' && (
          <g transform="translate(22, -31)">
            <g className="anim-butterfly-flap">
              <ellipse cx="-1.5" cy="0" rx="1.6" ry="1.1" fill="#f9a8c9" />
              <ellipse cx="1.5" cy="0" rx="1.6" ry="1.1" fill="#ffb703" />
            </g>
          </g>
        )}
        {season === 'summer' && <circle cx="23" cy="-31" r="2.2" fill="#ffb703" className="anim-twinkle" />}
        {season === 'autumn' && <circle cx="23" cy="-31" r="2.1" fill="#f4a261" className="anim-twinkle" />}
      </>
    )
  },

  // 8. Snowboarder (Winter) / Wave Surfer (Summer) / Breeze Boarder (Research dark canvas)
  surfer: {
    viewBox: '-22 -36 44 42',
    render: season => (
      <g className="anim-surf">
        <g className="anim-skate-crouch">
          <circle cx="0" cy="-26" r="3.7" fill="#ff7d00" stroke="#001524" strokeWidth="1.25" />
          <SeasonalHeadgear season={season} x={0} y={-26} r={3.7} neck />
          <path d="M0 -22 L-1 -10 L-6 -5 L-6 -3 M-1 -10 L6 -5 L6 -3 M0 -18 L-9 -22 M0 -18 L9 -14" className="stick-limb" />
        </g>
        <path
          d={season === 'winter' ? 'M-14 -4 Q-11 -1 -7 -1 L7 -1 Q11 -1 14 -4' : 'M-13 -2 Q0 2 13 -3'}
          stroke={season === 'winter' ? '#bde4f7' : season === 'spring' ? '#f9a8c9' : season === 'summer' ? '#ffb703' : '#f4a261'}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
      </g>
    )
  },

  // 9. Ice-Axe Climber (Winter), Botanical Vine Climber (Spring), Pendulum Tarzan (Summer), Apple Climber (Autumn)
  climber: {
    viewBox: '-18 -10 34 86',
    render: season => {
      if (season === 'summer') {
        return (
          <>
            <circle cx="0" cy="-6" r="1.7" fill="#fb8500" />
            <g transform="translate(0, -6)">
              <g className="anim-tarzan-swing">
                <line x1="0" y1="0" x2="0" y2="48" className="stick-line" />
                <circle cx="4" cy="48" r="3.7" fill="#0096c7" stroke="#001524" strokeWidth="1.25" />
                <SeasonalHeadgear season="summer" x={4} y={48} r={3.7} />
                <path d="M4 52 L4 66 M4 66 L-1 72 M4 66 L10 70 M4 56 L0 46" className="stick-limb" />
              </g>
            </g>
          </>
        )
      }
      return (
        <>
          <line
            x1="0"
            y1="-6"
            x2="0"
            y2="72"
            className="stick-line"
            style={season === 'spring' ? { stroke: '#52b788', strokeDasharray: 'none' } : undefined}
          />
          {season === 'spring' && (
            <>
              <ellipse cx="-2.8" cy="14" rx="2.6" ry="1.2" fill="#52b788" />
              <ellipse cx="2.8" cy="44" rx="2.6" ry="1.2" fill="#40916c" />
            </>
          )}
          {season === 'autumn' && <circle cx="3.5" cy="4" r="2.4" fill="#9b2226" />}
          <g className="anim-climb-short">
            <circle cx="5" cy="24" r="3.7" fill={season === 'winter' ? '#219ebc' : season === 'spring' ? '#52b788' : '#78290f'} stroke="#001524" strokeWidth="1.25" />
            <SeasonalHeadgear season={season} x={5} y={24} r={3.7} />
            <path d="M5 28 L5 43" className="stick-limb" />
            <g transform="translate(5, 43)">
              <path d="M0 0 L-5 4 L-2 9" className="stick-limb anim-knee-a" />
              <path d="M0 0 L4 5 L2 9" className="stick-limb anim-knee-b" />
            </g>
            <g transform="translate(5, 32)">
              <g className="anim-reach-a">
                <path d="M0 0 L-5 -7" className="stick-limb" />
                {season === 'winter' && <path d="M-5 -7 L-8 -9 L-3 -10" stroke="#8ecae6" strokeWidth="1.2" fill="none" />}
              </g>
              <path d="M0 0 L-5 5" className="stick-limb anim-reach-b" />
            </g>
          </g>
        </>
      )
    }
  },

  // 10. Push-up / Plank athlete
  pushup: {
    viewBox: '-22 -24 44 28',
    render: season => (
      <g className="anim-pushup-body">
        <circle cx="-11" cy="-12" r="3.6" fill="#e29578" stroke="#001524" strokeWidth="1.2" />
        <SeasonalHeadgear season={season} x={-11} y={-12} r={3.6} />
        <path d="M-9 -9 L13 -1 L16 0 M-7 -8 L-9 -4 L-8 0" className="stick-limb" />
      </g>
    )
  },

  // 11. Skills Panel Performer: Snow Shoveler (Winter) / Pinwheel Spinner (Spring) / Volleyball Setter (Summer) / Apple Juggler (Autumn)
  juggler: {
    viewBox: '-20 -42 40 46',
    render: season => {
      if (season === 'winter') {
        return (
          <>
            <path d="M-5 0 L-1 -9 L4 -9 L6 0" className="stick-limb" />
            <g transform="translate(1, -9)">
              <g className="anim-shovel-body">
                <path d="M0 0 L0 -13" className="stick-limb" />
                <circle cx="0" cy="-17" r="3.8" fill="#006d77" stroke="#001524" strokeWidth="1.2" />
                <SeasonalHeadgear season="winter" x={0} y={-17} r={3.8} neck />
                <g transform="translate(0, -9)">
                  <g className="anim-shovel-arm">
                    <path d="M0 0 L8 5" className="stick-limb" />
                    <line x1="6" y1="1" x2="14" y2="11" className="stick-prop" />
                    <path d="M13 10 L17 13 L12 15 Z" fill="#8ecae6" stroke="#006d77" strokeWidth="0.9" />
                  </g>
                </g>
              </g>
            </g>
            <circle cx="15" cy="-14" r="2" fill="#ffffff" className="anim-snow-puff-a" />
          </>
        )
      }
      if (season === 'spring') {
        return (
          <>
            <path d="M-5 0 L0 -9 M5 0 L0 -9" className="stick-limb" />
            <g transform="translate(0, -9)">
              <g className="anim-sway-torso">
                <path d="M0 0 L0 -14" className="stick-limb" />
                <circle cx="0" cy="-18" r="3.8" fill="#52b788" stroke="#001524" strokeWidth="1.2" />
                <SeasonalHeadgear season="spring" x={0} y={-18} r={3.8} />
                <path d="M0 -10 L7 -14" className="stick-limb" />
                <line x1="7" y1="-14" x2="7" y2="-28" className="stick-prop" />
                <g transform="translate(7, -28)">
                  <g className="anim-spin-fast">
                    <path d="M0 0 L-5 -3 L0 -6 Z" fill="#f9a8c9" />
                    <path d="M0 0 L3 -5 L6 0 Z" fill="#95d5b2" />
                    <path d="M0 0 L5 3 L0 6 Z" fill="#ffd6e2" />
                    <path d="M0 0 L-3 5 L-6 0 Z" fill="#ffb703" />
                  </g>
                </g>
              </g>
            </g>
          </>
        )
      }
      if (season === 'summer') {
        return (
          <>
            <g className="anim-volley-jump">
              <circle cx="0" cy="-24" r="3.8" fill="#ffb703" stroke="#001524" strokeWidth="1.25" />
              <SeasonalHeadgear season="summer" x={0} y={-24} r={3.8} />
              <path d="M0 -20 L0 -8 L-5 0 M0 -8 L5 0 M0 -17 L-5 -25 M0 -17 L5 -25" className="stick-limb" />
            </g>
            <circle cx="0" cy="-35" r="3.6" fill="#00a8e8" stroke="#001524" strokeWidth="0.9" className="anim-volley-ball" />
          </>
        )
      }
      const cols = ['#f4a261', '#e76f51', '#9b2226']
      return (
        <>
          <circle cx="0" cy="-24" r="3.8" fill="#006d77" stroke="#001524" strokeWidth="1.25" />
          <SeasonalHeadgear season="autumn" x={0} y={-24} r={3.8} />
          <path d="M0 -20 L0 -8 L-5 0 M0 -8 L5 0 M0 -16 L-5 -13" className="stick-limb" />
          <g transform="translate(-5, -13)">
            <path d="M0 0 L-4 2" className="stick-limb anim-toss-l" />
          </g>
          <path d="M0 -16 L5 -13" className="stick-limb" />
          <g transform="translate(5, -13)">
            <path d="M0 0 L4 2" className="stick-limb anim-toss-r" />
          </g>
          <circle cx="-8" cy="-19" r="2.2" fill={cols[0]} className="anim-parabola-a" />
          <circle cx="0" cy="-34" r="2.2" fill={cols[1]} className="anim-parabola-b" />
          <circle cx="8" cy="-19" r="2.2" fill={cols[2]} className="anim-parabola-c" />
        </>
      )
    }
  },

  // 12. Seasonal Jumper (Snowflake / Butterfly / Volleyball / Falling Leaf Catcher)
  starCheer: {
    viewBox: '-18 -40 38 44',
    render: season => {
      if (season === 'spring') {
        return (
          <>
            <g className="anim-jump-soft">
              <circle cx="0" cy="-25" r="3.8" fill="#ffd6e2" stroke="#001524" strokeWidth="1.25" />
              <SeasonalHeadgear season="spring" x={0} y={-25} r={3.8} />
              <path d="M0 -21 L0 -8 L-5 0 M0 -8 L5 0 M0 -17 L-7 -24 M0 -17 L9 -26" className="stick-limb" />
            </g>
            <g transform="translate(12, -31)">
              <g className="anim-butterfly-flap">
                <ellipse cx="-2" cy="0" rx="2.4" ry="1.6" fill="#f9a8c9" />
                <ellipse cx="2" cy="0" rx="2.4" ry="1.6" fill="#ffb703" />
              </g>
            </g>
          </>
        )
      }
      if (season === 'summer') {
        return (
          <>
            <g className="anim-volley-jump">
              <circle cx="0" cy="-25" r="3.8" fill="#ffb703" stroke="#001524" strokeWidth="1.25" />
              <SeasonalHeadgear season="summer" x={0} y={-25} r={3.8} />
              <path d="M0 -21 L0 -8 L-5 0 M0 -8 L5 0 M0 -17 L-6 -25 M0 -17 L6 -25" className="stick-limb" />
            </g>
            <circle cx="4" cy="-35" r="3.3" fill="#00a8e8" stroke="#001524" strokeWidth="0.8" className="anim-volley-ball" />
          </>
        )
      }
      if (season === 'winter') {
        return (
          <>
            <g className="anim-jump-soft">
              <circle cx="0" cy="-25" r="3.8" fill="#bde4f7" stroke="#001524" strokeWidth="1.25" />
              <SeasonalHeadgear season="winter" x={0} y={-25} r={3.8} />
              <path d="M0 -21 L0 -8 L-5 0 M0 -8 L5 0 M0 -17 L-7 -24 M0 -17 L8 -25" className="stick-limb" />
            </g>
            <path d="M11 -34 L11 -24 M6.5 -31.5 L15.5 -26.5 M15.5 -31.5 L6.5 -26.5" stroke="#e0f4fc" strokeWidth="1.5" strokeLinecap="round" className="anim-twinkle" />
          </>
        )
      }
      return (
        <>
          <g className="anim-jump-soft">
            <circle cx="0" cy="-25" r="3.8" fill="#e29578" stroke="#001524" strokeWidth="1.25" />
            <SeasonalHeadgear season="autumn" x={0} y={-25} r={3.8} />
            <path d="M0 -21 L0 -8 L-5 0 M0 -8 L5 0 M0 -17 L-7 -24 M0 -17 L8 -25" className="stick-limb" />
          </g>
          <g transform="translate(12, -30) rotate(-24)">
            <ellipse cx="0" cy="0" rx="3.4" ry="1.8" fill="#e76f51" stroke="#78290f" strokeWidth="0.7" className="anim-twinkle" />
          </g>
        </>
      )
    }
  },

  // 13. Repo Card Performer: Ice Skater Spin (Winter) / Puddle Jumper (Spring) / Pogo Hopper (Summer) / Leaf-Pile Hopper (Autumn)
  pogo: {
    viewBox: '-16 -42 32 46',
    render: season => {
      if (season === 'winter') {
        return (
          <g className="anim-ice-spin">
            <circle cx="0" cy="-26" r="3.6" fill="#bde4f7" stroke="#001524" strokeWidth="1.2" />
            <SeasonalHeadgear season="winter" x={0} y={-26} r={3.6} neck />
            <path d="M0 -22 L0 -8 M0 -8 L0 0 M-3 0 L3 0 M0 -8 L7 -12 M0 -17 L-8 -20 M0 -17 L8 -20" className="stick-limb" />
          </g>
        )
      }
      if (season === 'spring') {
        return (
          <>
            <g className="anim-puddle-jump">
              <circle cx="0" cy="-26" r="3.6" fill="#ffd6e2" stroke="#001524" strokeWidth="1.2" />
              <SeasonalHeadgear season="spring" x={0} y={-26} r={3.6} />
              <path d="M0 -22 L0 -9 L-4 -1 M0 -9 L4 -1 M0 -18 L-6 -24 M0 -18 L6 -24" className="stick-limb" />
            </g>
            <ellipse cx="0" cy="0" rx="6.5" ry="1.8" className="stick-ripple anim-ripple" style={{ stroke: '#48cae4' }} />
          </>
        )
      }
      if (season === 'autumn') {
        return (
          <>
            <g className="anim-puddle-jump">
              <circle cx="0" cy="-26" r="3.6" fill="#e76f51" stroke="#001524" strokeWidth="1.2" />
              <SeasonalHeadgear season="autumn" x={0} y={-26} r={3.6} neck />
              <path d="M0 -22 L0 -9 L-4 -1 M0 -9 L4 -1 M0 -18 L-6 -24 M0 -18 L6 -24" className="stick-limb" />
            </g>
            <ellipse cx="-4" cy="-1" rx="2.8" ry="1.3" fill="#e76f51" />
            <ellipse cx="4" cy="-1.5" rx="2.8" ry="1.3" fill="#f4a261" />
          </>
        )
      }
      return (
        <g className="anim-pogo">
          <circle cx="0" cy="-32" r="3.6" fill="#ffb703" stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season="summer" x={0} y={-32} r={3.6} />
          <path d="M0 -28 L0 -15 M0 -24 L-5 -20 M0 -24 L5 -20 M0 -15 L-4 -9 L-1 -5 M0 -15 L4 -9 L1 -5" className="stick-limb" />
          <line x1="0" y1="-21" x2="0" y2="0" stroke="#78290f" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="-4" y1="-5" x2="4" y2="-5" stroke="#001524" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )
    }
  },

  // 14. Season-reactive Napper / Hearth Snoozer
  napper: {
    viewBox: '-24 -26 48 30',
    render: season => (
      <>
        <g className="anim-breathe">
          <circle cx="-12" cy="-5" r="3.6" fill={season === 'winter' ? '#bde4f7' : season === 'spring' ? '#ffd6e2' : season === 'summer' ? '#ffb703' : '#ffddd2'} stroke="#001524" strokeWidth="1.2" />
          <SeasonalHeadgear season={season} x={-12} y={-5} r={3.6} />
          <path d="M-8 -4 L5 -3 L12 0 M5 -3 L10 -8 L15 0 M-5 -4 L-8 -9 L-3 -9" className="stick-limb" />
        </g>
        {season === 'winter' && (
          <path d="M16 0 Q18 -6 20 0 Z" fill="#ff7d00" className="anim-fire-flicker" />
        )}
        {season === 'spring' && (
          <g transform="translate(17, 0)">
            <g className="anim-bloom-grow">
              <line x1="0" y1="0" x2="0" y2="-6" stroke="#40916c" strokeWidth="1" />
              <circle cx="0" cy="-7" r="2" fill="#f9a8c9" />
            </g>
          </g>
        )}
        {season === 'autumn' && <ellipse cx="1" cy="-8" rx="2.4" ry="1.2" fill="#e76f51" />}
        <text x="-4" y="-13" className="stick-zzz anim-zzz-a">z</text>
        <text x="2" y="-20" className="stick-zzz anim-zzz-b">Z</text>
      </>
    )
  },

  // 15. Snowball / Glider / Frisbee courier (Contact dark card)
  courier: {
    viewBox: '-18 -38 74 44',
    render: season => (
      <>
        <g className="anim-throw-lean">
          <circle cx="0" cy="-25" r="3.8" fill="#ff7d00" stroke="#001524" strokeWidth="1.25" />
          <SeasonalHeadgear season={season} x={0} y={-25} r={3.8} neck />
          <path d="M0 -21 L0 -8 L-5 0 M0 -8 L5 0 M0 -16 L-6 -11" className="stick-limb" />
          <g transform="translate(0, -16)">
            <path d="M0 0 L8 -4" className="stick-limb anim-throw" />
          </g>
        </g>
        {season === 'winter' ? (
          <circle cx="14" cy="-23" r="3" fill="#ffffff" stroke="#83c5be" strokeWidth="0.9" className="anim-plane" />
        ) : season === 'summer' ? (
          <ellipse cx="15" cy="-23" rx="5" ry="1.8" fill="#ffb703" stroke="#001524" strokeWidth="0.8" className="anim-plane" />
        ) : (
          <path d="M11 -24 L21 -26 L14 -20 Z" fill={season === 'spring' ? '#ffd6e2' : '#f4a261'} stroke="#001524" strokeWidth="0.9" className="anim-plane" />
        )}
      </>
    )
  },

  // 16. Lounger performing seasonal relaxation
  lounger: {
    viewBox: '-22 -24 46 28',
    render: season => (
      <>
        <circle cx="-11" cy="-12" r="3.7" fill="#ffc300" stroke="#001524" strokeWidth="1.2" />
        <SeasonalHeadgear season={season} x={-11} y={-12} r={3.7} neck={season === 'winter' || season === 'autumn'} />
        <path d="M-8 -9 L4 -2 L13 0 M4 -2 L9 -6 L16 0 M-6 -8 L-10 -2 L-13 0" className="stick-limb" />
        {season === 'summer' ? (
          <>
            <rect x="13" y="-7" width="4.5" height="6.5" rx="0.8" fill="#8ecae6" stroke="#006d77" strokeWidth="0.9" />
            <path d="M15 -7 L17 -11 L19 -11.5" stroke="#ff7d00" strokeWidth="1" fill="none" strokeLinecap="round" />
          </>
        ) : season === 'spring' ? (
          <g transform="translate(15, 0)">
            <g className="anim-bloom-grow">
              <line x1="0" y1="0" x2="0" y2="-8" stroke="#40916c" strokeWidth="1.2" />
              <circle cx="0" cy="-9" r="2.4" fill="#f9a8c9" />
            </g>
          </g>
        ) : (
          <>
            <rect x="13" y="-6" width="4.5" height="5.5" rx="1" fill="#ffddd2" stroke="#78290f" strokeWidth="1" />
            <path d="M15 -8 Q16 -11 15 -13" className="stick-line anim-steam" />
          </>
        )}
      </>
    )
  },

  // 17. Seasonal Goodbye Performer (Footer right)
  waver: {
    viewBox: '-18 -38 36 42',
    render: season => (
      <>
        <path d="M-5 0 L0 -9 M5 0 L0 -9" className="stick-limb" />
        <g transform="translate(0, -9)">
          <g className="anim-sway-torso">
            <path d="M0 0 L0 -14" className="stick-limb" />
            <circle cx="0" cy="-18" r="3.8" fill="#83c5be" stroke="#001524" strokeWidth="1.25" />
            <SeasonalHeadgear season={season} x={0} y={-18} r={3.8} neck />
            <path d="M0 -10 L-6 -3 M0 -10 L6 -14" className="stick-limb" />
            <g transform="translate(6, -14)">
              <path d="M0 0 L3 -6" className="stick-limb anim-elbow-wave" />
              {season === 'spring' && <circle cx="3" cy="-7" r="2" fill="#f9a8c9" />}
              {season === 'winter' && <circle cx="3.5" cy="-6.5" r="1.8" fill="#ffffff" stroke="#8ecae6" strokeWidth="0.6" />}
              {season === 'autumn' && <ellipse cx="3" cy="-7" rx="2.2" ry="1.2" fill="#e76f51" />}
            </g>
          </g>
        </g>
      </>
    )
  },

  // 18. Season-reactive Scroll Guide (Hero scroll cue)
  guide: {
    viewBox: '-16 -36 32 40',
    render: season => (
      <g className={season === 'winter' ? 'anim-ice-spin' : 'anim-bob-soft'}>
        <circle cx="0" cy="-24" r="3.5" fill={season === 'spring' ? '#52b788' : season === 'summer' ? '#ffb703' : '#e29578'} stroke="#001524" strokeWidth="1.2" />
        <SeasonalHeadgear season={season} x={0} y={-24} r={3.5} />
        <path d="M0 -20 L0 -8 L-4 0 M0 -8 L4 0 M0 -16 L-6 -10 M0 -16 L6 -7" className="stick-limb" />
        {season === 'autumn' && (
          <g transform="translate(6, -7)">
            <g className="anim-lantern-swing">
              <line x1="0" y1="0" x2="0" y2="5" className="stick-line" />
              <rect x="-2" y="5" width="4" height="4.5" rx="1" fill="#ffb703" stroke="#78290f" strokeWidth="0.8" />
            </g>
          </g>
        )}
      </g>
    )
  },

  // 19. Playful Seasonal Peeker above Navbar CTA pill
  peeker: {
    viewBox: '-14 -26 28 28',
    render: season => (
      <g className="anim-peek-up">
        <circle cx="0" cy="-16" r="3.5" fill={season === 'winter' ? '#bde4f7' : season === 'spring' ? '#f9a8c9' : season === 'summer' ? '#ffb703' : '#ff7d00'} stroke="#001524" strokeWidth="1.2" />
        <SeasonalHeadgear season={season} x={0} y={-16} r={3.5} />
        <path d="M0 -12 L0 -2 M0 -9 L-6 -5" className="stick-limb" />
        <g transform="translate(0, -9)">
          <path d="M0 0 L6 -6" className="stick-limb anim-elbow-wave" />
          {season === 'spring' && <circle cx="6" cy="-7" r="1.7" fill="#95d5b2" />}
        </g>
      </g>
    )
  },

  // 20. Seasonal Case-Study Artist (ProjectDetail cover rim)
  sketcher: {
    viewBox: '-22 -34 46 40',
    render: season => (
      <>
        <circle cx="0" cy="-21" r="3.8" fill="#006d77" stroke="#001524" strokeWidth="1.25" />
        <SeasonalHeadgear season={season} x={0} y={-21} r={3.8} neck={season === 'winter' || season === 'autumn'} />
        <path d="M0 -17 L0 -2 L8 0 M0 -2 L-4 5" className="stick-limb" />
        <g transform="translate(0, -12)">
          <path d="M0 0 L7 4 L12 0" className="stick-limb anim-type" />
          <path d="M0 2 L5 6" className="stick-limb" />
        </g>
        <path d="M8 -3 L17 -6 L17 -1 L8 1 Z" fill="#ffecd1" stroke="#78290f" strokeWidth="1" />
        {(season === 'winter' || season === 'autumn') && (
          <g transform="translate(-11, -5)">
            <rect x="0" y="0" width="4" height="4.5" rx="0.8" fill="#ffddd2" stroke="#78290f" strokeWidth="0.9" />
            <path d="M2 -1 Q3 -4 2 -6" className="stick-line anim-steam" />
          </g>
        )}
        {season === 'spring' && (
          <g transform="translate(-11, 0)">
            <g className="anim-bloom-grow">
              <line x1="0" y1="0" x2="0" y2="-7" stroke="#40916c" strokeWidth="1.1" />
              <circle cx="0" cy="-8" r="2" fill="#f9a8c9" />
            </g>
          </g>
        )}
        {season === 'summer' && (
          <g transform="translate(-11, -5)">
            <rect x="0" y="0" width="4" height="5.5" rx="0.8" fill="#8ecae6" stroke="#0096c7" strokeWidth="0.8" />
            <path d="M2 0 L3.5 -3.5 L5 -4" stroke="#ff7d00" strokeWidth="0.9" fill="none" />
          </g>
        )}
      </>
    )
  }
}

export default function SectionStickman({
  variant = 'waver',
  className = '',
  width = 44,
  height = 48
}) {
  const { season } = useTheme()
  const cfg = VARIANTS[variant] || VARIANTS.waver

  return (
    <span className={`section-stickman ${className}`} aria-hidden="true">
      <svg
        width={width}
        height={height}
        viewBox={cfg.viewBox}
        overflow="visible"
        shapeRendering="geometricPrecision"
      >
        {cfg.render(season)}
      </svg>
    </span>
  )
}
