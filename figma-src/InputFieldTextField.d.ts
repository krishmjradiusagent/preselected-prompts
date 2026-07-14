import * as React from 'react';
export interface InputFieldTextFieldProps {
  className?: string;
  style?: React.CSSProperties;
  showHelperText?: boolean;
  showLabel?: boolean;
  type?: "boxed";
  showCounter?: boolean;
  wordCounter?: string;
  placeholderText?: string;
  label?: string;
  state?: "default";
  showPlaceholder?: boolean;
  destructive?: "no";
  helperText?: string;
}
export declare const InputFieldTextField: React.FC<InputFieldTextFieldProps>;
export default InputFieldTextField;
