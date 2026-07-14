import { DropdownArrow } from './DropdownArrow.jsx';

// figma node: 94:493 Nav Dropdown Item (2 variants)
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "state=" + __venc(p.state);

export function NavDropdownItem(_p = {}) {
  const props = { ..._p, state: _p.state ?? "active" };
  const __body0 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: 5,
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style,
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
      }}>{props.text1 ?? "Radius Realty"}</span>
      <div style={{
          position: "relative",
          width: 16,
          flexShrink: 0,
          alignSelf: "stretch",
          height: "auto",
        }}>{props.icon1 ?? <DropdownArrow />}</div>
    </div>
  );
  const __body1 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: 5,
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style,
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
      }}>{props.text1 ?? "Radius Realty"}</span>
      <div style={{
          position: "relative",
          width: 16,
          transform: "matrix(-1,0,0,-1,0,0)",
          flexShrink: 0,
          alignSelf: "stretch",
          height: "auto",
        }}>{props.icon1 ?? <DropdownArrow />}</div>
    </div>
  );
  const __impls = {
    // figma: State = Default
    "state=default": __body0,
    // figma: State = Active
    "state=active": __body1,
  };
  return (__impls[__vkey(props)] ?? __body1)();
}
export default NavDropdownItem;
