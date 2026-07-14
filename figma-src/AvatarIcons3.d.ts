import * as React from 'react';
export interface AvatarIcons3Props {
  className?: string;
  style?: React.CSSProperties;
  type?: "image" | "initials" | "placeholder";
  size?: "xxxlarge (96px)" | "xxlarge (64px)" | "xlarge (56px)" | "large (48px)" | "medium (40px)" | "small (32px)" | "xsmall (24px)";
  action?: "none" | "verified" | "notify" | "company";
  status?: "default" | "online" | "offline";
  /** Swappable nested instance; defaults to the design's. */
  icon1?: React.ReactNode;
  /** Swappable nested instance; defaults to the design's. */
  icon2?: React.ReactNode;
}
export declare const AvatarIcons3: React.FC<AvatarIcons3Props>;
export default AvatarIcons3;
