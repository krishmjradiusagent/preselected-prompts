// figma node: 94:490 Dropdown Arrow
export function DropdownArrow(_p = {}) {
  const props = _p;
  return (
    <div className={props.className} style={{
      width: 16,
      height: 16,
      position: "relative",
      color: "rgb(53,64,82)",
      ...props.style,
    }}>
      <div style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 16,
        height: 8,
      }}>
        <div style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 6,
          height: 14,
          border: "1px dashed currentColor",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          fontSize: 10,
          opacity: 0.45,
        }}>Vector 16</div>
      </div>
    </div>
  );
}
export default DropdownArrow;
