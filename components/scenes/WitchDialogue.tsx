import { SceneFrame } from "./SceneFrame";
import type { SceneProps } from "./sceneTypes";

export function WitchDialogue({ visitor, onContinue }: SceneProps) {
  return <SceneFrame eyebrow="The bathhouse keeper" title="A name has a curious weight." onContinue={onContinue}>
    <p>“Welcome, {visitor.name}. The house has been expecting someone.”</p>
    <p className="scene-note">Dialogue choices will live here.</p>
  </SceneFrame>;
}
