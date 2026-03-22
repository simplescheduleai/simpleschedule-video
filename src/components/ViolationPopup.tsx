import { interpolate, useCurrentFrame } from 'remotion';
import { colors } from './colors';

type PopupType = 'error' | 'warning' | 'success';
type PopupPosition = 'right' | 'below';

interface ViolationPopupProps {
  type: PopupType;
  title: string;
  subtitle: string;
  body: string;
  startFrame: number;
  position?: PopupPosition;
}

const popupColors: Record<PopupType, { border: string; bg: string; text: string; icon: string }> = {
  error:   { border: colors.red.border,    bg: '#fff5f5', text: colors.red.text,    icon: '✕' },
  warning: { border: colors.yellow.border, bg: '#fffdf0', text: colors.yellow.text, icon: '⚠' },
  success: { border: colors.green.border,  bg: '#f0fff4', text: colors.green.text,  icon: '✓' },
};

export const ViolationPopup: React.FC<ViolationPopupProps> = ({
  type,
  title,
  subtitle,
  body,
  startFrame,
  position = 'below',
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;
  const opacity = interpolate(localFrame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateX = interpolate(localFrame, [0, 12], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const c = popupColors[type];

  const positionStyles =
    position === 'right'
      ? {
          right: -420 as const,
          top: '50%' as const,
          transform: `translateY(-50%) translateX(${translateX}px)`,
          width: 380,
          left: undefined as undefined,
          marginTop: undefined as undefined,
        }
      : {
          top: '100%' as const,
          left: 0 as const,
          right: 'auto' as const,
          width: '100%' as const,
          marginTop: 12,
          transform: `translateX(${translateX}px)`,
        };

  return (
    <div
      style={{
        position: 'absolute',
        ...positionStyles,
        opacity,
        border: `2px solid ${c.border}`,
        backgroundColor: c.bg,
        borderRadius: 12,
        padding: 18,
        boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
        zIndex: 10,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <span style={{ fontSize: 28, color: c.text }}>{c.icon}</span>
        <span style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 26, fontWeight: 700, color: c.text }}>
          {title}
        </span>
      </div>
      <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 22, fontWeight: 600, color: c.text, marginBottom: 4 }}>
        {subtitle}
      </div>
      <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 18, color: c.text, lineHeight: 1.5 }}>
        {body}
      </div>
    </div>
  );
};
