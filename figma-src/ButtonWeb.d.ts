import * as React from 'react';
export interface ButtonWebProps {
  className?: string;
  style?: React.CSSProperties;
  color?: "light" | "dark" | "outlined" | "outline" | "colored";
  state?: "default" | "hover" | "disabled" | "pressed";
  icon?: boolean;
  size?: "sm" | "md";
  /** Text content; defaults to "Button". */
  text1?: string;
  /** Swappable nested instance; defaults to the design's. */
  icon1?: React.ReactNode;
}
export declare const ButtonWeb: React.FC<ButtonWebProps>;
export default ButtonWeb;
