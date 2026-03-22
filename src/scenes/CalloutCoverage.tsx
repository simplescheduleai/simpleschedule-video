import { interpolate, useCurrentFrame } from 'remotion';
import { FeatureLayout } from '../components/FeatureLayout';
import { colors } from '../components/colors';

// Scene: 360 frames (12s)
//
// Phases (by frame):
// Phase 0 (0-90f):   Notification card slides in from right
// Phase 1 (90-180f): Two candidate cards appear
// Phase 2 (180-270f): Carol card highlighted with assign button
// Phase 3 (270-360f): Confirmation card

export const CalloutCoverage: React.FC = () => {
  const frame = useCurrentFrame();

  const phase = frame < 90 ? 0 : frame < 180 ? 1 : frame < 270 ? 2 : 3;

  const tagline =
    phase <= 1 ? '9 PM. Sarah calls out.' : 'Done in 7 minutes. One approval call.';

  // Phase 0: slide-in from right frames 0-30
  const notifTranslateX = interpolate(frame, [0, 30], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const notifOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Phase 1: candidates fade in at 90-120
  const candidatesOpacity = interpolate(frame, [90, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Phase 2: assign button pulse scale [1, 1.05, 1] at frames [200, 210, 220]
  const buttonScale = interpolate(frame, [200, 210, 220], [1, 1.05, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Phase 3: confirmation fade in at 270-290
  const confirmOpacity = interpolate(frame, [270, 290], [0, 1], {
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
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
  };

  const carolBorderColor = phase >= 2 ? '#2563eb' : '#3b82f6';
  const carolBorderWidth = phase >= 2 ? 3 : 4;

  return (
    <FeatureLayout featureNumber="04" featureName="Callout Coverage" tagline={tagline}>
      {phase === 3 ? (
        /* Phase 3: Confirmation card */
        <div
          style={{
            ...cardStyle,
            opacity: confirmOpacity,
            border: '2px solid #4ade80',
            backgroundColor: '#f0fdf4',
            borderRadius: 16,
            padding: 32,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 700, color: '#16a34a' }}>
            Coverage confirmed
          </div>
          <div style={{ fontSize: 22, color: '#444', marginTop: 12 }}>
            Carol A. — assigned 9:11 PM
          </div>
          <div style={{ fontSize: 20, color: '#888', marginTop: 8 }}>
            Charge role: protected
          </div>
        </div>
      ) : (
        <div style={cardStyle}>
          {/* Phase 0: Notification card */}
          <div
            style={{
              opacity: notifOpacity,
              transform: `translateX(${notifTranslateX}%)`,
              borderLeft: '4px solid #ef4444',
              backgroundColor: '#fef2f2',
              borderRadius: 12,
              padding: 24,
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 700, color: '#dc2626', marginBottom: 8 }}>
              Call-out received
            </div>
            <div style={{ fontSize: 20, color: '#444' }}>
              Sarah M. / Night Shift / Wed Mar 4 / Reported 9:04 PM
            </div>
          </div>

          {/* Phase 1+: Candidates */}
          {phase >= 1 && (
            <div style={{ opacity: candidatesOpacity, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ fontSize: 28, fontWeight: 700, color: '#111', marginBottom: 16 }}>
                Replacement Candidates
              </div>

              {/* Amber warning */}
              <div
                style={{
                  backgroundColor: colors.yellow.bg,
                  border: `1px solid ${colors.yellow.border}`,
                  borderRadius: 8,
                  padding: '10px 16px',
                  fontSize: 18,
                  color: colors.yellow.text,
                  marginBottom: 8,
                }}
              >
                ⚠ Emma held charge role. Only charge-qualified staff shown.
              </div>

              {/* Carol A. */}
              <div
                style={{
                  borderLeft: `${carolBorderWidth}px solid ${carolBorderColor}`,
                  backgroundColor: colors.blue.bg,
                  borderRadius: 12,
                  padding: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 26, fontWeight: 700, color: '#111' }}>Carol A.</span>
                  <span
                    style={{
                      fontSize: 18,
                      backgroundColor: colors.floatPool.bg,
                      color: colors.floatPool.text,
                      borderRadius: 6,
                      padding: '4px 12px',
                    }}
                  >
                    Float Pool
                  </span>
                  {phase >= 2 && (
                    <div style={{ marginLeft: 'auto' }}>
                      <button
                        style={{
                          backgroundColor: '#2563eb',
                          color: '#fff',
                          borderRadius: 8,
                          padding: '8px 20px',
                          fontSize: 18,
                          fontWeight: 700,
                          border: 'none',
                          transform: `scale(${buttonScale})`,
                          display: 'inline-block',
                        }}
                      >
                        Assign
                      </button>
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {[
                    'Available for this shift',
                    'Charge nurse qualified',
                    'Within contracted hours',
                  ].map((text) => (
                    <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ color: '#16a34a', fontSize: 20 }}>✓</span>
                      <span style={{ fontSize: 20, color: '#444' }}>{text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dan B. */}
              <div
                style={{
                  borderLeft: `4px solid ${colors.yellow.border}`,
                  backgroundColor: colors.yellow.bg,
                  borderRadius: 12,
                  padding: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 26, fontWeight: 700, color: '#111' }}>Dan B.</span>
                  <span
                    style={{
                      fontSize: 18,
                      backgroundColor: colors.perDiem.bg,
                      color: colors.perDiem.text,
                      borderRadius: 6,
                      padding: '4px 12px',
                    }}
                  >
                    Per Diem
                  </span>
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      backgroundColor: '#fefce8',
                      color: '#ca8a04',
                      borderRadius: 6,
                      padding: '3px 10px',
                    }}
                  >
                    36h this week
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {[
                    { icon: '✓', text: 'Charge nurse qualified', color: '#16a34a' },
                    { icon: '✓', text: 'Available for this shift', color: '#16a34a' },
                    { icon: '⚠', text: 'OT risk if assigned', color: '#ca8a04' },
                    { icon: '·', text: 'Rest before shift: 10h', color: '#9ca3af' },
                  ].map(({ icon, text, color }) => (
                    <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ color, fontSize: 20 }}>{icon}</span>
                      <span style={{ fontSize: 20, color: '#444' }}>{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </FeatureLayout>
  );
};
