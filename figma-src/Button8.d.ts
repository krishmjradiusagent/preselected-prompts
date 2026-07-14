import * as React from 'react';
export interface Button8Props {
  className?: string;
  style?: React.CSSProperties;
  size?: "md";
  buttonText?: string;
  iconLeft?: boolean;
  type?: "primary" | "tertiary";
  leftIcon?: React.ReactNode;
  iconRight?: boolean;
  destructive?: "no";
  rightIcon?: React.ReactNode;
  state?: "default";
}
export declare const Button8: React.FC<Button8Props>;
export default Button8;
