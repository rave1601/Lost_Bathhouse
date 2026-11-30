"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { CleaningRoomArtwork } from "@/components/scenes/CleaningRoomArtwork";
import { SootlingArtwork } from "@/components/scenes/SootlingArtwork";

export function SpiritIntroduction({ onContinue }: { onContinue: () => void }) {
  return (
    <section className="spirit-intro-scene" role="region" aria-labelledby="sootling-title" data-story-scene tabIndex={-1}>
      <CleaningRoomArtwork />
      <div className="sootling-stage">
        <SootlingArtwork />
        <span className="sootling-shadow" aria-hidden="true" />
      </div>

      <div className="spirit-dialogue dialogue-panel">
        <p className="spirit-scene-kicker"><Sparkles size={15} aria-hidden="true" /> House training · Task 01</p>
        <h1 id="sootling-title">The Sootling</h1>
        <p className="spirit-narrative">Your first task is simple. This little spirit has been rolling through the swamp.</p>
        <p className="spirit-instruction"><span className="instruction-mark" aria-hidden="true">✦</span> Clean it before the next train leaves.</p>
        <button className="primary-action" onClick={onContinue}>
          Continue<ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>

      <div className="spirit-scene-caption" aria-hidden="true"><span>02</span><i /> The washroom</div>
    </section>
  );
}
