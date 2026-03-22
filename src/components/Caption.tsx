import { interpolate, useCurrentFrame } from 'remotion';
import { colors } from './colors';

interface CaptionProps {
  text: string;
  startFrame?: number;
  color?: string;
  fontSize?: number;
}

export const Caption: React.FC<CaptionProps> = ({
  text,
  startFrame = 0,
  color = colors.textSlate400,
  fontSize = 32,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;
  const opacity = interpolate(localFrame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 40,
        left: 0,
        right: 0,
        textAlign: 'center',
        opacity,
        fontFamily: 'Inter, system-ui, sans-serif',
        fontSize,
        fontWeight: 600,
        color,
        letterSpacing: '0.02em',
        textTransform: 'uppercase',
      }}
    >
      {text}
    </div>
  );
};
