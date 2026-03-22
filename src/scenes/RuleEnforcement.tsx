import { interpolate, useCurrentFrame } from 'remotion';
import { ShiftCell } from '../components/ShiftCell';
import { ViolationPopup } from '../components/ViolationPopup';
import { FeatureLayout } from '../components/FeatureLayout';

// Phases (local frames):
// 0–60   'all'  — show Cell A as default display
// 60–150  'C'   — red cell active (charge nurse violation)
// 150–240 'B'   — yellow cell active (overtime warning)
// 240–360 'A'   — green cell active (fully staffed)

type Phase = 'all' | 'A' | 'B' | 'C';

const TRANSITION_FRAMES = 15;

function cellFadeOpacity(frame: number, activeStart: number, activeEnd: number | null): number {
  // Fade in over TRANSITION_FRAMES at activeStart
  const fadeIn = interpolate(frame, [activeStart, activeStart + TRANSITION_FRAMES], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  if (activeEnd === null) return fadeIn;
  // Fade out over TRANSITION_FRAMES at activeEnd
  const fadeOut = interpolate(frame, [activeEnd, activeEnd + TRANSITION_FRAMES], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return Math.min(fadeIn, fadeOut);
}

export const RuleEnforcement: React.FC = () => {
  const frame = useCurrentFrame();

  const allOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const phase: Phase = frame < 60 ? 'all' : frame < 150 ? 'C' : frame < 240 ? 'B' : 'A';

  const tagline =
    phase === 'A'
      ? 'Green = go. Yellow = review. Red = fix.'
      : '21 built-in rules. Violations flagged instantly.';

  // Determine which cell to show and its opacity
  // 'all' -> show Cell A (default), fade in 0-15
  // 'C'   -> Cell C, active 60-150
  // 'B'   -> Cell B, active 150-240
  // 'A'   -> Cell A, active 240-360
  const cellAOpacity =
    phase === 'all' || phase === 'A'
      ? phase === 'all'
        ? cellFadeOpacity(frame, 0, 60)
        : cellFadeOpacity(frame, 240, null)
      : 0;

  const cellBOpacity =
    phase === 'B' ? cellFadeOpacity(frame, 150, 240) : 0;

  const cellCOpacity =
    phase === 'C' ? cellFadeOpacity(frame, 60, 150) : 0;

  // Determine active cell to render (only one at a time, stacked via absolute positioning)
  const showA = phase === 'all' || phase === 'A';
  const showB = phase === 'B';
  const showC = phase === 'C';

  return (
    <FeatureLayout featureNumber="02" featureName="Rule Enforcement" tagline={tagline}>
      <div
        style={{
          opacity: allOpacity,
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
        }}
      >
        {/* Single centered cell, 680px wide, with popup below */}
        <div
          style={{
            width: 680,
            position: 'relative',
          }}
        >
          {/* Cell A — fully staffed (green) */}
          {showA && (
            <div style={{ opacity: cellAOpacity }}>
              <ShiftCell
                label="Day Shift — 2 nurses"
                nurses={[
                  { name: 'Carol A.', charge: true },
                  { name: 'Dan B.', charge: false },
                ]}
                status="green"
                footerLabel="Fully staffed"
              />
            </div>
          )}

          {/* Cell B — overtime warning (yellow) */}
          {showB && (
            <div style={{ opacity: cellBOpacity, position: 'relative' }}>
              <ShiftCell
                label="Day Shift — 2 nurses"
                nurses={[
                  { name: 'Carol A.', charge: true },
                  { name: 'Dan B.', charge: false, otBadge: true },
                ]}
                status="yellow"
                footerLabel="Dan already at 36h this week"
              />
              <ViolationPopup
                type="warning"
                title="Overtime Risk"
                subtitle="36h threshold"
                body="Dan B. is at 36h — this shift adds OT cost."
                startFrame={150}
                position="below"
              />
            </div>
          )}

          {/* Cell C — missing charge nurse (red) */}
          {showC && (
            <div style={{ opacity: cellCOpacity, position: 'relative' }}>
              <ShiftCell
                label="Day Shift — 1 nurse"
                nurses={[{ name: 'Emma C.', charge: false }]}
                status="red"
                footerLabel="Charge nurse required"
              />
              <ViolationPopup
                type="error"
                title="Rule Violation"
                subtitle="Charge Nurse Required"
                body="This shift requires a designated charge nurse."
                startFrame={60}
                position="below"
              />
            </div>
          )}
        </div>
      </div>
    </FeatureLayout>
  );
};
