import { TransitionSeries, springTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { Hook } from './scenes/Hook';
import { Intro } from './scenes/Intro';
import { ProblemStatement } from './scenes/ProblemStatement';
import { GenerateSchedule } from './scenes/GenerateSchedule';
import { RuleEnforcement } from './scenes/RuleEnforcement';
import { StaffCalendar } from './scenes/StaffCalendar';
import { CalloutCoverage } from './scenes/CalloutCoverage';
import { FairDistribution } from './scenes/FairDistribution';
import { Outro } from './scenes/Outro';

const transition = springTiming({
  config: { damping: 200, mass: 0.5, stiffness: 200, overshootClamping: true },
});

export const CahDemo: React.FC = () => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={90}>
        <Hook />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition presentation={fade()} timing={transition} />

      <TransitionSeries.Sequence durationInFrames={210}>
        <Intro />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition presentation={fade()} timing={transition} />

      <TransitionSeries.Sequence durationInFrames={180}>
        <ProblemStatement />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition presentation={fade()} timing={transition} />

      <TransitionSeries.Sequence durationInFrames={330}>
        <GenerateSchedule />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition presentation={fade()} timing={transition} />

      <TransitionSeries.Sequence durationInFrames={360}>
        <RuleEnforcement />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition presentation={fade()} timing={transition} />

      <TransitionSeries.Sequence durationInFrames={210}>
        <StaffCalendar />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition presentation={fade()} timing={transition} />

      <TransitionSeries.Sequence durationInFrames={360}>
        <CalloutCoverage />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition presentation={fade()} timing={transition} />

      <TransitionSeries.Sequence durationInFrames={210}>
        <FairDistribution />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition presentation={fade()} timing={transition} />

      <TransitionSeries.Sequence durationInFrames={270}>
        <Outro />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
