// figma node: 94:19770 Media / Flags (516 variants)
const __variants = {
  "country=ad - andorra|shape=rounded": { borderRadius: 2 },
  "country=ae - united arab emirates|shape=rounded": { borderRadius: 2 },
  "country=af - afghanistan|shape=rounded": { borderRadius: 2 },
  "country=ag - antigua and barbuda|shape=rounded": { borderRadius: 2 },
  "country=ai - anguilla|shape=rounded": { borderRadius: 2 },
  "country=al - albania|shape=rounded": { borderRadius: 2 },
  "country=am - armenia|shape=rounded": { borderRadius: 2 },
  "country=ao - angola|shape=rounded": { borderRadius: 2 },
  "country=aq - antarctica|shape=rounded": { borderRadius: 2 },
  "country=ar - argentina|shape=rectangle": { backgroundColor: "revert", borderRadius: 3 },
  "country=ar - argentina|shape=rounded": { backgroundColor: "revert", borderRadius: 2 },
  "country=as - american samoa|shape=rounded": { borderRadius: 2 },
  "country=at - austria|shape=rounded": { borderRadius: 2 },
  "country=au - australia|shape=rounded": { borderRadius: 2 },
  "country=aw - aruba|shape=rounded": { borderRadius: 2 },
  "country=ax - aland islands|shape=rounded": { borderRadius: 2 },
  "country=az - azerbaijan|shape=rounded": { borderRadius: 2 },
  "country=ba - bosnia and herzegovina|shape=rounded": { borderRadius: 2 },
  "country=bb - barbados|shape=rounded": { borderRadius: 2 },
  "country=bd - bangladesh|shape=rounded": { borderRadius: 2 },
  "country=be - belgium|shape=rounded": { borderRadius: 2 },
  "country=bf - burkina faso|shape=rounded": { borderRadius: 2 },
  "country=bg - bulgaria|shape=rounded": { borderRadius: 2 },
  "country=bh - bahrain|shape=rounded": { borderRadius: 2 },
  "country=bi - burundi|shape=rounded": { borderRadius: 2 },
  "country=bj - benin|shape=rounded": { borderRadius: 2 },
  "country=bl - saint barthélemy|shape=rounded": { borderRadius: 2 },
  "country=bm - bermuda|shape=rounded": { borderRadius: 2 },
  "country=bn - brunei darussalam|shape=rounded": { borderRadius: 2 },
  "country=bo - bolivia|shape=rounded": { borderRadius: 2 },
  "country=bq-bo - bonaire|shape=rounded": { borderRadius: 2 },
  "country=bq-sa - saba|shape=rounded": { borderRadius: 2 },
  "country=bq-se - sint eustatius|shape=rounded": { borderRadius: 2 },
  // …+451 more variants not captured: "country=br - brazil|shape=rounded", "country=bs - bahamas|shape=rectangle", "country=bs - bahamas|shape=rounded", "country=bt - bhutan|shape=rectangle", "country=bt - bhutan|shape=rounded", "country=bv - bouvet island|shape=rectangle", "country=bv - bouvet island|shape=rounded", "country=bw - botswana|shape=rectangle", "country=bw - botswana|shape=rounded", "country=by - belarus|shape=rectangle", …
};
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "country=" + __venc(p.country) + '|' + "shape=" + __venc(p.shape);

export function MediaFlags2(_p = {}) {
  const props = { ..._p, country: _p.country ?? "ad - andorra", shape: _p.shape ?? "rectangle" };
  const __vs = __variants[__vkey(props)] ?? {};
  return (
    <div className={props.className} style={{
      width: 24,
      height: 18,
      overflow: "hidden",
      backgroundColor: "rgb(255,255,255)",
      position: "relative",
      ...__vs, ...props.style,
    }}>
      <div style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 24,
        height: 18,
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 24,
          height: 18,
          overflow: "hidden",
        }}>
          <svg width={12} height={18} viewBox="0 0 12 18" fill="none" style={{
            position: "absolute",
            left: 6,
            top: 0,
            width: 12,
            height: 18,
            color: "rgb(255,208,24)",
          }}>
            <path d={"M 0 0 L 12 0 L 12 18 L 0 18 L 0 0 Z"} fill="currentColor" fillRule="evenodd" />
          </svg>
          <svg width={6} height={18} viewBox="0 0 6 18" fill="none" style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 6,
            height: 18,
            color: "rgb(46,66,165)",
          }}>
            <path d={"M 0 0 L 6 0 L 6 18 L 0 18 L 0 0 Z"} fill="currentColor" fillRule="evenodd" />
          </svg>
          <svg width={6} height={18} viewBox="0 0 6 18" fill="none" style={{
            position: "absolute",
            left: 18,
            top: 0,
            width: 6,
            height: 18,
            color: "rgb(227,29,28)",
          }}>
            <path d={"M 0 0 L 6 0 L 6 18 L 0 18 L 0 0 Z"} fill="currentColor" fillRule="evenodd" />
          </svg>
          <div style={{
            position: "absolute",
            left: 7.359,
            top: 3.303,
            width: 9.686,
            height: 11.27,
            overflow: "hidden",
          }}>
            <svg width={9.686} height={11.270} viewBox="0 0 9.686 11.270" fill="none" style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: 9.686,
              height: 11.27,
              color: "rgb(191,153,55)",
            }}>
              <path d={"M 5.453 0.111 C 5.707 -0.053 6.024 -0.054 6.208 0.236 C 6.391 0.526 6.169 0.826 6.114 0.928 C 6.059 1.03 5.941 1.403 6.208 1.526 C 6.475 1.649 6.867 1.581 7.07 1.403 C 7.063 1.4 6.823 1.288 6.886 1.109 C 6.95 0.928 7.388 0.414 8.189 0.796 C 8.99 1.177 9.128 1.527 8.909 1.81 C 8.69 2.093 8.102 2.579 8.243 2.906 C 8.243 2.906 8.346 2.726 8.483 2.816 C 8.616 2.903 8.593 3.054 8.592 3.063 C 8.615 3.062 9.57 3.022 9.676 3.958 C 9.782 4.897 9.056 5.153 9.042 5.158 C 9.046 5.163 9.274 5.416 9.122 5.581 C 8.968 5.748 8.791 5.646 8.791 5.646 C 8.783 5.654 8.471 5.955 8.63 6.298 C 8.79 6.642 8.908 6.745 8.909 6.746 C 8.911 6.738 8.939 6.64 9.122 6.64 C 9.312 6.64 9.665 7.217 9.446 7.396 C 9.233 7.571 9.127 7.544 9.122 7.543 C 9.128 7.548 9.595 7.941 9.446 8.561 C 9.296 9.186 8.896 9.488 8.483 9.663 C 8.071 9.838 7.579 9.838 6.947 9.838 C 6.315 9.838 5.94 10.231 5.94 10.231 C 5.94 10.231 6.261 10.354 6.154 10.641 C 6.049 10.924 5.811 10.929 5.804 10.93 C 5.804 10.93 5.625 11.187 5.453 11.1 C 5.286 11.017 5.179 10.934 5.174 10.93 C 5.173 10.93 5.03 11.213 4.865 11.261 L 4.865 11.27 C 4.857 11.27 4.85 11.267 4.843 11.265 C 4.835 11.267 4.828 11.27 4.821 11.27 L 4.821 11.261 C 4.658 11.214 4.516 10.936 4.513 10.93 C 4.509 10.932 4.401 11.016 4.232 11.1 C 4.063 11.185 3.887 10.936 3.883 10.93 C 3.883 10.93 3.639 10.929 3.532 10.641 C 3.428 10.36 3.733 10.236 3.745 10.231 C 3.743 10.229 3.369 9.838 2.739 9.838 C 2.107 9.838 1.615 9.838 1.203 9.663 C 0.791 9.488 0.39 9.186 0.24 8.561 C 0.09 7.937 0.564 7.543 0.564 7.543 C 0.564 7.543 0.46 7.576 0.24 7.396 C 0.021 7.217 0.374 6.64 0.564 6.64 C 0.747 6.64 0.775 6.739 0.777 6.746 C 0.782 6.742 0.898 6.637 1.056 6.298 C 1.217 5.951 0.894 5.646 0.894 5.646 C 0.886 5.651 0.714 5.743 0.564 5.581 C 0.41 5.414 0.644 5.158 0.644 5.158 C 0.644 5.158 -0.097 4.906 0.011 3.958 C 0.117 3.018 1.079 3.063 1.095 3.063 C 1.093 3.054 1.07 2.903 1.203 2.816 C 1.338 2.728 1.439 2.901 1.442 2.906 C 1.584 2.579 0.997 2.093 0.777 1.81 C 0.558 1.527 0.696 1.177 1.497 0.796 C 2.298 0.414 2.735 0.928 2.8 1.109 C 2.862 1.287 2.627 1.398 2.616 1.403 C 2.819 1.581 3.211 1.649 3.478 1.526 C 3.745 1.403 3.626 1.029 3.571 0.928 C 3.516 0.826 3.295 0.526 3.478 0.236 C 3.662 -0.053 3.979 -0.053 4.232 0.111 C 4.449 0.252 4.757 0.325 4.843 0.344 C 4.927 0.325 5.236 0.252 5.453 0.111 Z"} fill="currentColor" fillRule="nonzero" />
            </svg>
            <svg width={6.264} height={0.827} viewBox="0 0 6.264 0.827" fill="none" style={{
              position: "absolute",
              left: 1.724,
              top: 8.504,
              width: 6.264,
              height: 0.827,
              color: "rgb(128,84,64)",
            }}>
              <path d={"M 0 0.191 L 0.079 0 C 0.985 0.388 2.015 0.583 3.172 0.583 C 4.328 0.583 5.331 0.388 6.181 0.001 L 6.264 0.19 C 5.386 0.59 4.355 0.789 3.172 0.789 C 1.989 0.789 0.932 0.59 0 0.191 Z"} fill="currentColor" fillRule="nonzero" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
export default MediaFlags2;
