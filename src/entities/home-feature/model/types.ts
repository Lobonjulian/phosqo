import type { IconType } from "react-icons";

export interface HomeFeature {
  readonly id: string;
  readonly icon: IconType;
  readonly title: string;
  readonly text: string;
}
