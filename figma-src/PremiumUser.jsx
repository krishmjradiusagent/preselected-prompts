// figma node: 94:534 Premium User
export function PremiumUser(_p = {}) {
  const props = _p;
  return (
    <div className={props.className} style={{
      width: 12,
      height: 12,
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 12,
        height: 12,
        border: "1px dashed currentColor",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        fontSize: 10,
        opacity: 0.45,
      }}>Star 1</div>
      <div style={{
        position: "absolute",
        left: 4,
        top: 4.5,
        width: 4,
        height: 3,
        border: "1px dashed currentColor",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        fontSize: 10,
        opacity: 0.45,
      }}>Vector 1</div>
    </div>
  );
}
export default PremiumUser;
