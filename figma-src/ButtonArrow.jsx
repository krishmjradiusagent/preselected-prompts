// figma node: 94:569 Button Arrow
export function ButtonArrow(_p = {}) {
  const props = _p;
  return (
    <div className={props.className} style={{
      width: 16,
      height: 16,
      overflow: "hidden",
      position: "relative",
      color: "rgb(48,48,48)",
      ...props.style,
    }}>
      <div style={{
        position: "absolute",
        left: -0.055,
        top: 0.25,
        width: 16.124,
        height: 15.501,
        border: "1px dashed currentColor",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        fontSize: 10,
        opacity: 0.45,
      }}>icon</div>
    </div>
  );
}
export default ButtonArrow;
