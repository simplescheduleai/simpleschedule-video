import { interpolate, useCurrentFrame } from 'remotion';
import { FeatureLayout } from '../components/FeatureLayout';
import { colors } from '../components/colors';

// Scene: 210 frames (7s)
//
// Phases:
// 0–90   (0–3s)  uneven bars shown
// 90–210 (3–7s)  bars animate to balanced
// 210+           balanced label

const nurses = [
  { name: 'Carol A.', initial: 6, final: 3 },
  { name: 'Dan B.', initial: 1, final: 3, otFlag: true },
  { name: 'Emma C.', initial: 5, final: 3 },
  { name: 'Frank D.', initial: 2, final: 3 },
  { name: 'Grace E.', initial: 4, final: 3 },
  { name: 'Hank F.', initial: 1, final: 3 },
];

const MAX_SHIFTS = 6;

export const FairDistribution: React.FC = () => {
  const frame = useCurrentFrame();

  const tagline = 'Fairness built in. Not bolted on.';

  const allOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  // Animation progress: 0 = uneven, 1 = balanced
  const progress = interpolate(frame, [60, 150], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Checkmarks and balanced label appear after balanced
  const checkOpacity = interpolate(frame, [155, 170], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Warning label fades out as bars balance
  const warningOpacity = interpolate(frame, [60, 150], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cardStyle: React.CSSProperties = {
    backgroundColor: '#fff',
    borderRadius: 20,
    border: '1px solid #e5e4e0',
    boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
    padding: 48,
    width: '100%',
  };

  return (
    <FeatureLayout featureNumber="05" featureName="Fair Distribution" tagline={tagline}>
      <div style={{ ...cardStyle, opacity: allOpacity, display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* Uneven warning label */}
        {frame < 150 && (
          <div
            style={{
              opacity: warningOpacity,
              fontSize: 28,
              fontWeight: 700,
              color: colors.red.text,
              textAlign: 'center',
              marginBottom: 8,
            }}
          >
            ⚠ Weekend shifts are uneven
          </div>
        )}

        {/* Bars */}
        {nurses.map((nurse) => {
          const currentValue = nurse.initial + (nurse.final - nurse.initial) * progress;
          const barWidth = (currentValue / MAX_SHIFTS) * 100;
          const isBalanced = frame >= 150;

          return (
            <div key={nurse.name} style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              {/* Name */}
              <div
                style={{
                  width: 120,
                  fontSize: 22,
                  fontWeight: 600,
                  color: colors.textGray800,
                  textAlign: 'right',
                  flexShrink: 0,
                }}
              >
                {nurse.name}
              </div>

              {/* Bar track */}
              <div
                style={{
                  flex: 1,
                  backgroundColor: '#e5e7eb',
                  borderRadius: 8,
                  height: 44,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${barWidth}%`,
                    height: '100%',
                    backgroundColor: isBalanced
                      ? colors.green.border
                      : currentValue > 4
                        ? colors.red.border
                        : colors.primary,
                    borderRadius: 8,
                    transition: 'background-color 0.3s',
                    display: 'flex',
                    alignItems: 'center',
                    paddingLeft: 10,
                  }}
                >
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: '#fff',
                    }}
                  >
                    {Math.round(currentValue)}
                  </span>
                </div>
              </div>

              {/* Check or OT badge */}
              <div style={{ width: 80, display: 'flex', alignItems: 'center', gap: 8 }}>
                {isBalanced && (
                  <span style={{ opacity: checkOpacity, fontSize: 20, color: colors.green.text }}>
                    ✓
                  </span>
                )}
                {nurse.otFlag && isBalanced && (
                  <span
                    style={{
                      opacity: checkOpacity,
                      backgroundColor: colors.otBadge.bg,
                      color: colors.otBadge.text,
                      borderRadius: 4,
                      padding: '2px 8px',
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                    OT
                  </span>
                )}
              </div>
            </div>
          );
        })}

        {/* Balanced label */}
        {frame >= 150 && (
          <div
            style={{
              opacity: checkOpacity,
              textAlign: 'center',
              fontSize: 20,
              fontWeight: 600,
              color: '#16a34a',
              marginTop: 12,
            }}
          >
            Weekends balanced automatically.
          </div>
        )}
      </div>
    </FeatureLayout>
  );
};
