import * as React from 'react';
export interface NavItemsProps {
  className?: string;
  style?: React.CSSProperties;
  property1?: "default";
  /** Text content; defaults to "Our Community". */
  text1?: string;
  /** Text content; defaults to "Our Agents". */
  text2?: string;
  /** Text content; defaults to "Academy". */
  text3?: string;
}
export declare const NavItems: React.FC<NavItemsProps>;
export default NavItems;
