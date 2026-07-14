import * as React from 'react';
export interface WebProps {
  className?: string;
  style?: React.CSSProperties;
  assignTo?: "assign to — only me";
  /** Text content; defaults to "Assign to". */
  text1?: string;
  /** Text content; defaults to "*". */
  text2?: string;
  /** Text content; defaults to "Only Me". */
  text3?: string;
  /** Text content; defaults to "All Agents". */
  text4?: string;
}
export declare const Web: React.FC<WebProps>;
export default Web;
