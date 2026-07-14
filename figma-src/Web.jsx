// figma node: 94:395 Web (1 variants)
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "assignTo=" + __venc(p.assignTo);

export function Web(_p = {}) {
  const props = { ..._p, assignTo: _p.assignTo ?? "assign to — only me" };
  const __body0 = () => (
    <div className={props.className} style={{
      width: 760,
      overflow: "hidden",
      borderRadius: 10,
      backgroundColor: "rgb(255,255,255)",
      boxShadow: "inset 0 0 0 1px rgb(229,231,235)",
      display: "flex",
      flexDirection: "column",
      padding: "20px 20px 20px 20px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        alignItems: "flex-start",
        flexWrap: "nowrap",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 3,
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          <span style={{
            position: "relative",
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
            fontWeight: 600,
            fontSize: 13,
            whiteSpace: "nowrap",
            lineHeight: 1.5,
            letterSpacing: "0.300px",
            color: "rgb(17,24,39)",
            flexShrink: 0,
          }}>{props.text1 ?? "Assign to"}</span>
          <span style={{
            position: "relative",
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
            fontWeight: 600,
            fontSize: 13,
            whiteSpace: "nowrap",
            lineHeight: 1.5,
            color: "rgb(239,68,68)",
            flexShrink: 0,
          }}>{props.text2 ?? "*"}</span>
        </div>
        <div style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 8,
          backgroundColor: "rgb(243,244,246)",
          display: "flex",
          flexDirection: "row",
          gap: 2,
          padding: "3px 3px 3px 3px",
          alignItems: "flex-start",
          flexWrap: "nowrap",
          boxSizing: "border-box",
          flexShrink: 0,
        }}>
          <div style={{
            position: "relative",
            overflow: "hidden",
            borderRadius: 6,
            backgroundColor: "rgb(90,95,242)",
            boxShadow: "0px 1px 2px 0px rgba(0,0,0,0.08)",
            display: "flex",
            flexDirection: "row",
            padding: "7px 16px 7px 16px",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "nowrap",
            boxSizing: "border-box",
            flexShrink: 0,
          }}>
            <span style={{
              position: "relative",
              fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
              fontWeight: 600,
              fontSize: 12,
              whiteSpace: "nowrap",
              lineHeight: 1.5,
              letterSpacing: "0.300px",
              color: "rgb(255,255,255)",
              flexShrink: 0,
            }}>{props.text3 ?? "Only Me"}</span>
          </div>
          <div style={{
            position: "relative",
            overflow: "hidden",
            borderRadius: 6,
            display: "flex",
            flexDirection: "row",
            padding: "7px 16px 7px 16px",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "nowrap",
            boxSizing: "border-box",
            flexShrink: 0,
          }}>
            <span style={{
              position: "relative",
              fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
              fontWeight: 600,
              fontSize: 12,
              whiteSpace: "nowrap",
              lineHeight: 1.5,
              letterSpacing: "0.300px",
              color: "rgb(107,114,128)",
              flexShrink: 0,
            }}>{props.text4 ?? "All Agents"}</span>
          </div>
          <div style={{
            position: "relative",
            overflow: "hidden",
            borderRadius: 6,
            display: "flex",
            flexDirection: "row",
            padding: "7px 16px 7px 16px",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "nowrap",
            boxSizing: "border-box",
            flexShrink: 0,
          }}>
            <span style={{
              position: "relative",
              fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
              fontWeight: 600,
              fontSize: 12,
              whiteSpace: "nowrap",
              lineHeight: 1.5,
              letterSpacing: "0.300px",
              color: "rgb(107,114,128)",
              flexShrink: 0,
            }}>Select Agents</span>
          </div>
        </div>
      </div>
      <div style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 8,
        backgroundColor: "rgb(249,250,251)",
        boxShadow: "inset 0 0 0 1px rgba(90,95,242,0.2)",
        display: "flex",
        flexDirection: "row",
        gap: 12,
        padding: "11px 14px 11px 14px",
        alignItems: "center",
        flexWrap: "nowrap",
        boxSizing: "border-box",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <div style={{
          position: "relative",
          width: 36,
          height: 36,
          overflow: "hidden",
          borderRadius: 18,
          backgroundColor: "rgb(238,242,255)",
          boxShadow: "inset 0 0 0 1.500px rgba(90,95,242,0.2)",
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          <span style={{
            position: "relative",
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
            fontWeight: 700,
            fontSize: 11.880000114440918,
            textAlign: "center",
            whiteSpace: "nowrap",
            lineHeight: 1,
            color: "rgb(90,95,242)",
            flexShrink: 0,
          }}>TL</span>
        </div>
        <div style={{
          position: "relative",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          gap: 2,
          alignItems: "flex-start",
          flexWrap: "nowrap",
          flexGrow: 1,
        }}>
          <span style={{
            position: "relative",
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
            fontWeight: 600,
            fontSize: 13,
            whiteSpace: "nowrap",
            lineHeight: 1.5,
            letterSpacing: "0.300px",
            color: "rgb(17,24,39)",
            flexShrink: 0,
          }}>You (Team Leader)</span>
          <span style={{
            position: "relative",
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
            fontWeight: 400,
            fontSize: 12,
            whiteSpace: "nowrap",
            lineHeight: 1.5,
            letterSpacing: "0.300px",
            color: "rgb(107,114,128)",
            flexShrink: 0,
          }}>Only your clients will be prospected</span>
        </div>
        <div style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 20,
          backgroundColor: "rgb(238,242,255)",
          display: "flex",
          flexDirection: "row",
          padding: "3px 10px 3px 10px",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "nowrap",
          boxSizing: "border-box",
          flexShrink: 0,
        }}>
          <span style={{
            position: "relative",
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
            fontWeight: 600,
            fontSize: 10,
            whiteSpace: "nowrap",
            lineHeight: 1,
            letterSpacing: "0.300px",
            color: "rgb(90,95,242)",
            flexShrink: 0,
          }}>Only Me</span>
        </div>
      </div>
    </div>
  );
  const __impls = {
    // figma: Assign to=Assign To — Only Me
    "assignTo=assign to — only me": __body0,
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
export default Web;
