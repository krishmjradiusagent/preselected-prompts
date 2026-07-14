import { Button8 } from './Button8.jsx';
import { MediaIconUnfilledCloudUpload } from './MediaIconUnfilledCloudUpload.jsx';
import { MediaIconUnfilledUpload2 } from './MediaIconUnfilledUpload2.jsx';

// figma node: 94:465 File Upload / Prompts (1 variants)
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "type=" + __venc(p.type) + '|' + "state=" + __venc(p.state);

export function FileUploadPrompts(_p = {}) {
  const props = { ..._p, promptTitle1: _p.promptTitle1 ?? "Upload a file or drag and drop", promptTitle3: _p.promptTitle3 ?? "Drag and drop a file to upload", promptTitle2: _p.promptTitle2 ?? "Browse files to upload", showPromptDescription: _p.showPromptDescription ?? true, description: _p.description ?? "PNG, JPG, GIF up to 5MB", type: _p.type ?? "drag or browse", showLeadingIcon: _p.showLeadingIcon ?? true, state: _p.state ?? "default" };
  const __body0 = () => (
    <div className={props.className} style={{
      width: 320,
      borderRadius: 8,
      backgroundColor: "rgb(255,255,255)",
      outline: "1.500px dashed rgb(229,231,235)",
      outlineOffset: "-1.500px",
      display: "flex",
      flexDirection: "column",
      gap: 32,
      padding: "20px 20px 20px 20px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        gap: 20,
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "nowrap",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        {props.showLeadingIcon && (
        <div style={{
            position: "relative",
            width: 70,
            height: 70,
            flexShrink: 0,
          }}>{props.leadingIcon ?? <MediaIconUnfilledCloudUpload style={{ transform: "scale(3.500, 3.500)", transformOrigin: "0 0" }} />}</div>
        )}
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          gap: 8,
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>
          <span style={{
            position: "relative",
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
            fontWeight: 600,
            fontSize: 16,
            textAlign: "center",
            lineHeight: "18px",
            color: "rgb(90,95,242)",
            flexShrink: 0,
            alignSelf: "stretch",
          }}>{props.promptTitle3}</span>
          {props.showPromptDescription && (
          <span style={{
            position: "relative",
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
            fontWeight: 400,
            fontSize: 14,
            textAlign: "center",
            lineHeight: "16px",
            color: "rgb(107,114,128)",
            flexShrink: 0,
            alignSelf: "stretch",
          }}>{props.description}</span>
          )}
        </div>
      </div>
      <span style={{
        position: "relative",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 600,
        fontSize: 14,
        textAlign: "justify",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(0,0,0)",
        flexShrink: 0,
      }}>{props.text1 ?? "OR"}</span>
      <Button8
        style={{
          position: "relative",
          width: 117,
          height: 36,
          flexShrink: 0,
        }}
        iconRight={false}
        iconLeft={false}
        buttonText={"Browse Files"}
        leftIcon={<MediaIconUnfilledUpload2 />}
        size={"md"}
        type={"primary"}
        destructive={"no"}
        state={"default"}
      />
    </div>
  );
  const __impls = {
    // figma: Type=Drag or Browse, State=Default
    "type=drag or browse|state=default": __body0,
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
export default FileUploadPrompts;
