import * as React from 'react';
export interface DotIndicators3Props {
  className?: string;
  style?: React.CSSProperties;
  text?: string;
  type?: "primary" | "online" | "offline" | "away" | "notify" | "icon" | "badge";
  flags?: React.ReactNode;
  number?: boolean;
  size?: "huge" | "2xl" | "xl" | "lg" | "md" | "sm" | "xs";
  icon?: React.ReactNode;
  badges?: React.ReactNode;
  /** Swappable nested instance; defaults to the design's. */
  icon1?: React.ReactNode;
  /** Swappable nested instance; defaults to the design's. */
  icon2?: React.ReactNode;
}
export declare const DotIndicators3: React.FC<DotIndicators3Props>;
export default DotIndicators3;
