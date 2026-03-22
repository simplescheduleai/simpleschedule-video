export const DashboardCardSVG: React.FC = () => {
  const W = 700;
  const H = 180;
  const rx = 16;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <defs>
        <filter id="card-shadow" x="-10%" y="-20%" width="120%" height="150%">
          <feDropShadow dx={0} dy={4} stdDeviation={16} floodColor="rgba(0,0,0,0.10)" />
        </filter>
      </defs>

      {/* Card background */}
      <rect x={0} y={0} width={W} height={H} rx={rx} fill="#ffffff" filter="url(#card-shadow)" />

      {/* Stat 1: 18 nurses scheduled */}
      <text
        x={116}
        y={82}
        textAnchor="middle"
        fontSize={64}
        fontWeight={800}
        fill="#111111"
        fontFamily="Inter, system-ui, sans-serif"
      >
        18
      </text>
      <text
        x={116}
        y={112}
        textAnchor="middle"
        fontSize={16}
        fontWeight={400}
        fill="#888888"
        fontFamily="Inter, system-ui, sans-serif"
      >
        nurses scheduled
      </text>

      {/* Divider 1 */}
      <line x1={233} y1={30} x2={233} y2={150} stroke="#e5e4e0" strokeWidth={1} />

      {/* Stat 2: 0 violations */}
      <text
        x={349}
        y={82}
        textAnchor="middle"
        fontSize={64}
        fontWeight={800}
        fill="#16a34a"
        fontFamily="Inter, system-ui, sans-serif"
      >
        0
      </text>
      <text
        x={349}
        y={112}
        textAnchor="middle"
        fontSize={16}
        fontWeight={400}
        fill="#888888"
        fontFamily="Inter, system-ui, sans-serif"
      >
        rule violations
      </text>

      {/* Divider 2 */}
      <line x1={466} y1={30} x2={466} y2={150} stroke="#e5e4e0" strokeWidth={1} />

      {/* Stat 3: Thu 3:14 PM */}
      <text
        x={583}
        y={78}
        textAnchor="middle"
        fontSize={34}
        fontWeight={700}
        fill="#111111"
        fontFamily="Inter, system-ui, sans-serif"
      >
        Thu 3:14 PM
      </text>
      <text
        x={583}
        y={112}
        textAnchor="middle"
        fontSize={16}
        fontWeight={400}
        fill="#888888"
        fontFamily="Inter, system-ui, sans-serif"
      >
        delivered on time
      </text>
    </svg>
  );
};
