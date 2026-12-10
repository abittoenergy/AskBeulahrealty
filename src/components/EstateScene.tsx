/**
 * Hand-drawn, flat illustration of the estate entrance:
 * gatehouse, hedges, palms, striped kerb and road.
 */
function Palm({
  x,
  base,
  height,
  lean,
  scale = 1,
}: {
  x: number;
  base: number;
  height: number;
  lean: number;
  scale?: number;
}) {
  const topX = x + lean;
  const topY = base - height;
  const fronds = [-70, -35, 0, 35, 70, 110, -110];
  return (
    <g>
      <path
        d={`M${x} ${base} Q${x + lean * 0.2} ${base - height * 0.55} ${topX} ${topY}`}
        stroke="#7a4b2a"
        strokeWidth={9 * scale}
        strokeLinecap="round"
        fill="none"
      />
      {fronds.map((deg) => (
        <ellipse
          key={deg}
          cx={topX}
          cy={topY - 26 * scale}
          rx={9 * scale}
          ry={40 * scale}
          fill={deg % 2 === 0 ? "#2f7a47" : "#3b9157"}
          transform={`rotate(${deg} ${topX} ${topY})`}
        />
      ))}
      <circle cx={topX} cy={topY + 2} r={5 * scale} fill="#7a4b2a" />
    </g>
  );
}

export function EstateScene({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 620"
      role="img"
      aria-label="Illustration of the entrance to The Highland Pinnacle Estate, with a white gatehouse, trimmed hedges and palm trees"
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      {/* sky */}
      <rect width="520" height="620" fill="#e4d3f3" />
      <circle cx="400" cy="150" r="54" fill="#e7b92c" />
      {/* clouds */}
      <g fill="#fff">
        <rect x="40" y="110" width="120" height="30" rx="15" />
        <rect x="75" y="92" width="70" height="30" rx="15" />
        <rect x="250" y="190" width="100" height="26" rx="13" />
        <rect x="278" y="174" width="56" height="26" rx="13" />
      </g>

      {/* far tree line */}
      <g fill="#2a6a40">
        <circle cx="30" cy="400" r="40" />
        <circle cx="95" cy="410" r="34" />
        <circle cx="170" cy="400" r="42" />
        <circle cx="250" cy="412" r="32" />
      </g>

      {/* gatehouse */}
      <g transform="translate(-40 0)">
        <rect x="292" y="282" width="52" height="170" fill="#ffffff" />
        <rect x="344" y="326" width="196" height="126" fill="#f4eefa" />
        <rect x="282" y="270" width="270" height="16" fill="#cfc3dc" />
        <rect x="344" y="316" width="196" height="10" fill="#cfc3dc" />
        {/* sign */}
        <rect x="362" y="342" width="120" height="62" fill="#ffffff" stroke="#4f1a73" strokeWidth="3" />
        <text x="422" y="366" textAnchor="middle" fontSize="11" fontWeight="800" fill="#4f1a73" fontFamily="var(--font-montserrat), sans-serif">
          THE HIGHLAND
        </text>
        <text x="422" y="381" textAnchor="middle" fontSize="11" fontWeight="800" fill="#4f1a73" fontFamily="var(--font-montserrat), sans-serif">
          PINNACLE
        </text>
        <text x="422" y="396" textAnchor="middle" fontSize="11" fontWeight="800" fill="#4f1a73" fontFamily="var(--font-montserrat), sans-serif">
          ESTATE
        </text>
        {/* windows */}
        <rect x="302" y="304" width="14" height="38" fill="#6a2a96" />
        <rect x="320" y="304" width="14" height="38" fill="#6a2a96" />
        <rect x="496" y="340" width="26" height="60" fill="#6a2a96" />
        {/* gate pillar, right */}
        <rect x="520" y="300" width="20" height="152" fill="#ffffff" />
      </g>

      {/* lawn */}
      <rect x="0" y="446" width="520" height="80" fill="#58a86b" />
      {/* hedge */}
      <g fill="#2f7a47">
        {Array.from({ length: 13 }).map((_, i) => (
          <rect key={i} x={i * 42 - 6} y={436} width="46" height="34" rx="14" />
        ))}
      </g>

      {/* palms */}
      <Palm x={86} base={450} height={230} lean={-26} />
      <Palm x={236} base={452} height={110} lean={14} scale={0.7} />
      <Palm x={478} base={456} height={150} lean={18} scale={0.85} />

      {/* striped kerb */}
      <g>
        {Array.from({ length: 14 }).map((_, i) => (
          <rect
            key={i}
            x={i * 40 - 10}
            y={500}
            width="40"
            height="14"
            fill={i % 2 === 0 ? "#1e1028" : "#ffffff"}
          />
        ))}
      </g>

      {/* road */}
      <rect x="0" y="514" width="520" height="106" fill="#3b3447" />
      <g fill="#e7b92c">
        {Array.from({ length: 6 }).map((_, i) => (
          <rect key={i} x={i * 96 + 10} y={566} width="56" height="7" />
        ))}
      </g>
    </svg>
  );
}
