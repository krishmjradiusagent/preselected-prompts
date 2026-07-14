import * as React from 'react';
export interface Badge8Props {
  className?: string;
  style?: React.CSSProperties;
  label?: string;
  showIconLeft?: boolean;
  number?: string;
  iconLeft?: React.ReactNode;
  shape?: "pill";
  state?: "default";
  iconRight?: React.ReactNode;
  size?: "lg" | "md" | "sm";
  showIconRight?: boolean;
  style2?: "filled" | "accent" | "outlined";
  type?: "primary" | "neutral";
}
export declare const Badge8: React.FC<Badge8Props>;
export default Badge8;
