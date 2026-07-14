import { ButtonArrow } from './ButtonArrow.jsx';

// figma node: 94:575 Button / Web (26 variants)
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "color=" + __venc(p.color) + '|' + "state=" + __venc(p.state) + '|' + "icon=" + __venc(p.icon) + '|' + "size=" + __venc(p.size);

export function ButtonWeb(_p = {}) {
  const props = { ..._p, color: _p.color ?? "light", state: _p.state ?? "default", icon: _p.icon ?? false, size: _p.size ?? "sm" };
  const __body0 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      backgroundColor: "rgb(249,249,247)",
      boxShadow: "inset 0 0 0 2px rgb(249,249,247)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "8px 14px 8px 14px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 400,
        fontSize: 14,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(48,48,48)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.text1 ?? "Button"}</span>
    </div>
  );
  const __body1 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      backgroundColor: "rgb(249,249,247)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "8px 14px 8px 14px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 400,
        fontSize: 14,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(48,48,48)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.text1 ?? "Button"}</span>
    </div>
  );
  const __body2 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      backgroundColor: "rgb(249,249,247)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "8px 14px 8px 14px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        gap: 8,
        alignItems: "flex-start",
        flexWrap: "nowrap",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <span style={{
          position: "relative",
          fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
          fontWeight: 400,
          fontSize: 14,
          whiteSpace: "nowrap",
          lineHeight: "16px",
          color: "rgb(48,48,48)",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>{props.text1 ?? "Button"}</span>
        <div style={{
            position: "relative",
            width: 16,
            flexShrink: 0,
            alignSelf: "stretch",
            height: "auto",
          }}>{props.icon1 ?? <ButtonArrow />}</div>
      </div>
    </div>
  );
  const __body3 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      backgroundColor: "rgb(249,249,247)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "16px 16px 16px 16px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        gap: 8,
        alignItems: "flex-start",
        flexWrap: "nowrap",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <span style={{
          position: "relative",
          fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
          fontWeight: 400,
          fontSize: 16,
          whiteSpace: "nowrap",
          lineHeight: "16px",
          color: "rgb(48,48,48)",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>{props.text1 ?? "Button"}</span>
        <div style={{
            position: "relative",
            width: 16,
            flexShrink: 0,
            alignSelf: "stretch",
            height: "auto",
          }}>{props.icon1 ?? <ButtonArrow />}</div>
      </div>
    </div>
  );
  const __body4 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      backgroundColor: "rgb(249,249,247)",
      boxShadow: "inset 0 0 0 2px rgb(249,249,247)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "16px 16px 16px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 400,
        fontSize: 16,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(48,48,48)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.text1 ?? "Button"}</span>
    </div>
  );
  const __body5 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      backgroundColor: "rgb(249,249,247)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "16px 16px 16px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 400,
        fontSize: 16,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(48,48,48)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.text1 ?? "Button"}</span>
    </div>
  );
  const __body6 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      backgroundColor: "rgb(48,48,48)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "8px 14px 8px 14px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 400,
        fontSize: 14,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(255,255,255)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.text1 ?? "Button"}</span>
    </div>
  );
  const __body7 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      backgroundColor: "rgb(59,96,228)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "8px 14px 8px 14px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 400,
        fontSize: 14,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(255,255,255)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.text1 ?? "Button"}</span>
    </div>
  );
  const __body8 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      backgroundColor: "rgb(190,190,190)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "8px 14px 8px 14px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 400,
        fontSize: 14,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(114,114,115)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.text1 ?? "Button"}</span>
    </div>
  );
  const __body9 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      backgroundColor: "rgb(48,48,48)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "16px 16px 16px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 400,
        fontSize: 16,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(255,255,255)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.text1 ?? "Button"}</span>
    </div>
  );
  const __body10 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      backgroundColor: "rgb(59,96,228)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "16px 16px 16px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 400,
        fontSize: 16,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(255,255,255)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.text1 ?? "Button"}</span>
    </div>
  );
  const __body11 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      backgroundColor: "rgb(190,190,190)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "16px 16px 16px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 400,
        fontSize: 16,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(114,114,115)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.text1 ?? "Button"}</span>
    </div>
  );
  const __body12 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      backgroundColor: "rgb(59,96,228)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "16px 16px 16px 16px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        gap: 8,
        alignItems: "flex-start",
        flexWrap: "nowrap",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <span style={{
          position: "relative",
          fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
          fontWeight: 400,
          fontSize: 16,
          lineHeight: "16px",
          color: "rgb(255,255,255)",
          flexShrink: 0,
          alignSelf: "stretch",
          whiteSpace: "nowrap",
        }}>{props.text1 ?? "Button"}</span>
        <div style={{
            position: "relative",
            width: 16,
            flexShrink: 0,
            alignSelf: "stretch",
            height: "auto",
          }}>{props.icon1 ?? <ButtonArrow />}</div>
      </div>
    </div>
  );
  const __body13 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      boxShadow: "inset 0 0 0 1.250px rgb(59,96,228)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "16px 16px 16px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 400,
        fontSize: 16,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(59,96,228)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.text1 ?? "Button"}</span>
    </div>
  );
  const __body14 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      boxShadow: "inset 0 0 0 1.250px rgb(190,190,190)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "16px 16px 16px 16px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 400,
        fontSize: 16,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(190,190,190)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.text1 ?? "Button"}</span>
    </div>
  );
  const __body15 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      boxShadow: "inset 0 0 0 1.250px rgb(59,96,228)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "8px 14px 8px 14px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 400,
        fontSize: 14,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(59,96,228)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.text1 ?? "Button"}</span>
    </div>
  );
  const __body16 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      boxShadow: "inset 0 0 0 1.250px rgb(190,190,190)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "8px 14px 8px 14px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 400,
        fontSize: 14,
        textAlign: "center",
        whiteSpace: "nowrap",
        lineHeight: "16px",
        color: "rgb(190,190,190)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.text1 ?? "Button"}</span>
    </div>
  );
  const __body17 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      backgroundColor: "rgb(59,96,228)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "8px 14px 8px 14px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        gap: 8,
        alignItems: "center",
        flexWrap: "nowrap",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <span style={{
          position: "relative",
          fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
          fontWeight: 400,
          fontSize: 14,
          whiteSpace: "nowrap",
          lineHeight: "16px",
          color: "rgb(255,255,255)",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>{props.text1 ?? "Button"}</span>
        <div style={{
            position: "relative",
            width: 16,
            flexShrink: 0,
            alignSelf: "stretch",
            height: "auto",
          }}>{props.icon1 ?? <ButtonArrow />}</div>
      </div>
    </div>
  );
  const __impls = {
    // figma: Color = Light, State = Default, Size = Small, Icon = False
    "color=light|state=default|icon=false|size=sm": __body0,
    // figma: Color = Light, State = Hover, Size = Small, Icon = False
    "color=light|state=hover|icon=false|size=sm": __body1,
    // figma: Color = Light, State = Hover, Size=Small, Icon = True
    "color=light|state=hover|icon=true|size=sm": __body2,
    // figma: Color = Light, State = Hover,Size=Medium, Icon=True
    "color=light|state=hover|icon=true|size=md": __body3,
    // figma: Color = Light,State = Default, Size = Medium, Icon = False
    "color=light|state=default|icon=false|size=md": __body4,
    // figma: Color = Light, State = Hover, Size = Medium, Icon = False
    "color=light|state=hover|icon=false|size=md": __body5,
    // figma: Color = Dark, State = Default, Size = Small, Icon = False
    "color=dark|state=default|icon=false|size=sm": __body6,
    // figma: Color = Colored, State = Default, Size = Small, Icon = False
    "color=colored|state=default|icon=false|size=sm": __body7,
    // figma: Color = Colored, State = Disabled, Size = Small, Icon = False
    "color=colored|state=disabled|icon=false|size=sm": __body8,
    // figma: Color = Dark, State = Hover, Size = Small, Icon = False
    "color=dark|state=hover|icon=false|size=sm": __body6,
    // figma: Color = Colored, State = Hover, Size = Small, Icon = False
    "color=colored|state=hover|icon=false|size=sm": __body7,
    // figma: Color = Dark,State = Default, Size = Medium, Icon = False
    "color=dark|state=default|icon=false|size=md": __body9,
    // figma: Color = Colored,State = Default, Size = Medium, Icon = False
    "color=colored|state=default|icon=false|size=md": __body10,
    // figma: Color = Colored,State = Disabled, Size = Medium, Icon = False
    "color=colored|state=disabled|icon=false|size=md": __body11,
    // figma: Color = Dark,State = Hover, Size = Medium, Icon = False
    "color=dark|state=hover|icon=false|size=md": __body9,
    // figma: Color = Colored,State = Hover, Size = Medium, Icon = False
    "color=colored|state=hover|icon=false|size=md": __body10,
    // figma: Color = Outline, State = Hover,Size=Medium, Icon=True
    "color=outline|state=hover|icon=true|size=md": __body12,
    // figma: Color = Outlined,State = Default, Size = Medium, Icon = False
    "color=outlined|state=default|icon=false|size=md": __body13,
    // figma: Color = Outlined,State = Disabled, Size = Medium, Icon = False
    "color=outlined|state=disabled|icon=false|size=md": __body14,
    // figma: Color = Outlined,State = Hover, Size = Medium, Icon = False
    "color=outlined|state=hover|icon=false|size=md": __body10,
    // figma: Color = Outlined,State = Pressed, Size = Medium, Icon = False
    "color=outlined|state=pressed|icon=false|size=md": __body10,
    // figma: Color = Outlined, State = Default, Size = Small, Icon = False
    "color=outlined|state=default|icon=false|size=sm": __body15,
    // figma: Color = Outline, State = Disabled, Size = Small, Icon = False
    "color=outline|state=disabled|icon=false|size=sm": __body16,
    // figma: Color = Outline, State = Hover, Size = Small, Icon = False
    "color=outline|state=hover|icon=false|size=sm": __body7,
    // figma: Color = Outline, State = Pressed, Size = Small, Icon = False
    "color=outline|state=pressed|icon=false|size=sm": __body7,
    // figma: Color = Outline, State = Hover, Size=Small, Icon = True
    "color=outline|state=hover|icon=true|size=sm": __body17,
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
export default ButtonWeb;
