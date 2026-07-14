// figma node: 94:18298 Media / Icon/Unfilled/placeholder
export function MediaIconUnfilledPlaceholder3(_p = {}) {
  const props = _p;
  return (
    <div className={props.className} style={{
      width: 20,
      height: 20,
      overflow: "hidden",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "absolute",
        left: 2,
        top: 2,
        width: 16,
        height: 16,
        opacity: 0.2,
        borderRadius: 3,
        backgroundColor: "rgb(17,24,39)",
      }} />
    </div>
  );
}
export default MediaIconUnfilledPlaceholder3;
