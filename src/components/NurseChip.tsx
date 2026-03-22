import { colors } from './colors';

interface NurseChipProps {
  name: string;
  charge?: boolean;
  otBadge?: boolean;
  opacity?: number;
}

export const NurseChip: React.FC<NurseChipProps> = ({
  name,
  charge = false,
  otBadge = false,
  opacity = 1,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        opacity,
        transition: 'opacity 0.2s',
      }}
    >
      {/* Colored dot */}
      <span
        style={{
          width: 14,
          height: 14,
          borderRadius: '50%',
          backgroundColor: charge ? colors.chargeDot : colors.regularDot,
          flexShrink: 0,
        }}
      />
      {/* Name */}
      <span
        style={{
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: 24,
          fontWeight: 500,
          color: colors.textGray800,
        }}
      >
        {name}
      </span>
      {/* RN badge */}
      <span
        style={{
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: 18,
          color: colors.textSlate400,
        }}
      >
        RN
      </span>
      {/* OT badge */}
      {otBadge && (
        <span
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 18,
            fontWeight: 700,
            backgroundColor: colors.otBadge.bg,
            color: colors.otBadge.text,
            borderRadius: 3,
            padding: '3px 10px',
          }}
        >
          OT
        </span>
      )}
    </div>
  );
};
