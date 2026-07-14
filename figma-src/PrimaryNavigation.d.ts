import * as React from 'react';
export interface PrimaryNavigationProps {
  className?: string;
  style?: React.CSSProperties;
  state?: "non premium" | "logged out" | "no links" | "agent logged in" | "network logged in" | "team member logged in";
  /** Text content; defaults to "Vanessa Brown". */
  text1?: string;
  /** Text content; defaults to "For Individuals". */
  text2?: string;
  /** Text content; defaults to "Log In". */
  text3?: string;
  /** Swappable nested instance; defaults to the design's. */
  icon1?: React.ReactNode;
  /** Swappable nested instance; defaults to the design's. */
  icon2?: React.ReactNode;
}
export declare const PrimaryNavigation: React.FC<PrimaryNavigationProps>;
export default PrimaryNavigation;
