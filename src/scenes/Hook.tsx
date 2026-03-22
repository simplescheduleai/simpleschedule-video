import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const line1Opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const line1Scale = spring({ frame, fps, config: { damping: 12, mass: 0.4 } });

  const line2Opacity = interpolate(frame, [25, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const line2Scale = spring({ frame: frame - 25, fps, config: { damping: 12, mass: 0.4 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0a0a0a',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 20,
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      <div
        style={{
          opacity: line1Opacity,
          transform: `scale(${Math.max(0.8, line1Scale)})`,
          fontSize: 72,
          fontWeight: 700,
          color: '#ffffff',
          textAlign: 'center',
          letterSpacing: '-0.02em',
        }}
      >
        Still scheduling nurses by hand?
      </div>
      <div
        style={{
          opacity: line2Opacity,
          transform: `scale(${Math.max(0.8, line2Scale)})`,
          fontSize: 72,
          fontWeight: 400,
          color: '#888888',
          textAlign: 'center',
          letterSpacing: '-0.01em',
        }}
      >
        There is a better way.
      </div>
    </AbsoluteFill>
  );
};
