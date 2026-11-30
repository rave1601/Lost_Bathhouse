import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

export function SceneFrame({
  eyebrow,
  title,
  children,
  onContinue,
  action = "Continue",
  showAction = true,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  onContinue?: () => void;
  action?: string;
  showAction?: boolean;
}) {
  return (
    <section className="scene-frame" aria-labelledby="scene-title">
      <div className="scene-art" aria-hidden="true">
        <div className="moon" />
        <div className="distant-ridge" />
        <div className="forest forest-far" />
        <div className="forest forest-near" />
        <div className="steam steam-one" /><div className="steam steam-two" />
        <div className="bathhouse">
          <div className="bathhouse-roof"><span /><span /><span /></div>
          <div className="bathhouse-body"><i /><i /><i /><i /></div>
          <div className="bathhouse-foundation" />
        </div>
        <div className="riverbank riverbank-far" />
        <div className="waterline" />
        <div className="riverbank riverbank-near" />
        <div className="spirit-figure"><span className="spirit-lantern" /></div>
        <div className="scene-vignette" />
      </div>
      <div className="scene-copy dialogue-panel">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id="scene-title">{title}</h1>
        <div className="scene-description">{children}</div>
        {showAction && onContinue && (
          <button className="primary-action" onClick={onContinue}>
            {action}<ArrowRight size={16} aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}
