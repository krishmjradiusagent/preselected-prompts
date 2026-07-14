import * as React from 'react';
export interface NavDropdownItemProps {
  className?: string;
  style?: React.CSSProperties;
  state?: "active" | "default";
  /** Text content; defaults to "Radius Realty". */
  text1?: string;
  /** Swappable nested instance; defaults to the design's. */
  icon1?: React.ReactNode;
}
export declare const NavDropdownItem: React.FC<NavDropdownItemProps>;
export default NavDropdownItem;
