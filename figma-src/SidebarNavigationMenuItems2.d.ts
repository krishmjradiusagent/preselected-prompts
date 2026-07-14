import * as React from 'react';
export interface SidebarNavigationMenuItems2Props {
  className?: string;
  style?: React.CSSProperties;
  showIndicator?: boolean;
  showLeadingIcon?: boolean;
  type?: "main" | "sub";
  leadingIcon?: React.ReactNode;
  rest?: "default" | "hovered" | "active";
  showBadge?: boolean;
  label?: string;
  size?: "lg" | "md" | "sm";
  showRightContent?: boolean;
  showTrailingIcon?: boolean;
  trailingIcon?: React.ReactNode;
  /** Swappable nested instance; defaults to the design's. */
  icon1?: React.ReactNode;
  /** Swappable nested instance; defaults to the design's. */
  icon2?: React.ReactNode;
}
export declare const SidebarNavigationMenuItems2: React.FC<SidebarNavigationMenuItems2Props>;
export default SidebarNavigationMenuItems2;
