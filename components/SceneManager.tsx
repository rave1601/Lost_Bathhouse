"use client";

import { useEffect, useRef, useState } from "react";
import type { SceneId, VisitorState } from "@/types/story";
import { INITIAL_VISITOR_STATE } from "@/types/story";
import { ArrivalScene } from "@/components/scenes/ArrivalScene";
import { ContractScene } from "@/components/scenes/ContractScene";
import { SpiritIntroduction } from "@/components/scenes/SpiritIntroduction";
import { CleaningGame } from "@/components/scenes/CleaningGame";
import { RewardScene } from "@/components/scenes/RewardScene";
import { TrainTransition } from "@/components/scenes/TrainTransition";
import { PersistentControls } from "@/components/ui/PersistentControls";

export function SceneManager() {
  const [scene, setScene] = useState<SceneId>("arrival");
  const [visitor, setVisitor] = useState<VisitorState>(INITIAL_VISITOR_STATE);
  const previousScene = useRef<SceneId>("arrival");
  const storyRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (previousScene.current !== scene) {
      storyRef.current?.querySelector<HTMLElement>("[data-story-scene]")?.focus();
      previousScene.current = scene;
    }
  }, [scene]);

  function updateVisitor(update: Partial<VisitorState>) {
    setVisitor((current) => ({ ...current, ...update }));
  }

  return (
    <main className="bathhouse-shell arrival-shell" ref={storyRef} aria-label="The Lost Bathhouse story">
      <PersistentControls />
      {scene === "arrival" && <ArrivalScene onReadContract={() => setScene("contract")} />}
      {scene === "contract" && (
        <ContractScene
          visitor={visitor}
          onVisitorUpdate={updateVisitor}
          onContinue={() => setScene("spirit-introduction")}
        />
      )}
      {scene === "spirit-introduction" && <SpiritIntroduction onContinue={() => setScene("cleaning-game")} />}
      {scene === "cleaning-game" && (
        <CleaningGame
          visitor={visitor}
          onContinue={() => { updateVisitor({ cleaningComplete: true }); setScene("reward"); }}
        />
      )}
      {scene === "reward" && (
        <RewardScene
          visitor={visitor}
          onVisitorUpdate={updateVisitor}
          onContinue={() => setScene("train-transition")}
        />
      )}
      {scene === "train-transition" && <TrainTransition visitor={visitor} />}
    </main>
  );
}
