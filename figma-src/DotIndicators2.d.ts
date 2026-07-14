import * as React from 'react';
export interface DotIndicators2Props {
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
export declare const DotIndicators2: React.FC<DotIndicators2Props>;
export default DotIndicators2;
