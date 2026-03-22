import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

type Line = { text: string; size: number; weight: number; color: string };

const lines: Line[] = [
  { text: '8+ hours of manual scheduling.', size: 80, weight: 700, color: '#ffffff' },
  { text: 'Every. Single. Week.', size: 100, weight: 900, color: '#ef4444' },
  { text: 'Missed shifts. OT surprises. Last-minute scrambles.', size: 32, weight: 400, color: '#666666' },
];

export const ProblemStatement: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0a0a0a',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 24,
        padding: '0 160px',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      {lines.map((line, i) => {
        const start = i * 22;
        const opacity = interpolate(frame, [start, start + 18], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const translateY = interpolate(frame, [start, start + 18], [24, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        return (
          <div
            key={i}
            style={{
              opacity,
              transform: `translateY(${translateY}px)`,
              fontSize: line.size,
              fontWeight: line.weight,
              color: line.color,
              textAlign: 'center',
              lineHeight: 1.1,
            }}
          >
            {line.text}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
