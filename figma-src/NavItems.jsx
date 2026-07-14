import { NavDropdownItem } from './NavDropdownItem.jsx';

// figma node: 94:500 Nav Items (1 variants)
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "property1=" + __venc(p.property1);

export function NavItems(_p = {}) {
  const props = { ..._p, property1: _p.property1 ?? "default" };
  const __body0 = () => (
    <div className={props.className} style={{
      width: "fit-content",
      display: "flex",
      flexDirection: "row",
      gap: 24,
      justifyContent: "flex-end",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style,
    }}>
      <NavDropdownItem
        style={{
          position: "relative",
          width: 129,
          flexShrink: 0,
          alignSelf: "stretch",
          height: "auto",
        }}
        text1={"Our Brokerage"}
        state={"default"}
      />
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
      }}>{props.text1 ?? "Our Community"}</span>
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
      }}>{props.text2 ?? "Our Agents"}</span>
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
      }}>{props.text3 ?? "Academy"}</span>
    </div>
  );
  const __impls = {
    // figma: Property 1=Default
    "property1=default": __body0,
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
export default NavItems;
