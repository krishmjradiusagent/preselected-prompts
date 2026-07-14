import * as React from 'react';
export interface AvatarBase3Props {
  className?: string;
  style?: React.CSSProperties;
  shape?: "circle" | "rounded" | "square";
  contentType?: "image" | "initials" | "placeholder";
  size?: "xxxl (96px)" | "xxlarge (64px)" | "xlarge (56px)" | "large (48px)" | "medium (40px)" | "xsmall (32px)" | "small (24px)";
  /** Text content; defaults to "SF". */
  text1?: string;
  /** Swappable nested instance; defaults to the design's. */
  icon1?: React.ReactNode;
}
export declare const AvatarBase3: React.FC<AvatarBase3Props>;
export default AvatarBase3;
