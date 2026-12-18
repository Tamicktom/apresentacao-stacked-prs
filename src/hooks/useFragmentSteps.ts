//* Libraries imports
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { RefObject } from "react";
import { useReveal } from "@revealjs/react";

export type UseFragmentStepsResult<TStep extends number = number> = {
  step: TStep;
  goToStep: (targetStep: TStep) => void;
  reset: () => void;
  fragmentContainerRef: RefObject<HTMLSpanElement | null>;
  fragmentIndices: readonly number[];
};

function readStepFromContainer(container: HTMLElement | null, maxStep: number): number {
  if (!container) {
    return 0;
  }

  let highestVisible = -1;
  const children = container.children;

  for (let i = 0; i < children.length; i += 1) {
    const element = children[i];
    if (!element.classList.contains("visible")) {
      continue;
    }

    const rawIndex = element.getAttribute("data-fragment-index");
    const parsed = rawIndex !== null ? Number.parseInt(rawIndex, 10) : i;
    const index = Number.isNaN(parsed) ? i : parsed;

    if (index > highestVisible) {
      highestVisible = index;
    }
  }

  return Math.max(0, Math.min(maxStep, highestVisible + 1));
}

/**
 * Syncs a linear simulator step (0..maxStep) with Reveal.js fragments inside the slide.
 * Render `fragmentIndices` as invisible `<span className="fragment" data-fragment-index={index} />`
 * elements inside a wrapper attached to `fragmentContainerRef`.
 */
export function useFragmentSteps<TStep extends number = number>(
  maxStep: TStep,
): UseFragmentStepsResult<TStep> {
  const deck = useReveal();
  const fragmentContainerRef = useRef<HTMLSpanElement>(null);
  const [step, setStep] = useState<TStep>(0 as TStep);

  const fragmentIndices = useMemo(
    () => Array.from({ length: maxStep }, (_, index) => index),
    [maxStep],
  );

  const syncFromDom = useCallback(() => {
    const nextStep = readStepFromContainer(fragmentContainerRef.current, maxStep) as TStep;
    setStep(nextStep);
  }, [maxStep]);

  useEffect(() => {
    if (!deck) {
      return;
    }

    const slideElement = fragmentContainerRef.current?.closest("section") ?? null;
    if (slideElement && typeof deck.syncFragments === "function") {
      deck.syncFragments(slideElement);
    }

    syncFromDom();

    deck.on("fragmentshown", syncFromDom);
    deck.on("fragmenthidden", syncFromDom);
    deck.on("slidechanged", syncFromDom);
    deck.on("overviewshown", syncFromDom);
    deck.on("overviewhidden", syncFromDom);

    return () => {
      deck.off("fragmentshown", syncFromDom);
      deck.off("fragmenthidden", syncFromDom);
      deck.off("slidechanged", syncFromDom);
      deck.off("overviewshown", syncFromDom);
      deck.off("overviewhidden", syncFromDom);
    };
  }, [deck, syncFromDom]);

  const goToStep = useCallback(
    (targetStep: TStep) => {
      const clamped = Math.max(0, Math.min(maxStep, targetStep)) as TStep;
      const slideElement = fragmentContainerRef.current?.closest("section") ?? null;

      if (
        deck &&
        slideElement &&
        deck.getCurrentSlide() === slideElement &&
        deck.getConfig().fragments !== false
      ) {
        deck.navigateFragment(clamped - 1);
        syncFromDom();
        return;
      }

      setStep(clamped);
    },
    [deck, maxStep, syncFromDom],
  );

  const reset = useCallback(() => {
    goToStep(0 as TStep);
  }, [goToStep]);

  return {
    step,
    goToStep,
    reset,
    fragmentContainerRef,
    fragmentIndices,
  };
}
