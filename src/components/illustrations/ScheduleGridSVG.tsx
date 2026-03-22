import { interpolate } from 'remotion';

type Props = { frame: number };

const nurses = [
  'Alice B.', 'Bob C.', 'Carol D.', 'Dan E.', 'Emma F.', 'Frank G.',
  'Grace H.', 'Hank I.', 'Iris J.', 'Jack K.', 'Karen L.', 'Leo M.',
  'Mia N.', 'Noah O.', 'Olivia P.', 'Paul Q.', 'Quinn R.', 'Rose S.',
];

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// Shift pattern: 0=Day, 1=Night, 2=Day, 1=Night... with some variation
const getShiftType = (nurseIdx: number, dayIdx: number): 'day' | 'night' => {
  const patterns = [
    [0, 0, 0, 1, 1, 0, 0], // mostly day
    [1, 1, 1, 0, 0, 1, 1], // mostly night
    [0, 1, 0, 1, 0, 1, 0], // alternating
    [0, 0, 1, 1, 0, 0, 1],
    [1, 0, 0, 0, 1, 1, 0],
    [0, 0, 0, 0, 1, 0, 0],
  ];
  return patterns[nurseIdx % patterns.length][dayIdx] === 0 ? 'day' : 'night';
};

const LABEL_WIDTH = 110;
const COL_WIDTH = 96;
const COL_GAP = 4;
const ROW_HEIGHT = 26;
const ROW_GAP = 3;
const HEADER_H = 32;
const START_Y = 8;

// Column thresholds: frame 20-270 spread across 7 columns
const COL_START_FRAME = 20;
const COL_END_FRAME = 270;
const FRAMES_PER_COL = (COL_END_FRAME - COL_START_FRAME) / 7;

export const ScheduleGridSVG: React.FC<Props> = ({ frame }) => {
  const allFilled = frame >= 270;

  return (
    <svg viewBox="0 0 900 540" width="100%" height="100%" style={{ overflow: 'visible' }}>
      {/* Column headers */}
      {days.map((day, ci) => {
        const x = LABEL_WIDTH + ci * (COL_WIDTH + COL_GAP) + COL_WIDTH / 2;
        return (
          <text
            key={day}
            x={x}
            y={START_Y + 18}
            textAnchor="middle"
            fontSize={20}
            fontWeight={500}
            fill="#888888"
            fontFamily="Inter, system-ui, sans-serif"
          >
            {day}
          </text>
        );
      })}

      {/* Rows */}
      {nurses.map((name, ri) => {
        const y = START_Y + HEADER_H + ri * (ROW_HEIGHT + ROW_GAP);

        return (
          <g key={name}>
            {/* Nurse name */}
            <text
              x={LABEL_WIDTH - 10}
              y={y + ROW_HEIGHT / 2 + 6}
              textAnchor="end"
              fontSize={14}
              fontWeight={500}
              fill="#444444"
              fontFamily="Inter, system-ui, sans-serif"
            >
              {name}
            </text>

            {/* Cells */}
            {days.map((_, ci) => {
              const x = LABEL_WIDTH + ci * (COL_WIDTH + COL_GAP);
              const colFrameStart = COL_START_FRAME + ci * FRAMES_PER_COL;
              const colFrameEnd = colFrameStart + FRAMES_PER_COL * 0.6;

              const colOpacity = interpolate(
                frame,
                [colFrameStart, Math.min(colFrameEnd, COL_END_FRAME)],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              );

              const shiftType = getShiftType(ri, ci);
              let fill: string;
              if (allFilled) {
                fill = '#bbf7d0'; // green when all done
              } else if (colOpacity > 0) {
                fill = shiftType === 'day' ? '#bfdbfe' : '#c7d2fe';
              } else {
                fill = '#e5e7eb';
              }

              const opacity = allFilled ? 1 : colOpacity < 0.05 ? 1 : 1; // always show cell bg, change color

              return (
                <rect
                  key={ci}
                  x={x}
                  y={y}
                  width={COL_WIDTH}
                  height={ROW_HEIGHT}
                  rx={3}
                  fill={colOpacity < 0.05 && !allFilled ? '#e5e7eb' : fill}
                  opacity={opacity}
                />
              );
            })}
          </g>
        );
      })}

      {/* Column reveal overlays (gray mask that slides away) */}
      {!allFilled && days.map((_, ci) => {
        const x = LABEL_WIDTH + ci * (COL_WIDTH + COL_GAP);
        const colFrameStart = COL_START_FRAME + ci * FRAMES_PER_COL;
        const colFrameEnd = colFrameStart + FRAMES_PER_COL * 0.6;
        const colOpacity = interpolate(
          frame,
          [colFrameStart, Math.min(colFrameEnd, COL_END_FRAME)],
          [1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );

        if (colOpacity <= 0) return null;

        const totalRowsH = nurses.length * (ROW_HEIGHT + ROW_GAP);
        return (
          <rect
            key={ci}
            x={x}
            y={START_Y + HEADER_H}
            width={COL_WIDTH}
            height={totalRowsH}
            rx={3}
            fill="#e5e7eb"
            opacity={colOpacity}
          />
        );
      })}
    </svg>
  );
};
