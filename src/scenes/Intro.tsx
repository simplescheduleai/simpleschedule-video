import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

const phrases = ['25 beds.', '18 nurses.', 'Every shift. Covered.'];

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Each phrase springs in 22 frames apart
  const phraseAnimations = phrases.map((_, i) => {
    const startFrame = i * 22;
    const opacity = interpolate(frame, [startFrame, startFrame + 15], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const scale = spring({ frame: frame - startFrame, fps, config: { damping: 12, mass: 0.4 } });
    return { opacity, scale: Math.max(0.6, scale) };
  });

  // After phrases, cross-fade to wordmark
  const phrasesOpacity = interpolate(frame, [80, 100], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const wordmarkOpacity = interpolate(frame, [88, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const wordmarkScale = spring({ frame: frame - 88, fps, config: { damping: 14, mass: 0.5 } });

  const urlOpacity = interpolate(frame, [130, 150], [0, 1], {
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
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      {/* Kinetic phrases */}
      <div
        style={{
          position: 'absolute',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          opacity: phrasesOpacity,
        }}
      >
        {phrases.map((phrase, i) => (
          <div
            key={phrase}
            style={{
              opacity: phraseAnimations[i].opacity,
              transform: `scale(${phraseAnimations[i].scale})`,
              fontSize: 120,
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              textAlign: 'center',
            }}
          >
            {phrase}
          </div>
        ))}
      </div>

      {/* Product wordmark */}
      <div
        style={{
          position: 'absolute',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
          opacity: wordmarkOpacity,
        }}
      >
        <div
          style={{
            transform: `scale(${Math.max(0.8, wordmarkScale)})`,
            fontSize: 140,
            fontWeight: 900,
            color: '#ffffff',
            letterSpacing: '-0.03em',
            lineHeight: 1,
          }}
        >
          SimpleScheduleAI
        </div>
        <div
          style={{
            opacity: urlOpacity,
            fontSize: 28,
            fontWeight: 400,
            color: '#666666',
            letterSpacing: '0.04em',
          }}
        >
          simplescheduleai.com
        </div>
      </div>
    </AbsoluteFill>
  );
};
