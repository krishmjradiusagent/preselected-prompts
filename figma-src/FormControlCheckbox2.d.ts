import * as React from 'react';
export interface FormControlCheckbox2Props {
  className?: string;
  style?: React.CSSProperties;
  shape?: "rounded" | "circle" | "square";
  state?: "default" | "hovered" | "pressed" | "disabled";
  indeterminate?: boolean;
  check?: boolean;
  /** Swappable nested instance; defaults to the design's. */
  icon1?: React.ReactNode;
}
export declare const FormControlCheckbox2: React.FC<FormControlCheckbox2Props>;
export default FormControlCheckbox2;
