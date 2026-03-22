import { interpolate, useCurrentFrame } from 'remotion';
import { colors } from './colors';

interface Check {
  icon: '✓' | '⚠' | '·';
  text: string;
}

interface CandidateCardProps {
  rank: number;
  name: string;
  poolType: 'Float Pool' | 'Per Diem';
  hours: string;
  checks: Check[];
  startFrame: number;
  highlighted?: boolean;
  primary?: boolean;
}

export const CandidateCard: React.FC<CandidateCardProps> = ({
  rank,
  name,
  poolType,
  hours,
  checks,
  startFrame,
  highlighted = false,
  primary = false,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;
  const opacity = interpolate(localFrame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(localFrame, [0, 15], [15, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const poolColors = poolType === 'Float Pool' ? colors.floatPool : colors.perDiem;

  return (
    <div
      style={{
        border: `2px solid ${highlighted ? colors.primary : '#e5e7eb'}`,
        backgroundColor: highlighted ? '#eff6ff' : '#ffffff',
        borderRadius: 12,
        padding: 16,
        opacity,
        transform: `translateY(${translateY}px)`,
        boxShadow: highlighted ? '0 4px 16px rgba(59,130,246,0.15)' : 'none',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        <span style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 26, fontWeight: 700, color: colors.textGray800 }}>
          {rank}. {name}
        </span>
        <span style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 12, color: colors.textSlate400 }}>RN</span>
        <span style={{
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: 18,
          fontWeight: 600,
          backgroundColor: poolColors.bg,
          color: poolColors.text,
          borderRadius: 4,
          padding: '2px 8px',
        }}>
          {poolType}
        </span>
        <span style={{ marginLeft: 'auto', fontFamily: 'Inter, system-ui, sans-serif', fontSize: 20, color: colors.textSlate500 }}>
          {hours}
        </span>
      </div>

      {/* Checks */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 14 }}>
        {checks.map((c, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{
              fontSize: 20,
              color: c.icon === '✓' ? colors.green.text : c.icon === '⚠' ? colors.yellow.text : colors.textSlate400,
            }}>
              {c.icon}
            </span>
            <span style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 20,
              color: c.icon === '✓' ? colors.green.text : c.icon === '⚠' ? colors.yellow.text : colors.textSlate400,
            }}>
              {c.text}
            </span>
          </div>
        ))}
      </div>

      {/* Assign button */}
      <div style={{
        backgroundColor: primary ? colors.primary : 'transparent',
        border: `2px solid ${primary ? colors.primary : '#d1d5db'}`,
        borderRadius: 8,
        padding: '8px 0',
        textAlign: 'center',
        fontFamily: 'Inter, system-ui, sans-serif',
        fontSize: 13,
        fontWeight: 600,
        color: primary ? '#ffffff' : colors.textSlate500,
      }}>
        Assign
      </div>
    </div>
  );
};
