export type SceneId =
  | "arrival"
  | "witch-dialogue"
  | "contract"
  | "spirit-introduction"
  | "cleaning-game"
  | "reward"
  | "train-transition";

export type VisitorState = {
  name: string;
  contractSigned: boolean;
  cleaningComplete: boolean;
  bathhousePass: boolean;
};

export const INITIAL_VISITOR_STATE: VisitorState = {
  name: "Guest",
  contractSigned: false,
  cleaningComplete: false,
  bathhousePass: false,
};

export const SCENE_ORDER: SceneId[] = [
  "arrival",
  "witch-dialogue",
  "contract",
  "spirit-introduction",
  "cleaning-game",
  "reward",
  "train-transition",
];
