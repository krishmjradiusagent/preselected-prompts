// figma node: 94:451 Input Field / Text Field (1 variants)
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "type=" + __venc(p.type) + '|' + "state=" + __venc(p.state) + '|' + "destructive=" + __venc(p.destructive);

export function InputFieldTextField(_p = {}) {
  const props = { ..._p, showHelperText: _p.showHelperText ?? true, showLabel: _p.showLabel ?? true, type: _p.type ?? "boxed", showCounter: _p.showCounter ?? true, wordCounter: _p.wordCounter ?? "4/240", placeholderText: _p.placeholderText ?? "Input text field here", label: _p.label ?? "Label", state: _p.state ?? "default", showPlaceholder: _p.showPlaceholder ?? true, destructive: _p.destructive ?? "no", helperText: _p.helperText ?? "Helper text" };
  const __body0 = () => (
    <div className={props.className} style={{
      width: 375,
      height: 140,
      display: "flex",
      flexDirection: "column",
      gap: 8,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        gap: 4,
        alignItems: "flex-start",
        flexWrap: "nowrap",
        flexGrow: 1,
        alignSelf: "stretch",
      }}>
        {props.showLabel && (
        <span style={{
          position: "relative",
          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
          fontWeight: 500,
          fontSize: 14,
          lineHeight: "20px",
          color: "rgb(17,24,39)",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>{props.label}</span>
        )}
        <div style={{
          position: "relative",
          borderRadius: 8,
          backgroundColor: "rgb(255,255,255)",
          boxShadow: "inset 0 0 0 1px rgb(229,231,235), 0px 1px 2px 0px rgba(16,24,40,0.04), 0px 1px 2px 0px rgba(16,24,40,0.04)",
          display: "flex",
          flexDirection: "row",
          gap: 12,
          padding: "8px 12px 8px 12px",
          alignItems: "flex-start",
          flexWrap: "nowrap",
          boxSizing: "border-box",
          flexGrow: 1,
          alignSelf: "stretch",
        }}>
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "row",
            gap: 8,
            alignItems: "flex-start",
            flexWrap: "nowrap",
            flexGrow: 1,
          }}>
            <div style={{
              position: "relative",
              display: "flex",
              flexDirection: "row",
              gap: 2,
              alignItems: "center",
              flexWrap: "nowrap",
              flexShrink: 0,
            }}>
              {props.showPlaceholder && (
              <span style={{
                position: "relative",
                fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 400,
                fontSize: 14,
                whiteSpace: "nowrap",
                lineHeight: "20px",
                color: "rgb(156,163,175)",
                flexShrink: 0,
              }}>{props.placeholderText}</span>
              )}
            </div>
          </div>
          {props.showCounter && (
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "row",
            gap: 4,
            alignItems: "center",
            flexWrap: "nowrap",
            flexShrink: 0,
          }}>
            <span style={{
              position: "relative",
              fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
              fontWeight: 400,
              fontSize: 14,
              whiteSpace: "nowrap",
              lineHeight: "20px",
              color: "rgb(107,114,128)",
              flexShrink: 0,
            }}>{props.wordCounter}</span>
          </div>
          )}
        </div>
      </div>
      {props.showHelperText && (
      <span style={{
        position: "relative",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 400,
        fontSize: 14,
        lineHeight: "20px",
        color: "rgb(107,114,128)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.helperText}</span>
      )}
    </div>
  );
  const __impls = {
    // figma: Type=Boxed, State=Default, Destructive=No
    "type=boxed|state=default|destructive=no": __body0,
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
export default InputFieldTextField;
