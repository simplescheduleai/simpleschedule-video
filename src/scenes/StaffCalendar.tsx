import { interpolate, useCurrentFrame } from 'remotion';
import { FeatureLayout } from '../components/FeatureLayout';
import { NurseCalendarSVG } from '../components/illustrations/NurseCalendarSVG';

// Scene: 270 frames (9s)

export const StaffCalendar: React.FC = () => {
  const frame = useCurrentFrame();

  const statOpacity = interpolate(frame, [80, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const footerOpacity = interpolate(frame, [150, 170], [0, 1], {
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
    gap: 32,
  };

  const stats = ['32h this week', '1 weekend shift', 'Charge: Mon, Wed, Sat'];

  return (
    <FeatureLayout
      featureNumber="03"
      featureName="Staff Calendars"
      tagline="Every nurse. Their own view."
    >
      <div style={cardStyle}>
        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 36, fontWeight: 700, color: '#111' }}>Carol A.</span>
          <span
            style={{
              fontSize: 18,
              backgroundColor: '#dbeafe',
              color: '#1d4ed8',
              borderRadius: 6,
              padding: '4px 14px',
            }}
          >
            RN / Charge Nurse
          </span>
        </div>

        {/* Calendar SVG */}
        <div style={{ flex: 1, minHeight: 160 }}>
          <NurseCalendarSVG frame={frame} />
        </div>

        {/* Stat row */}
        <div style={{ opacity: statOpacity, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {stats.map((stat) => (
            <div
              key={stat}
              style={{
                fontSize: 22,
                fontWeight: 600,
                color: '#2563eb',
                backgroundColor: '#eff6ff',
                borderRadius: 8,
                padding: '8px 18px',
              }}
            >
              {stat}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            opacity: footerOpacity,
            fontSize: 22,
            fontWeight: 400,
            color: '#888',
            textAlign: 'center',
            marginTop: 16,
          }}
        >
          Published every Thursday. Automatically.
        </div>
      </div>
    </FeatureLayout>
  );
};
