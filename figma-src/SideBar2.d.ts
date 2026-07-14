import * as React from 'react';
export interface SideBar2Props {
  className?: string;
  style?: React.CSSProperties;
  property1?: "new| collapsed" | "new| expanded" | "old";
  /** Text content; defaults to "Team name". */
  text1?: string;
  /** Text content; defaults to "Rise Group". */
  text2?: string;
  /** Text content; defaults to "Transaction Management". */
  text3?: string;
  /** Text content; defaults to "My Active Clients". */
  text4?: string;
  /** Swappable nested instance; defaults to the design's. */
  icon1?: React.ReactNode;
  /** Swappable nested instance; defaults to the design's. */
  icon2?: React.ReactNode;
  /** Swappable nested instance; defaults to the design's. */
  icon3?: React.ReactNode;
  /** Swappable nested instance; defaults to the design's. */
  icon4?: React.ReactNode;
}
export declare const SideBar2: React.FC<SideBar2Props>;
export default SideBar2;
