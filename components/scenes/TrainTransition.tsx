"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import type { VisitorState } from "@/types/story";

export function TrainTransition({ visitor }: { visitor: VisitorState }) {
  const router = useRouter();
  const [reducedMotion, setReducedMotion] = useState(false);
  const timerRef = useRef<number | null>(null);
  const journeyDuration = reducedMotion ? 600 : 4000;

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(motionQuery.matches);
    updatePreference();
    motionQuery.addEventListener("change", updatePreference);
    return () => motionQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    timerRef.current = window.setTimeout(() => router.replace("/"), journeyDuration);
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = null;
    };
  }, [journeyDuration, router]);

  function skipJourney() {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    router.replace("/");
  }

  return (
    <section className={`train-journey-scene${reducedMotion ? " reduced-journey" : ""}`} role="region" aria-label="Magical train journey home" data-story-scene tabIndex={-1} style={{ "--journey-duration": `${journeyDuration}ms` } as CSSProperties}>
      <div className="journey-night-sky" aria-hidden="true">
        <span className="journey-moon" />
        <span className="journey-star star-one" /><span className="journey-star star-two" /><span className="journey-star star-three" /><span className="journey-star star-four" />
        <span className="journey-mountain mountain-far" /><span className="journey-mountain mountain-mid" /><span className="journey-mountain mountain-near" />
        <div className="passing-lanterns"><i /><i /><i /><i /><i /></div>
        <div className="journey-ground" />
        <div className="journey-rails"><i /><i /><span /></div>
        <div className="train-carriage">
          <div className="train-smoke"><i /><i /><i /></div>
          <div className="train-engine">
            <span className="train-headlamp" />
            <div className="train-roof" />
            <div className="train-body">
              <span className="train-window" /><span className="train-window" /><span className="train-window" /><span className="train-window" />
              <span className="train-door" />
            </div>
            <div className="train-underframe" />
            <div className="train-wheels"><i /><i /><i /><i /></div>
            <div className="train-cowcatcher" />
          </div>
        </div>
        <div className="journey-fog fog-back" /><div className="journey-fog fog-front" />
        <div className="journey-grain" />
      </div>

      <div className="journey-letterbox" aria-hidden="true" />
      <div className="journey-copy">
        <p>The last train · One safe passage</p>
        <h1>Homeward, {visitor.name}.</h1>
        <span className="journey-copy-rule" />
        <p className="journey-subline">The lanterns drift by. The night opens ahead.</p>
      </div>
      <button className="journey-skip" type="button" onClick={skipJourney}>
        Skip journey<ArrowUpRight size={16} aria-hidden="true" />
      </button>
      <div className="journey-timeline" aria-hidden="true"><span /></div>
      <p className="sr-only" aria-live="polite">The train is travelling home. The journey will end at the homepage.</p>
    </section>
  );
}
