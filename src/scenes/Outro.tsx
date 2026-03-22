import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { DashboardCardSVG } from '../components/illustrations/DashboardCardSVG';

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Wordmark springs in
  const wordmarkScale = spring({ frame, fps, config: { damping: 14, mass: 0.5 } });
  const wordmarkOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Dashboard card fades in at frame 60
  const cardOpacity = interpolate(frame, [60, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cardY = interpolate(frame, [60, 90], [30, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // URL fades in at frame 150
  const urlOpacity = interpolate(frame, [150, 175], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // CTA fades in at frame 210
  const ctaOpacity = interpolate(frame, [210, 235], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0a0a0a',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 48,
        padding: '0 200px',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      {/* Wordmark */}
      <div
        style={{
          opacity: wordmarkOpacity,
          transform: `scale(${Math.max(0.8, wordmarkScale)})`,
          fontSize: 140,
          fontWeight: 900,
          color: '#ffffff',
          letterSpacing: '-0.03em',
          lineHeight: 1,
          textAlign: 'center',
        }}
      >
        SimpleScheduleAI
      </div>

      {/* Dashboard card */}
      <div
        style={{
          opacity: cardOpacity,
          transform: `translateY(${cardY}px)`,
          width: 700,
          maxWidth: '100%',
        }}
      >
        <DashboardCardSVG />
      </div>

      {/* URL */}
      <div
        style={{
          opacity: urlOpacity,
          fontSize: 32,
          fontWeight: 400,
          color: '#666666',
          letterSpacing: '0.04em',
          textAlign: 'center',
        }}
      >
        simplescheduleai.com
      </div>

      {/* CTA */}
      <div
        style={{
          opacity: ctaOpacity,
          fontSize: 26,
          fontWeight: 400,
          color: '#555555',
          textAlign: 'center',
        }}
      >
        Free 60-day pilot. 3 spots open.
      </div>
    </AbsoluteFill>
  );
};
