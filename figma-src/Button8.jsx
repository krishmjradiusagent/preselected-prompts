import { MediaIconUnfilledPlaceholder3 } from './MediaIconUnfilledPlaceholder3.jsx';

// figma node: 94:474 Button (2 variants)
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "size=" + __venc(p.size) + '|' + "type=" + __venc(p.type) + '|' + "destructive=" + __venc(p.destructive) + '|' + "state=" + __venc(p.state);

export function Button8(_p = {}) {
  const props = { ..._p, size: _p.size ?? "md", buttonText: _p.buttonText ?? "Button CTA", iconLeft: _p.iconLeft ?? true, type: _p.type ?? "primary", iconRight: _p.iconRight ?? true, destructive: _p.destructive ?? "no", state: _p.state ?? "default" };
  const __body0 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      borderRadius: 8,
      backgroundColor: "rgb(90,95,242)",
      boxShadow: "inset 0 0 0 1px rgb(90,95,242), 0px 1px 2px 0px rgba(16,24,40,0.04), 0px 1px 2px 0px rgba(16,24,40,0.04)",
      display: "flex",
      flexDirection: "row",
      gap: 6,
      padding: "10px 16px 10px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      {props.iconLeft && (
      <div style={{
          position: "relative",
          width: 20,
          flexShrink: 0,
          alignSelf: "stretch",
          height: "auto",
        }}>{props.leftIcon ?? <MediaIconUnfilledPlaceholder3 />}</div>
      )}
      <span style={{
        position: "relative",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 500,
        fontSize: 14,
        textAlign: "justify",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(255,255,255)",
        flexShrink: 0,
      }}>{props.buttonText}</span>
      {props.iconRight && (
      <div style={{
          position: "relative",
          width: 20,
          flexShrink: 0,
          alignSelf: "stretch",
          height: "auto",
        }}>{props.rightIcon ?? <MediaIconUnfilledPlaceholder3 />}</div>
      )}
    </div>
  );
  const __body1 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      overflow: "hidden",
      borderRadius: 8,
      backgroundColor: "rgb(255,255,255)",
      boxShadow: "inset 0 0 0 1px rgb(229,231,235), 0px 1px 2px 0px rgba(16,24,40,0.04), 0px 1px 2px 0px rgba(16,24,40,0.04)",
      display: "flex",
      flexDirection: "row",
      gap: 8,
      padding: "10px 16px 10px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      {props.iconLeft && (
      <div style={{
          position: "relative",
          width: 20,
          flexShrink: 0,
          alignSelf: "stretch",
          height: "auto",
        }}>{props.leftIcon ?? <MediaIconUnfilledPlaceholder3 />}</div>
      )}
      <span style={{
        position: "relative",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 500,
        fontSize: 14,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(55,65,81)",
        flexShrink: 0,
      }}>{props.buttonText}</span>
      {props.iconRight && (
      <div style={{
          position: "relative",
          width: 20,
          flexShrink: 0,
          alignSelf: "stretch",
          height: "auto",
        }}>{props.rightIcon ?? <MediaIconUnfilledPlaceholder3 />}</div>
      )}
    </div>
  );
  const __impls = {
    // figma: Size=Medium, Type=Primary, State=Default, Destructive=No
    "size=md|type=primary|destructive=no|state=default": __body0,
    // figma: Size=Medium, Type=Tertiary, State=Default, Destructive=No
    "size=md|type=tertiary|destructive=no|state=default": __body1,
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
export default Button8;
