import * as React from 'react';
export interface FileUploadPromptsProps {
  className?: string;
  style?: React.CSSProperties;
  promptTitle1?: string;
  promptTitle3?: string;
  promptTitle2?: string;
  showPromptDescription?: boolean;
  description?: string;
  type?: "drag or browse";
  showLeadingIcon?: boolean;
  state?: "default";
  leadingIcon?: React.ReactNode;
  /** Text content; defaults to "OR". */
  text1?: string;
}
export declare const FileUploadPrompts: React.FC<FileUploadPromptsProps>;
export default FileUploadPrompts;
