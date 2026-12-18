//* Libraries imports
import { Deck } from "@revealjs/react";
import RevealNotes from "reveal.js/plugin/notes";
import type { ComponentProps } from "react";

//* Components imports
import { RepoHeader } from "./components/RepoHeader";
import { SlideCover } from "./components/slides/SlideCover";
import { SlideMonolithicProblem } from "./components/slides/SlideMonolithicProblem";
import { SlideAlternatives } from "./components/slides/SlideAlternatives";
import { SlideWhatAreStackedPRs } from "./components/slides/SlideWhatAreStackedPRs";
import { SlideHowToSlice } from "./components/slides/SlideHowToSlice";
import { SlideBuildStackSim } from "./components/slides/SlideBuildStackSim";
import { SlideCascadeRebase } from "./components/slides/SlideCascadeRebase";
import { SlideCascadeRebaseSim } from "./components/slides/SlideCascadeRebaseSim";
import { SlideCodeReview } from "./components/slides/SlideCodeReview";
import { SlideReviewerSim } from "./components/slides/SlideReviewerSim";
import { SlideMergeStrategy } from "./components/slides/SlideMergeStrategy";
import { SlideMergeSim } from "./components/slides/SlideMergeSim";
import { SlideNativeStacks } from "./components/slides/SlideNativeStacks";
import { SlideManualVsNative } from "./components/slides/SlideManualVsNative";
import { SlideEcosystem } from "./components/slides/SlideEcosystem";
import { SlideCardsToStacks } from "./components/slides/SlideCardsToStacks";
import { SlideWhenNotToStack } from "./components/slides/SlideWhenNotToStack";
import { SlideClosing } from "./components/slides/SlideClosing";
import { SlideExampleStack } from "./components/slides/SlideExampleStack";

const REVEAL_CONFIG: ComponentProps<typeof Deck>["config"] = {
  width: 1280,
  height: 720,
  margin: 0.04,
  minScale: 0.2,
  maxScale: 2.0,
  hash: false,
  history: false,
  controls: true,
  progress: true,
  slideNumber: "c/t",
  center: true,
  transition: "slide",
  keyboard: true,
  overview: true,
  touch: true,
};

export function App() {
  return (
    <>
      <RepoHeader />
      <Deck config={REVEAL_CONFIG} plugins={[RevealNotes]}>
        <SlideCover />
        <SlideMonolithicProblem />
        <SlideAlternatives />
        <SlideWhatAreStackedPRs />
        <SlideHowToSlice />
        <SlideBuildStackSim />
        <SlideCascadeRebase />
        <SlideCascadeRebaseSim />
        <SlideCodeReview />
        <SlideReviewerSim />
        <SlideMergeStrategy />
        <SlideMergeSim />
        <SlideNativeStacks />
        <SlideManualVsNative />
        <SlideEcosystem />
        <SlideCardsToStacks />
        <SlideWhenNotToStack />
        <SlideClosing />
        <SlideExampleStack />
      </Deck>
    </>
  );
}
