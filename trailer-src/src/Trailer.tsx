import React from "react";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { FADE, INTRO, LESSONS, OUTRO, SCENE } from "./lessons";
import { Intro } from "./Intro";
import { QuestionScene } from "./QuestionScene";
import { Outro } from "./Outro";

const DIRS = ["from-right", "from-bottom", "from-left", "from-top"] as const;
const timing = () => springTiming({ config: { damping: 200 }, durationInFrames: FADE });

export const Trailer: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Intro" durationInFrames={INTRO}>
      <Intro />
    </TransitionSeries.Sequence>
    {LESSONS.map((L, i) => (
      <React.Fragment key={L.slug}>
        {i % 3 === 2 ? (
          <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={timing()} />
        ) : (
          <TransitionSeries.Transition presentation={slide({ direction: DIRS[i % 4] })} timing={timing()} />
        )}
        <TransitionSeries.Sequence name={L.title} durationInFrames={SCENE}>
          <QuestionScene index={i} />
        </TransitionSeries.Sequence>
      </React.Fragment>
    ))}
    <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={timing()} />
    <TransitionSeries.Sequence name="Outro" durationInFrames={OUTRO}>
      <Outro />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
