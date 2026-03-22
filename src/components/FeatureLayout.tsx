import { AbsoluteFill } from 'remotion';

type Props = {
  featureNumber: string;
  featureName: string;
  tagline: string;
  children: React.ReactNode;
};

export const FeatureLayout: React.FC<Props> = ({ featureNumber, featureName, tagline, children }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#f5f4f0',
        display: 'flex',
        flexDirection: 'row',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      {/* Left panel */}
      <div
        style={{
          width: 640,
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingLeft: 80,
          paddingRight: 60,
        }}
      >
        <div
          style={{
            fontSize: 18,
            fontWeight: 400,
            color: '#888888',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          {featureNumber}
        </div>
        <div
          style={{
            fontSize: 68,
            fontWeight: 700,
            color: '#111111',
            lineHeight: 1.1,
            marginTop: 16,
          }}
        >
          {featureName}
        </div>
        <div
          style={{
            fontSize: 26,
            fontWeight: 400,
            color: '#888888',
            marginTop: 20,
            maxWidth: 480,
            lineHeight: 1.4,
          }}
        >
          {tagline}
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          width: 1,
          backgroundColor: '#e5e4e0',
          flexShrink: 0,
          alignSelf: 'stretch',
        }}
      />

      {/* Right panel */}
      <div
        style={{
          flex: 1,
          padding: 60,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
