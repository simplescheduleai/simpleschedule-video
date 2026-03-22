import { interpolate } from 'remotion';

type Props = { frame: number };

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// Carol's schedule: Mon=Day, Tue=Off, Wed=Day, Thu=Night, Fri=Off, Sat=Day, Sun=Off
const schedule: ('day' | 'night' | 'off')[] = ['day', 'off', 'day', 'night', 'off', 'day', 'off'];

const shiftColor = { day: '#bfdbfe', night: '#c7d2fe', off: '#f3f4f6' };
const shiftTextColor = { day: '#1d4ed8', night: '#4338ca', off: '#9ca3af' };
const shiftLabel = { day: 'Day', night: 'Night', off: 'Off' };

const COL_W = 96;
const COL_H = 80;
const COL_GAP = 8;
const START_X = 10;
const START_Y = 8;

const badges = [
  '32h this week',
  '1 weekend shift',
  'Charge: Mon, Wed, Sat',
];

export const NurseCalendarSVG: React.FC<Props> = ({ frame }) => {
  const translateX = interpolate(frame, [0, 60], [200, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const badgeOpacity = interpolate(frame, [60, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg viewBox="0 0 760 200" width="100%" height="100%">
      {/* Day columns with slide-in animation */}
      <g transform={`translate(${translateX}, 0)`}>
        {days.map((day, i) => {
          const x = START_X + i * (COL_W + COL_GAP);
          const shift = schedule[i];

          return (
            <g key={day}>
              {/* Day label above cell */}
              <text
                x={x + COL_W / 2}
                y={START_Y - 6}
                textAnchor="middle"
                fontSize={13}
                fontWeight={500}
                fill="#888888"
                fontFamily="Inter, system-ui, sans-serif"
              >
                {day}
              </text>

              {/* Shift block */}
              <rect
                x={x}
                y={START_Y}
                width={COL_W}
                height={COL_H}
                rx={8}
                fill={shiftColor[shift]}
              />

              {/* Shift label */}
              <text
                x={x + COL_W / 2}
                y={START_Y + COL_H / 2 + 6}
                textAnchor="middle"
                fontSize={15}
                fontWeight={600}
                fill={shiftTextColor[shift]}
                fontFamily="Inter, system-ui, sans-serif"
              >
                {shiftLabel[shift]}
              </text>
            </g>
          );
        })}
      </g>

      {/* Stat badges */}
      <g opacity={badgeOpacity}>
        {badges.map((badge, i) => {
          const badgeX = START_X + i * 240;
          const textW = badge.length * 9;
          const padX = 12;
          const padY = 6;
          const badgeW = textW + padX * 2;
          const badgeY = 146;

          return (
            <g key={badge}>
              <rect
                x={badgeX}
                y={badgeY}
                width={badgeW}
                height={28}
                rx={6}
                fill="#eff6ff"
              />
              <text
                x={badgeX + padX}
                y={badgeY + padY + 10}
                fontSize={14}
                fontWeight={600}
                fill="#2563eb"
                fontFamily="Inter, system-ui, sans-serif"
              >
                {badge}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};
