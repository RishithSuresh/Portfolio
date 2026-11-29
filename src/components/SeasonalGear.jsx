/**
 * Lightweight inline SVG seasonal headwear and scarf props anchored around
 * a stickman head circle centered at (x, y) with radius r.
 */
export function SeasonalHeadgear({ season = 'autumn', x = 0, y = 0, r = 3.8, neck = false }) {
  if (season === 'winter') {
    return (
      <g className="season-gear" aria-hidden="true">
        {/* Knit winter beanie + pom-pom */}
        <path
          d={`M ${x - r - 0.3} ${y - 0.6} Q ${x} ${y - r * 2.05} ${x + r + 0.3} ${y - 0.6} Z`}
          fill="#219ebc"
          stroke="currentColor"
          strokeWidth="0.7"
          className="season-hat-stroke"
        />
        <line
          x1={x - r - 0.4}
          y1={y - 0.6}
          x2={x + r + 0.4}
          y2={y - 0.6}
          stroke="#ffecd1"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <circle cx={x} cy={y - r - 1.6} r="1.45" fill="#ffffff" stroke="#006d77" strokeWidth="0.6" />
        {neck && (
          <g>
            <line
              x1={x - 2.6}
              y1={y + r + 0.6}
              x2={x + 2.6}
              y2={y + r + 0.6}
              stroke="#fb8500"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d={`M ${x + 1.4} ${y + r + 0.8} L ${x + 4.4} ${y + r + 4.4}`}
              stroke="#fb8500"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
        )}
      </g>
    )
  }

  if (season === 'spring') {
    return (
      <g className="season-gear" aria-hidden="true">
        {/* Fresh leaf sprout & cherry blossom on crown */}
        <path
          d={`M ${x} ${y - r + 0.2} Q ${x + 1} ${y - r - 3.6} ${x + 3.2} ${y - r - 4.2}`}
          fill="none"
          stroke="#40916c"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <ellipse
          cx={x + 3.6}
          cy={y - r - 4.4}
          rx="1.9"
          ry="1.1"
          transform={`rotate(-22 ${x + 3.6} ${y - r - 4.4})`}
          fill="#f9a8c9"
        />
        <circle cx={x + 2.6} cy={y - r - 4.8} r="1" fill="#ffd6e2" />
      </g>
    )
  }

  if (season === 'summer') {
    return (
      <g className="season-gear" aria-hidden="true">
        {/* Cool dark sunglasses across eye line */}
        <rect x={x - r + 0.4} y={y - 1.2} width={r * 0.82} height="2.1" rx="0.7" fill="#001524" stroke="#ffecd1" strokeWidth="0.45" />
        <rect x={x + 0.4} y={y - 1.2} width={r * 0.82} height="2.1" rx="0.7" fill="#001524" stroke="#ffecd1" strokeWidth="0.45" />
        <line x1={x - 0.4} y1={y - 0.3} x2={x + 0.5} y2={y - 0.3} stroke="#ffecd1" strokeWidth="0.7" />
      </g>
    )
  }

  // Autumn knit beanie + optional warm scarf
  return (
    <g className="season-gear" aria-hidden="true">
      <path
        d={`M ${x - r - 0.2} ${y - 0.7} Q ${x} ${y - r * 1.85} ${x + r + 0.2} ${y - 0.7} Z`}
        fill="#d95d39"
        stroke="currentColor"
        strokeWidth="0.65"
        className="season-hat-stroke"
      />
      <line
        x1={x - r - 0.3}
        y1={y - 0.7}
        x2={x + r + 0.3}
        y2={y - 0.7}
        stroke="#f4a261"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {neck && (
        <g>
          <line
            x1={x - 2.4}
            y1={y + r + 0.6}
            x2={x + 2.4}
            y2={y + r + 0.6}
            stroke="#e9c46a"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d={`M ${x + 1.2} ${y + r + 0.8} L ${x + 4} ${y + r + 4}`}
            stroke="#e9c46a"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      )}
    </g>
  )
}
