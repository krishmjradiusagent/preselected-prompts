import { MediaIconUnfilledPlaceholder3 } from './MediaIconUnfilledPlaceholder3.jsx';

// figma node: 94:370 Badge (6 variants)
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "shape=" + __venc(p.shape) + '|' + "state=" + __venc(p.state) + '|' + "size=" + __venc(p.size) + '|' + "style2=" + __venc(p.style2) + '|' + "type=" + __venc(p.type);

export function Badge8(_p = {}) {
  const props = { ..._p, label: _p.label ?? "Badge", showIconLeft: _p.showIconLeft ?? true, number: _p.number ?? "1", shape: _p.shape ?? "pill", state: _p.state ?? "default", size: _p.size ?? "lg", showIconRight: _p.showIconRight ?? true, style2: _p.style2 ?? "filled", type: _p.type ?? "primary" };
  const __body0 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      height: 20,
      borderRadius: 24,
      backgroundColor: "rgb(243,244,246)",
      display: "flex",
      flexDirection: "row",
      gap: 4,
      padding: "2px 6px 2px 6px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      {props.showIconLeft && (
      <div style={{
          position: "relative",
          width: 12,
          height: 12,
          flexShrink: 0,
        }}>{props.iconLeft ?? <MediaIconUnfilledPlaceholder3 style={{ transform: "scale(0.600, 0.600)", transformOrigin: "0 0" }} />}</div>
      )}
      <span style={{
        position: "relative",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 500,
        fontSize: 12,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "20px",
        color: "rgb(55,65,81)",
        flexShrink: 0,
      }}>{props.label}</span>
      {props.showIconRight && (
      <div style={{
          position: "relative",
          width: 12,
          height: 12,
          flexShrink: 0,
        }}>{props.iconRight ?? <MediaIconUnfilledPlaceholder3 style={{ transform: "scale(0.600, 0.600)", transformOrigin: "0 0" }} />}</div>
      )}
    </div>
  );
  const __body1 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      borderRadius: 24,
      backgroundColor: "rgb(243,244,246)",
      display: "flex",
      flexDirection: "row",
      gap: 8,
      padding: "4px 8px 4px 8px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      {props.showIconLeft && (
      <div style={{
          position: "relative",
          width: 16,
          flexShrink: 0,
          alignSelf: "stretch",
          height: "auto",
        }}>{props.iconLeft ?? <MediaIconUnfilledPlaceholder3 />}</div>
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
        alignSelf: "stretch",
      }}>{props.label}</span>
      {props.showIconRight && (
      <div style={{
          position: "relative",
          width: 16,
          flexShrink: 0,
          alignSelf: "stretch",
          height: "auto",
        }}>{props.iconRight ?? <MediaIconUnfilledPlaceholder3 />}</div>
      )}
    </div>
  );
  const __body2 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      height: 20,
      borderRadius: 24,
      backgroundColor: "rgb(238,242,255)",
      display: "flex",
      flexDirection: "row",
      gap: 4,
      padding: "2px 6px 2px 6px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      {props.showIconLeft && (
      <div style={{
          position: "relative",
          width: 12,
          height: 12,
          flexShrink: 0,
        }}>{props.iconLeft ?? <MediaIconUnfilledPlaceholder3 style={{ transform: "scale(0.600, 0.600)", transformOrigin: "0 0" }} />}</div>
      )}
      <span style={{
        position: "relative",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 500,
        fontSize: 12,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "20px",
        color: "rgb(90,95,242)",
        flexShrink: 0,
      }}>{props.label}</span>
      {props.showIconRight && (
      <div style={{
          position: "relative",
          width: 12,
          height: 12,
          flexShrink: 0,
        }}>{props.iconRight ?? <MediaIconUnfilledPlaceholder3 style={{ transform: "scale(0.600, 0.600)", transformOrigin: "0 0" }} />}</div>
      )}
    </div>
  );
  const __body3 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      borderRadius: 24,
      backgroundColor: "rgb(238,242,255)",
      display: "flex",
      flexDirection: "row",
      gap: 8,
      padding: "4px 8px 4px 8px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      {props.showIconLeft && (
      <div style={{
          position: "relative",
          width: 16,
          flexShrink: 0,
          alignSelf: "stretch",
          height: "auto",
        }}>{props.iconLeft ?? <MediaIconUnfilledPlaceholder3 />}</div>
      )}
      <span style={{
        position: "relative",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 500,
        fontSize: 14,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(90,95,242)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.label}</span>
      {props.showIconRight && (
      <div style={{
          position: "relative",
          width: 16,
          flexShrink: 0,
          alignSelf: "stretch",
          height: "auto",
        }}>{props.iconRight ?? <MediaIconUnfilledPlaceholder3 />}</div>
      )}
    </div>
  );
  const __body4 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      borderRadius: 24,
      boxShadow: "inset 0 0 0 1px rgb(90,95,242)",
      display: "flex",
      flexDirection: "row",
      gap: 8,
      padding: "6px 12px 6px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      {props.showIconLeft && (
      <div style={{
          position: "relative",
          width: 16,
          flexShrink: 0,
          alignSelf: "stretch",
          height: "auto",
        }}>{props.iconLeft ?? <MediaIconUnfilledPlaceholder3 />}</div>
      )}
      <span style={{
        position: "relative",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 500,
        fontSize: 14,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(90,95,242)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.label}</span>
      {props.showIconRight && (
      <div style={{
          position: "relative",
          width: 16,
          flexShrink: 0,
          alignSelf: "stretch",
          height: "auto",
        }}>{props.iconRight ?? <MediaIconUnfilledPlaceholder3 />}</div>
      )}
    </div>
  );
  const __body5 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      borderRadius: 24,
      backgroundColor: "rgb(90,95,242)",
      display: "flex",
      flexDirection: "row",
      gap: 8,
      padding: "6px 12px 6px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      {props.showIconLeft && (
      <div style={{
          position: "relative",
          width: 16,
          flexShrink: 0,
          alignSelf: "stretch",
          height: "auto",
        }}>{props.iconLeft ?? <MediaIconUnfilledPlaceholder3 />}</div>
      )}
      <span style={{
        position: "relative",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 500,
        fontSize: 14,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(255,255,255)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.label}</span>
      {props.showIconRight && (
      <div style={{
          position: "relative",
          width: 16,
          flexShrink: 0,
          alignSelf: "stretch",
          height: "auto",
        }}>{props.iconRight ?? <MediaIconUnfilledPlaceholder3 />}</div>
      )}
    </div>
  );
  const __impls = {
    // figma: Shape=Pill, Size=Small, Type=Neutral, Style=Accent, State=Default
    "shape=pill|state=default|size=sm|style2=accent|type=neutral": __body0,
    // figma: Shape=Pill, Size=Medium, Type=Neutral, Style=Accent, State=Default
    "shape=pill|state=default|size=md|style2=accent|type=neutral": __body1,
    // figma: Shape=Pill, Size=Small, Type=Primary, Style=Accent, State=Default
    "shape=pill|state=default|size=sm|style2=accent|type=primary": __body2,
    // figma: Shape=Pill, Size=Medium, Type=Primary, Style=Accent, State=Default
    "shape=pill|state=default|size=md|style2=accent|type=primary": __body3,
    // figma: Shape=Pill, Size=Large, Type=Primary, Style=Outlined, State=Default
    "shape=pill|state=default|size=lg|style2=outlined|type=primary": __body4,
    // figma: Shape=Pill, Size=Large, Type=Primary, Style=Filled, State=Default
    "shape=pill|state=default|size=lg|style2=filled|type=primary": __body5,
  };
  return (__impls[__vkey(props)] ?? __body5)();
}
export default Badge8;
