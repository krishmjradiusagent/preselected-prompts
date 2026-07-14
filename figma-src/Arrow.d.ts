import * as React from 'react';
export interface ArrowProps {
  className?: string;
  style?: React.CSSProperties;
  direction?: "right" | "left" | "up" | "down";
  size?: "16" | "24" | "12";
}
export declare const Arrow: React.FC<ArrowProps>;
export default Arrow;
