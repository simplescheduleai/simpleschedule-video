import { Composition } from 'remotion';
import { CahDemo } from './CahDemo';

export const Root: React.FC = () => {
  return (
    <Composition
      id="CahDemo"
      component={CahDemo}
      durationInFrames={2220}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
