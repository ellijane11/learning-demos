import React from "react";
import { Composition, Folder, Still } from "remotion";
import { INTRO, OUTRO, SCENE, TOTAL } from "./lessons";
import { Trailer } from "./Trailer";
import { Intro } from "./Intro";
import { QuestionScene } from "./QuestionScene";
import { Outro } from "./Outro";

const size = { width: 1280, height: 720, fps: 30 };

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="Trailer-Scenes">
      <Composition id="Intro" component={Intro} durationInFrames={INTRO} {...size} />
      <Composition id="Question" component={QuestionScene} durationInFrames={SCENE} defaultProps={{ index: 0 }} {...size} />
      <Composition id="Outro" component={Outro} durationInFrames={OUTRO} {...size} />
    </Folder>
    <Composition id="Trailer" component={Trailer} durationInFrames={TOTAL} {...size} />
    <Still id="Poster" component={Outro} width={1280} height={720} />
  </>
);
