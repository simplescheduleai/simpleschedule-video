import { colors } from './colors';
import { NurseChip } from './NurseChip';

type CellStatus = 'empty' | 'partial' | 'complete' | 'green' | 'yellow' | 'red';

interface Nurse {
  name: string;
  charge?: boolean;
  otBadge?: boolean;
}

interface ShiftCellProps {
  label: string;
  timeLabel?: string;
  nurses?: Nurse[];
  status?: CellStatus;
  counter?: string;
  footerLabel?: string;
  opacity?: number;
  scale?: number;
}

const statusStyles: Record<CellStatus, { border: string; bg: string }> = {
  empty:    { border: '#e5e7eb', bg: '#f9fafb' },
  partial:  { border: '#e5e7eb', bg: '#f9fafb' },
  complete: { border: colors.green.border, bg: colors.green.bg },
  green:    { border: colors.green.border, bg: colors.green.bg },
  yellow:   { border: colors.yellow.border, bg: colors.yellow.bg },
  red:      { border: colors.red.border, bg: colors.red.bg },
};

export const ShiftCell: React.FC<ShiftCellProps> = ({
  label,
  timeLabel,
  nurses = [],
  status = 'empty',
  counter,
  footerLabel,
  opacity = 1,
  scale = 1,
}) => {
  const style = statusStyles[status];

  return (
    <div
      style={{
        border: `2px solid ${style.border}`,
        backgroundColor: style.bg,
        borderRadius: 14,
        padding: 20,
        minHeight: 110,
        opacity,
        transform: `scale(${scale})`,
        transition: 'all 0.3s ease',
        position: 'relative',
      }}
    >
      {/* Header row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div>
          <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 24, fontWeight: 700, color: colors.textGray800 }}>
            {label}
          </div>
          {timeLabel && (
            <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 18, color: colors.textSlate400, marginTop: 1 }}>
              {timeLabel}
            </div>
          )}
        </div>
        {counter && (
          <span style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 18,
            fontWeight: 700,
            color: status === 'complete' || status === 'green' ? colors.green.text : colors.textSlate400,
          }}>
            {counter}
          </span>
        )}
      </div>

      {/* Nurses or empty state */}
      {nurses.length === 0 ? (
        <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 18, color: colors.textSlate400, fontStyle: 'italic' }}>
          No staff assigned
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {nurses.map((n, i) => (
            <NurseChip key={i} name={n.name} charge={n.charge} otBadge={n.otBadge} />
          ))}
        </div>
      )}

      {/* Footer label */}
      {footerLabel && (
        <div style={{
          marginTop: 10,
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: 18,
          fontWeight: 600,
          color: status === 'green' || status === 'complete' ? colors.green.text
               : status === 'yellow' ? colors.yellow.text
               : status === 'red' ? colors.red.text
               : colors.textSlate400,
        }}>
          {footerLabel}
        </div>
      )}
    </div>
  );
};
