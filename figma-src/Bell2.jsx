// figma node: 94:9865 Bell
export function Bell2(_p = {}) {
  const props = _p;
  return (
    <div className={props.className} style={{
      width: 24,
      height: 24,
      overflow: "hidden",
      position: "relative",
      color: "var(--color-white-white)",
      ...props.style,
    }}>
      <svg width={18} height={15} viewBox="0 0 18 15" fill="none" style={{
        position: "absolute",
        left: 3,
        top: 2,
        width: 18,
        height: 15,
      }}>
        <path d={"M 3 6 C 3 4.409 3.632 2.883 4.757 1.757 C 5.883 0.632 7.409 0 9 0 C 10.591 0 12.117 0.632 13.243 1.757 C 14.368 2.883 15 4.409 15 6 C 15 13 18 15 18 15 L 0 15 C 0 15 3 13 3 6 Z"} fill="currentColor" fillRule="evenodd" />
      </svg>
      <svg width={3.400} height={1.005} viewBox="0 0 3.400 1.005" fill="none" style={{
        position: "absolute",
        left: 10.3,
        top: 21,
        width: 3.4,
        height: 1.005,
      }}>
        <path d={"M 0 0 C 0.167 0.304 0.413 0.558 0.712 0.735 C 1.012 0.912 1.353 1.005 1.7 1.005 C 2.047 1.005 2.388 0.912 2.688 0.735 C 2.987 0.558 3.233 0.304 3.4 0 Z"} fill="currentColor" fillRule="evenodd" />
      </svg>
    </div>
  );
}
export default Bell2;
