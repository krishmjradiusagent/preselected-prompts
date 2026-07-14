// figma node: 94:35973 Media / Icon / Filled / plus
export function MediaIconFilledPlus(_p = {}) {
  const props = _p;
  return (
    <div className={props.className} style={{
      width: 20,
      height: 20,
      overflow: "hidden",
      position: "relative",
      color: "rgb(31,41,55)",
      ...props.style,
    }}>
      <svg width={14} height={14} viewBox="0 0 14 14" fill="none" style={{
        position: "absolute",
        left: 3,
        top: 3,
        width: 14,
        height: 14,
      }}>
        <path d={"M 7 0 C 7.552 0 8 0.448 8 1 L 8 6 L 13 6 C 13.552 6 14 6.448 14 7 C 14 7.552 13.552 8 13 8 L 8 8 L 8 13 C 8 13.552 7.552 14 7 14 C 6.448 14 6 13.552 6 13 L 6 8 L 1 8 C 0.448 8 0 7.552 0 7 C 0 6.448 0.448 6 1 6 L 6 6 L 6 1 C 6 0.448 6.448 0 7 0 Z"} fill="currentColor" fillRule="evenodd" />
      </svg>
    </div>
  );
}
export default MediaIconFilledPlus;
