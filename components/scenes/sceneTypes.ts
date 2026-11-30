import type { VisitorState } from "@/types/story";

export type SceneProps = {
  visitor: VisitorState;
  onVisitorUpdate: (update: Partial<VisitorState>) => void;
  onContinue: () => void;
};
