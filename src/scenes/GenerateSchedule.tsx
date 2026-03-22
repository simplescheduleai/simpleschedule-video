import { interpolate, useCurrentFrame } from 'remotion';
import { colors } from '../components/colors';
import { FeatureLayout } from '../components/FeatureLayout';
import { ScheduleGridSVG } from '../components/illustrations/ScheduleGridSVG';

// Banner appears once all columns filled (frame >= 270)
const BANNER_FRAME = 290;

export const GenerateSchedule: React.FC = () => {
  const frame = useCurrentFrame();

  // Button pulse at frames 30-60
  const buttonScale = interpolate(frame, [30, 40, 50, 60], [1, 1.08, 1.04, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const buttonFill = frame >= 30 && frame < 60;

  const bannerOpacity = interpolate(frame, [BANNER_FRAME, BANNER_FRAME + 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const showBanner = frame >= BANNER_FRAME;

  // "Checking rules..." counter during fill phase
  const rulesChecked = frame < 60 ? 0 : Math.min(21, Math.floor(((frame - 60) / 370) * 21));
  const showRules = frame >= 60 && frame < BANNER_FRAME;

  return (
    <FeatureLayout
      featureNumber="01"
      featureName="Generate Schedule"
      tagline="One click. 18 nurses. Fully scheduled."
    >
      {/* Right panel card */}
      <div
        style={{
          width: '100%',
          height: 900,
          backgroundColor: '#ffffff',
          borderRadius: 20,
          border: '1px solid #e5e4e0',
          boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Card header */}
        <div
          style={{
            padding: '28px 36px 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 700, color: '#111', fontFamily: 'Inter, system-ui, sans-serif' }}>
            ICU Schedule — Week of Mar 2
          </div>

          {/* Generate button */}
          {!showBanner && (
            <div
              style={{
                transform: `scale(${buttonScale})`,
                backgroundColor: buttonFill ? colors.accent : 'transparent',
                border: `2px solid ${colors.accent}`,
                color: buttonFill ? '#ffffff' : colors.accent,
                borderRadius: 10,
                padding: '10px 28px',
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              {frame >= 30 ? 'Generating...' : 'Generate Schedule'}
            </div>
          )}

          {/* Banner */}
          {showBanner && (
            <div
              style={{
                opacity: bannerOpacity,
                backgroundColor: colors.green.bg,
                border: `2px solid ${colors.green.border}`,
                borderRadius: 10,
                padding: '10px 28px',
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 18,
                fontWeight: 700,
                color: colors.green.text,
              }}
            >
              108 shifts filled / 0 violations / 18 nurses
            </div>
          )}
        </div>

        {/* Rule counter */}
        {showRules && (
          <div style={{ padding: '10px 36px 0', fontFamily: 'Inter, system-ui, sans-serif', fontSize: 18, color: '#888', fontWeight: 400 }}>
            Checking {rulesChecked} of 21 rules...
          </div>
        )}

        {/* Schedule grid */}
        <div style={{ flex: 1, padding: '20px 36px 20px' }}>
          <ScheduleGridSVG frame={frame} />
        </div>


      </div>
    </FeatureLayout>
  );
};
