import * as React from 'react';
export interface DropdownBaseItems2Props {
  className?: string;
  style?: React.CSSProperties;
  showLeadingIcon?: boolean;
  leadingIcon?: React.ReactNode;
  showAddOnText?: boolean;
  addOnText?: string;
  showTrailingIcon?: boolean;
  showRightContent?: boolean;
  type?: "avatar" | "color selector" | "text" | "text + icon" | "flag" | "title" | "search";
  trailingIcon?: React.ReactNode;
  state?: "default" | "hover";
  selection?: boolean;
  /** Text content; defaults to "Item 01". */
  text1?: string;
  /** Swappable nested instance; defaults to the design's. */
  icon1?: React.ReactNode;
  /** Swappable nested instance; defaults to the design's. */
  icon2?: React.ReactNode;
}
export declare const DropdownBaseItems2: React.FC<DropdownBaseItems2Props>;
export default DropdownBaseItems2;
