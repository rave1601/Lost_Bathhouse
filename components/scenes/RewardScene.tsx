import { ArrowRight, Sparkles, Ticket } from "lucide-react";
import { SootlingArtwork } from "@/components/scenes/SootlingArtwork";
import type { SceneProps } from "./sceneTypes";

export function RewardScene({ visitor, onVisitorUpdate, onContinue }: SceneProps) {
  return (
    <section className="reward-scene" role="region" aria-labelledby="reward-title" data-story-scene tabIndex={-1}>
      <div className="reward-atmosphere" aria-hidden="true">
        <span className="reward-moon" /><span className="reward-hill hill-far" /><span className="reward-hill hill-near" />
        <span className="reward-lantern-glow" /><span className="reward-particle-cloud" />
      </div>

      <header className="reward-heading">
        <p><Sparkles size={15} aria-hidden="true" /> A small reward for a very big scrub</p>
        <h1 id="reward-title">One ticket home.</h1>
      </header>

      <div className="reward-sootling" aria-hidden="false">
        <SootlingArtwork clean />
        <span className="reward-sootling-sparkle sparkle-a" aria-hidden="true">✦</span>
        <span className="reward-sootling-sparkle sparkle-b" aria-hidden="true">✧</span>
      </div>

      <p className="reward-message"><span className="reward-speaker">The Sootling</span>“Eep! One ticket, straight home. I made sure it doesn’t expire.”</p>

      <article className="return-ticket" aria-label={`Magical return ticket from the Lost Bathhouse to home for ${visitor.name}`}>
        <div className="ticket-inner-border" aria-hidden="true" />
        <header className="ticket-heading">
          <span className="ticket-number">PASSAGE No. 008 · AFTER DUSK</span>
          <div className="ticket-title-row"><Ticket size={20} aria-hidden="true" /><h2>Return Passage</h2><Ticket size={20} aria-hidden="true" /></div>
          <p>Issued by the Spirit District Railway</p>
        </header>

        <div className="ticket-route">
          <div className="ticket-stop"><span>FROM:</span><strong>THE LOST BATHHOUSE</strong></div>
          <span className="ticket-route-line" aria-hidden="true"><i /></span>
          <div className="ticket-stop ticket-destination"><span>TO:</span><strong>HOME</strong></div>
        </div>

        <div className="ticket-perforation" aria-hidden="true"><span /><i /><span /></div>

        <div className="ticket-bearer">
          <span>BEARER</span>
          <strong>{visitor.name}</strong>
          <small>One journey · No return required</small>
        </div>

        <div className="ticket-seal" aria-hidden="true"><span>湯</span><small>PAID</small></div>
        <footer className="ticket-footer"><span>VALID UNTIL THE LAST LANTERN FADES</span><span>✦ ✦ ✦</span></footer>
      </article>

      <button className="board-train-button" type="button" onClick={() => { onVisitorUpdate({ bathhousePass: true }); onContinue(); }}>
        Board the train<ArrowRight size={18} aria-hidden="true" />
      </button>

      <div className="reward-caption" aria-hidden="true"><span>03</span><i /> A fare well earned</div>
    </section>
  );
}
