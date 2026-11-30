"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { ArrivalArtwork } from "@/components/scenes/ArrivalArtwork";

type VisitorChoice = "lost" | "where";
type DialogueStage = "opening" | "answer" | "question";

const openingLine = "How dare you enter my property?";

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(query.matches);
    updatePreference();
    query.addEventListener("change", updatePreference);
    return () => query.removeEventListener("change", updatePreference);
  }, []);

  return reducedMotion;
}

function useTypewriter(text: string) {
  const reducedMotion = usePrefersReducedMotion();
  const [frame, setFrame] = useState({ text: "", visibleCharacters: 0 });

  useEffect(() => {
    if (reducedMotion) return;

    let visibleCharacters = 0;
    const timer = window.setInterval(() => {
      visibleCharacters += 1;
      setFrame({ text, visibleCharacters });
      if (visibleCharacters >= text.length) window.clearInterval(timer);
    }, 27);

    return () => window.clearInterval(timer);
  }, [text, reducedMotion]);

  const visibleText = reducedMotion
    ? text
    : frame.text === text
      ? text.slice(0, frame.visibleCharacters)
      : "";
  return { visibleText, isComplete: reducedMotion || visibleText.length === text.length };
}

function answerFor(choice: VisitorChoice | null) {
  if (choice === "lost") {
    return "Lost? How carelessly tragic. The road behind you has vanished into the mist, and the road ahead belongs to me.";
  }
  return "You are standing in my bathhouse courtyard, under my roof, on my land. Do try to keep up.";
}

export function ArrivalScene({ onReadContract }: { onReadContract: () => void }) {
  const [stage, setStage] = useState<DialogueStage>("opening");
  const [choice, setChoice] = useState<VisitorChoice | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const line = stage === "opening"
    ? openingLine
    : stage === "answer"
      ? answerFor(choice)
        : "Nobody leaves without earning their way out. I offer temporary employment here in exchange for one return ticket.";
  const { visibleText, isComplete } = useTypewriter(line);

  useEffect(() => {
    if (stage !== "opening") panelRef.current?.focus();
  }, [stage]);

  function choose(answer: VisitorChoice) {
    setChoice(answer);
    setStage("answer");
  }

  return (
    <section className="arrival-scene" role="region" aria-label="Arrival at the lost bathhouse" data-story-scene tabIndex={-1}>
      <ArrivalArtwork />

      <div className="arrival-copy dialogue-panel" key={stage} ref={panelRef} tabIndex={-1}>
        <div className="witch-speaker">
          <span className="speaker-seal"><Sparkles size={16} aria-hidden="true" /></span>
          <span><strong>The Witch</strong><small>Proprietor. Obviously.</small></span>
          <span className="speaker-rule" aria-hidden="true" />
        </div>

        <p className="arrival-dialogue" aria-hidden="true">
          {visibleText}{!isComplete && <span className="type-cursor">▍</span>}
        </p>
        <p className="sr-only" aria-live="polite" aria-atomic="true">{line}</p>

        {stage === "opening" && isComplete && (
          <div className="arrival-choices" aria-label="Choose what to say">
            <button className="dialogue-choice" onClick={() => choose("lost")}>
              <span>I&apos;m lost. I want to go home.</span><ArrowRight size={17} aria-hidden="true" />
            </button>
            <button className="dialogue-choice" onClick={() => choose("where")}>
              <span>Where exactly am I?</span><ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        )}

        {stage === "answer" && isComplete && (
          <div className="arrival-actions">
            <button className="primary-action" onClick={() => setStage("question")}>
              Ask how to get home<ArrowRight size={16} aria-hidden="true" />
            </button>
            <button className="quiet-action" onClick={() => { setChoice(null); setStage("opening"); }}>
              Choose the other answer
            </button>
          </div>
        )}

        {stage === "question" && isComplete && (
          <div className="arrival-actions">
            <button className="primary-action" onClick={onReadContract}>
              Read the contract<ArrowRight size={16} aria-hidden="true" />
            </button>
            <p className="dialogue-aside">“It is a very fair arrangement,” the witch says, crossing her fingers.</p>
          </div>
        )}

      </div>

      <div className="arrival-caption" aria-hidden="true"><span>01</span><i />The threshold</div>
      <span className="arrival-scene-label" aria-hidden="true">A story beyond the path</span>
    </section>
  );
}
