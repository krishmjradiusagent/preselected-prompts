import { Badge8 } from './Badge8.jsx';
import { DotIndicators2 } from './DotIndicators2.jsx';
import { MediaIconUnfilledCheveronDown2 } from './MediaIconUnfilledCheveronDown2.jsx';
import { MediaIconUnfilledPlaceholder3 } from './MediaIconUnfilledPlaceholder3.jsx';

// figma node: 94:30998 Sidebar Navigation / Menu Items (18 variants)
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "type=" + __venc(p.type) + '|' + "rest=" + __venc(p.rest) + '|' + "size=" + __venc(p.size);

export function SidebarNavigationMenuItems2(_p = {}) {
  const props = { ..._p, showIndicator: _p.showIndicator ?? true, showLeadingIcon: _p.showLeadingIcon ?? true, type: _p.type ?? "main", rest: _p.rest ?? "default", showBadge: _p.showBadge ?? true, label: _p.label ?? "Label", size: _p.size ?? "lg", showRightContent: _p.showRightContent ?? true, showTrailingIcon: _p.showTrailingIcon ?? true };
  const __body0 = () => (
    <div className={props.className} style={{
      width: 224,
      height: 36,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "row",
      padding: "8px 12px 8px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        gap: 12,
        alignItems: "center",
        flexWrap: "nowrap",
        flexGrow: 1,
        alignSelf: "stretch",
      }}>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 4,
          alignItems: "center",
          flexWrap: "wrap",
          alignContent: "space-between",
          flexGrow: 1,
          alignSelf: "stretch",
        }}>
          {props.showIndicator && (
          <div style={{
              position: "relative",
              width: 6,
              height: 6,
              flexShrink: 0,
            }}>{props.icon1 ?? <DotIndicators2 type={"online"} size={"xs"} />}</div>
          )}
          {props.showLeadingIcon && (
          <div style={{
              position: "relative",
              width: 20,
              flexShrink: 0,
              alignSelf: "stretch",
              height: "auto",
            }}>{props.leadingIcon ?? <MediaIconUnfilledPlaceholder3 />}</div>
          )}
          <span style={{
            position: "relative",
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
            fontWeight: 500,
            fontSize: 14,
            lineHeight: "16px",
            color: "rgb(55,65,81)",
            flexGrow: 1,
          }}>{props.label}</span>
        </div>
        {props.showRightContent && (
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 8,
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>
          {props.showBadge && (
          <div style={{
              position: "relative",
              width: 28,
              flexShrink: 0,
              alignSelf: "stretch",
              height: "auto",
            }}>{props.icon2 ?? <Badge8 showIconLeft={false} label={"00"} showIconRight={false} shape={"pill"} state={"default"} size={"sm"} style2={"accent"} type={"neutral"} />}</div>
          )}
          {props.showTrailingIcon && (
          <div style={{
              position: "relative",
              width: 16,
              height: 16,
              flexShrink: 0,
            }}>{props.trailingIcon ?? <MediaIconUnfilledCheveronDown2 style={{ transform: "scale(0.800, 0.800)", transformOrigin: "0 0" }} />}</div>
          )}
        </div>
        )}
      </div>
    </div>
  );
  const __body1 = () => (
    <div className={props.className} style={{
      width: 224,
      height: 32,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "row",
      padding: "8px 8px 8px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        gap: 12,
        alignItems: "center",
        flexWrap: "nowrap",
        flexGrow: 1,
      }}>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 4,
          alignItems: "center",
          flexWrap: "wrap",
          alignContent: "space-between",
          flexGrow: 1,
        }}>
          {props.showIndicator && (
          <div style={{
              position: "relative",
              width: 6,
              height: 6,
              flexShrink: 0,
            }}>{props.icon1 ?? <DotIndicators2 type={"online"} size={"xs"} />}</div>
          )}
          {props.showLeadingIcon && (
          <div style={{
              position: "relative",
              width: 20,
              height: 20,
              flexShrink: 0,
            }}>{props.leadingIcon ?? <MediaIconUnfilledPlaceholder3 />}</div>
          )}
          <span style={{
            position: "relative",
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
            fontWeight: 500,
            fontSize: 12,
            lineHeight: "14px",
            color: "rgb(55,65,81)",
            flexGrow: 1,
          }}>{props.label}</span>
        </div>
        {props.showRightContent && (
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 8,
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          {props.showBadge && (
          <div style={{
              position: "relative",
              height: 20,
              width: 28,
              flexShrink: 0,
            }}>{props.icon2 ?? <Badge8 showIconLeft={false} label={"00"} showIconRight={false} shape={"pill"} state={"default"} size={"sm"} style2={"accent"} type={"neutral"} />}</div>
          )}
          {props.showTrailingIcon && (
          <div style={{
              position: "relative",
              width: 16,
              height: 16,
              flexShrink: 0,
            }}>{props.trailingIcon ?? <MediaIconUnfilledCheveronDown2 style={{ transform: "scale(0.800, 0.800)", transformOrigin: "0 0" }} />}</div>
          )}
        </div>
        )}
      </div>
    </div>
  );
  const __body2 = () => (
    <div className={props.className} style={{
      width: 224,
      height: 40,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "row",
      padding: "8px 12px 8px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        gap: 12,
        alignItems: "center",
        flexWrap: "nowrap",
        flexGrow: 1,
      }}>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 4,
          alignItems: "center",
          flexWrap: "nowrap",
          flexGrow: 1,
        }}>
          {props.showIndicator && (
          <div style={{
              position: "relative",
              width: 6,
              height: 6,
              flexShrink: 0,
            }}>{props.icon1 ?? <DotIndicators2 type={"primary"} size={"xs"} />}</div>
          )}
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "row",
            gap: 8,
            alignItems: "center",
            flexWrap: "nowrap",
            flexGrow: 1,
          }}>
            {props.showLeadingIcon && (
            <div style={{
                position: "relative",
                width: 24,
                height: 24,
                flexShrink: 0,
              }}>{props.leadingIcon ?? <MediaIconUnfilledPlaceholder3 style={{ transform: "scale(1.200, 1.200)", transformOrigin: "0 0" }} />}</div>
            )}
            <span style={{
              position: "relative",
              fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
              fontWeight: 500,
              fontSize: 14,
              lineHeight: "16px",
              color: "rgb(55,65,81)",
              flexGrow: 1,
            }}>{props.label}</span>
          </div>
        </div>
        {props.showRightContent && (
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 8,
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          {props.showBadge && (
          <Badge8
            style={{ position: "relative", flexShrink: 0 }}
            showIconLeft={false}
            label={"00"}
            showIconRight={false}
            shape={"pill"}
            state={"default"}
            size={"md"}
            style2={"accent"}
            type={"neutral"}
          />
          )}
          {props.showTrailingIcon && (
          <div style={{
              position: "relative",
              width: 20,
              height: 20,
              flexShrink: 0,
            }}>{props.trailingIcon ?? <MediaIconUnfilledCheveronDown2 />}</div>
          )}
        </div>
        )}
      </div>
    </div>
  );
  const __body3 = () => (
    <div className={props.className} style={{
      width: 224,
      height: 36,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "rgb(238,242,255)",
      display: "flex",
      flexDirection: "row",
      padding: "8px 12px 8px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        gap: 12,
        alignItems: "center",
        flexWrap: "nowrap",
        flexGrow: 1,
        alignSelf: "stretch",
      }}>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 4,
          alignItems: "center",
          flexWrap: "wrap",
          alignContent: "space-between",
          flexGrow: 1,
          alignSelf: "stretch",
        }}>
          {props.showIndicator && (
          <div style={{
              position: "relative",
              width: 6,
              height: 6,
              flexShrink: 0,
            }}>{props.icon1 ?? <DotIndicators2 type={"online"} size={"xs"} />}</div>
          )}
          {props.showLeadingIcon && (
          <div style={{
              position: "relative",
              width: 20,
              flexShrink: 0,
              alignSelf: "stretch",
              height: "auto",
            }}>{props.leadingIcon ?? <MediaIconUnfilledPlaceholder3 />}</div>
          )}
          <span style={{
            position: "relative",
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
            fontWeight: 500,
            fontSize: 14,
            lineHeight: "16px",
            color: "rgb(67,56,202)",
            flexGrow: 1,
          }}>{props.label}</span>
        </div>
        {props.showRightContent && (
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 8,
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>
          {props.showBadge && (
          <Badge8
            style={{
              position: "relative",
              flexShrink: 0,
              alignSelf: "stretch",
              height: "auto",
            }}
            showIconLeft={false}
            label={"00"}
            showIconRight={false}
            shape={"pill"}
            state={"default"}
            size={"sm"}
            style2={"accent"}
            type={"primary"}
          />
          )}
          {props.showTrailingIcon && (
          <div style={{
              position: "relative",
              width: 16,
              height: 16,
              flexShrink: 0,
            }}>{props.trailingIcon ?? <MediaIconUnfilledCheveronDown2 style={{ transform: "scale(0.800, 0.800)", transformOrigin: "0 0" }} />}</div>
          )}
        </div>
        )}
      </div>
    </div>
  );
  const __body4 = () => (
    <div className={props.className} style={{
      width: 224,
      height: 32,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "rgb(238,242,255)",
      display: "flex",
      flexDirection: "row",
      padding: "8px 8px 8px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        gap: 12,
        alignItems: "center",
        flexWrap: "nowrap",
        flexGrow: 1,
      }}>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 4,
          alignItems: "center",
          flexWrap: "wrap",
          alignContent: "space-between",
          flexGrow: 1,
        }}>
          {props.showIndicator && (
          <div style={{
              position: "relative",
              width: 6,
              height: 6,
              flexShrink: 0,
            }}>{props.icon1 ?? <DotIndicators2 type={"online"} size={"xs"} />}</div>
          )}
          {props.showLeadingIcon && (
          <div style={{
              position: "relative",
              width: 20,
              height: 20,
              flexShrink: 0,
            }}>{props.leadingIcon ?? <MediaIconUnfilledPlaceholder3 />}</div>
          )}
          <span style={{
            position: "relative",
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
            fontWeight: 500,
            fontSize: 12,
            lineHeight: "14px",
            color: "rgb(67,56,202)",
            flexGrow: 1,
          }}>{props.label}</span>
        </div>
        {props.showRightContent && (
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 8,
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          {props.showBadge && (
          <div style={{
              position: "relative",
              height: 20,
              width: 28,
              flexShrink: 0,
            }}>{props.icon2 ?? <Badge8 showIconLeft={false} label={"00"} showIconRight={false} shape={"pill"} state={"default"} size={"sm"} style2={"accent"} type={"primary"} />}</div>
          )}
          {props.showTrailingIcon && (
          <div style={{
              position: "relative",
              width: 16,
              height: 16,
              flexShrink: 0,
            }}>{props.trailingIcon ?? <MediaIconUnfilledCheveronDown2 style={{ transform: "scale(0.800, 0.800)", transformOrigin: "0 0" }} />}</div>
          )}
        </div>
        )}
      </div>
    </div>
  );
  const __body5 = () => (
    <div className={props.className} style={{
      width: 224,
      height: 40,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "rgb(238,242,255)",
      display: "flex",
      flexDirection: "row",
      padding: "8px 12px 8px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        gap: 12,
        alignItems: "center",
        flexWrap: "nowrap",
        flexGrow: 1,
      }}>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 4,
          alignItems: "center",
          flexWrap: "wrap",
          alignContent: "space-between",
          flexGrow: 1,
        }}>
          {props.showIndicator && (
          <div style={{
              position: "relative",
              width: 6,
              height: 6,
              flexShrink: 0,
            }}>{props.icon1 ?? <DotIndicators2 type={"online"} size={"xs"} />}</div>
          )}
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "row",
            gap: 8,
            alignItems: "center",
            flexWrap: "nowrap",
            flexGrow: 1,
          }}>
            {props.showLeadingIcon && (
            <div style={{
                position: "relative",
                width: 24,
                height: 24,
                flexShrink: 0,
              }}>{props.leadingIcon ?? <MediaIconUnfilledPlaceholder3 style={{ transform: "scale(1.200, 1.200)", transformOrigin: "0 0" }} />}</div>
            )}
            <span style={{
              position: "relative",
              fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
              fontWeight: 500,
              fontSize: 14,
              lineHeight: "16px",
              color: "rgb(67,56,202)",
              flexGrow: 1,
            }}>{props.label}</span>
          </div>
        </div>
        {props.showRightContent && (
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 8,
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          {props.showBadge && (
          <Badge8
            style={{ position: "relative", flexShrink: 0 }}
            showIconLeft={false}
            label={"00"}
            showIconRight={false}
            shape={"pill"}
            state={"default"}
            size={"md"}
            style2={"accent"}
            type={"primary"}
          />
          )}
          {props.showTrailingIcon && (
          <div style={{
              position: "relative",
              width: 20,
              height: 20,
              flexShrink: 0,
            }}>{props.trailingIcon ?? <MediaIconUnfilledCheveronDown2 />}</div>
          )}
        </div>
        )}
      </div>
    </div>
  );
  const __body6 = () => (
    <div className={props.className} style={{
      width: 224,
      height: 36,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "rgb(249,250,251)",
      display: "flex",
      flexDirection: "row",
      padding: "8px 12px 8px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        gap: 12,
        alignItems: "center",
        flexWrap: "nowrap",
        flexGrow: 1,
        alignSelf: "stretch",
      }}>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 4,
          alignItems: "center",
          flexWrap: "wrap",
          alignContent: "space-between",
          flexGrow: 1,
          alignSelf: "stretch",
        }}>
          {props.showIndicator && (
          <div style={{
              position: "relative",
              width: 6,
              height: 6,
              flexShrink: 0,
            }}>{props.icon1 ?? <DotIndicators2 type={"online"} size={"xs"} />}</div>
          )}
          {props.showLeadingIcon && (
          <div style={{
              position: "relative",
              width: 20,
              flexShrink: 0,
              alignSelf: "stretch",
              height: "auto",
            }}>{props.leadingIcon ?? <MediaIconUnfilledPlaceholder3 />}</div>
          )}
          <span style={{
            position: "relative",
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
            fontWeight: 500,
            fontSize: 14,
            lineHeight: "16px",
            color: "rgb(55,65,81)",
            flexGrow: 1,
          }}>{props.label}</span>
        </div>
        {props.showRightContent && (
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 8,
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>
          {props.showBadge && (
          <Badge8
            style={{
              position: "relative",
              flexShrink: 0,
              alignSelf: "stretch",
              height: "auto",
            }}
            showIconLeft={false}
            label={"00"}
            showIconRight={false}
            shape={"pill"}
            state={"default"}
            size={"sm"}
            style2={"accent"}
            type={"neutral"}
          />
          )}
          {props.showTrailingIcon && (
          <div style={{
              position: "relative",
              width: 16,
              height: 16,
              flexShrink: 0,
            }}>{props.trailingIcon ?? <MediaIconUnfilledCheveronDown2 style={{ transform: "scale(0.800, 0.800)", transformOrigin: "0 0" }} />}</div>
          )}
        </div>
        )}
      </div>
    </div>
  );
  const __body7 = () => (
    <div className={props.className} style={{
      width: 224,
      height: 32,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "rgb(249,250,251)",
      display: "flex",
      flexDirection: "row",
      padding: "8px 8px 8px 8px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        gap: 12,
        alignItems: "center",
        flexWrap: "nowrap",
        flexGrow: 1,
      }}>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 4,
          alignItems: "center",
          flexWrap: "wrap",
          alignContent: "space-between",
          flexGrow: 1,
        }}>
          {props.showIndicator && (
          <div style={{
              position: "relative",
              width: 6,
              height: 6,
              flexShrink: 0,
            }}>{props.icon1 ?? <DotIndicators2 type={"online"} size={"xs"} />}</div>
          )}
          {props.showLeadingIcon && (
          <div style={{
              position: "relative",
              width: 20,
              height: 20,
              flexShrink: 0,
            }}>{props.leadingIcon ?? <MediaIconUnfilledPlaceholder3 />}</div>
          )}
          <span style={{
            position: "relative",
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
            fontWeight: 500,
            fontSize: 12,
            lineHeight: "14px",
            color: "rgb(55,65,81)",
            flexGrow: 1,
          }}>{props.label}</span>
        </div>
        {props.showRightContent && (
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 8,
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          {props.showBadge && (
          <div style={{
              position: "relative",
              height: 20,
              width: 28,
              flexShrink: 0,
            }}>{props.icon2 ?? <Badge8 showIconLeft={false} label={"00"} showIconRight={false} shape={"pill"} state={"default"} size={"sm"} style2={"accent"} type={"neutral"} />}</div>
          )}
          {props.showTrailingIcon && (
          <div style={{
              position: "relative",
              width: 16,
              height: 16,
              flexShrink: 0,
            }}>{props.trailingIcon ?? <MediaIconUnfilledCheveronDown2 style={{ transform: "scale(0.800, 0.800)", transformOrigin: "0 0" }} />}</div>
          )}
        </div>
        )}
      </div>
    </div>
  );
  const __body8 = () => (
    <div className={props.className} style={{
      width: 224,
      height: 40,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "rgb(249,250,251)",
      display: "flex",
      flexDirection: "row",
      padding: "8px 12px 8px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        gap: 12,
        alignItems: "center",
        flexWrap: "nowrap",
        flexGrow: 1,
      }}>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 4,
          alignItems: "center",
          flexWrap: "wrap",
          alignContent: "space-between",
          flexGrow: 1,
        }}>
          {props.showIndicator && (
          <div style={{
              position: "relative",
              width: 6,
              height: 6,
              flexShrink: 0,
            }}>{props.icon1 ?? <DotIndicators2 type={"primary"} size={"xs"} />}</div>
          )}
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "row",
            gap: 8,
            alignItems: "center",
            flexWrap: "nowrap",
            flexGrow: 1,
          }}>
            {props.showLeadingIcon && (
            <div style={{
                position: "relative",
                width: 24,
                height: 24,
                flexShrink: 0,
              }}>{props.leadingIcon ?? <MediaIconUnfilledPlaceholder3 style={{ transform: "scale(1.200, 1.200)", transformOrigin: "0 0" }} />}</div>
            )}
            <span style={{
              position: "relative",
              fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
              fontWeight: 500,
              fontSize: 14,
              lineHeight: "16px",
              color: "rgb(55,65,81)",
              flexGrow: 1,
            }}>{props.label}</span>
          </div>
        </div>
        {props.showRightContent && (
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 8,
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          {props.showBadge && (
          <Badge8
            style={{ position: "relative", flexShrink: 0 }}
            showIconLeft={false}
            label={"00"}
            showIconRight={false}
            shape={"pill"}
            state={"default"}
            size={"md"}
            style2={"accent"}
            type={"neutral"}
          />
          )}
          {props.showTrailingIcon && (
          <div style={{
              position: "relative",
              width: 20,
              height: 20,
              flexShrink: 0,
            }}>{props.trailingIcon ?? <MediaIconUnfilledCheveronDown2 />}</div>
          )}
        </div>
        )}
      </div>
    </div>
  );
  const __body9 = () => (
    <div className={props.className} style={{
      width: 224,
      height: 36,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "row",
      padding: "8px 12px 8px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "nowrap",
        flexGrow: 1,
        alignSelf: "stretch",
      }}>
        <span style={{
          position: "relative",
          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
          fontWeight: 500,
          fontSize: 14,
          lineHeight: "16px",
          color: "rgb(107,114,128)",
          flexGrow: 1,
        }}>{props.label}</span>
        {props.showRightContent && (
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 8,
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>
          {props.showBadge && (
          <Badge8
            style={{
              position: "relative",
              flexShrink: 0,
              alignSelf: "stretch",
              height: "auto",
            }}
            showIconLeft={false}
            label={"00"}
            showIconRight={false}
            shape={"pill"}
            state={"default"}
            size={"sm"}
            style2={"accent"}
            type={"neutral"}
          />
          )}
          {props.showTrailingIcon && (
          <div style={{
              position: "relative",
              width: 16,
              height: 16,
              flexShrink: 0,
            }}>{props.trailingIcon ?? <MediaIconUnfilledCheveronDown2 style={{ transform: "scale(0.800, 0.800)", transformOrigin: "0 0" }} />}</div>
          )}
        </div>
        )}
      </div>
    </div>
  );
  const __body10 = () => (
    <div className={props.className} style={{
      width: 224,
      height: 32,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "row",
      padding: "8px 12px 8px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "nowrap",
        flexGrow: 1,
      }}>
        <span style={{
          position: "relative",
          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
          fontWeight: 500,
          fontSize: 12,
          lineHeight: "14px",
          color: "rgb(107,114,128)",
          flexGrow: 1,
        }}>{props.label}</span>
        {props.showRightContent && (
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 8,
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          {props.showBadge && (
          <div style={{
              position: "relative",
              height: 20,
              width: 28,
              flexShrink: 0,
            }}>{props.icon1 ?? <Badge8 showIconLeft={false} label={"00"} showIconRight={false} shape={"pill"} state={"default"} size={"sm"} style2={"accent"} type={"neutral"} />}</div>
          )}
          {props.showTrailingIcon && (
          <div style={{
              position: "relative",
              width: 16,
              height: 16,
              flexShrink: 0,
            }}>{props.trailingIcon ?? <MediaIconUnfilledCheveronDown2 style={{ transform: "scale(0.800, 0.800)", transformOrigin: "0 0" }} />}</div>
          )}
        </div>
        )}
      </div>
    </div>
  );
  const __body11 = () => (
    <div className={props.className} style={{
      width: 224,
      height: 40,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "row",
      gap: 8,
      padding: "8px 12px 8px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "nowrap",
        flexGrow: 1,
        alignSelf: "stretch",
      }}>
        <span style={{
          position: "relative",
          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
          fontWeight: 500,
          fontSize: 14,
          lineHeight: "16px",
          color: "rgb(107,114,128)",
          flexGrow: 1,
        }}>{props.label}</span>
        {props.showRightContent && (
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 8,
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>
          {props.showBadge && (
          <Badge8
            style={{
              position: "relative",
              flexShrink: 0,
              alignSelf: "stretch",
              height: "auto",
            }}
            showIconLeft={false}
            label={"00"}
            showIconRight={false}
            shape={"pill"}
            state={"default"}
            size={"md"}
            style2={"accent"}
            type={"neutral"}
          />
          )}
          {props.showTrailingIcon && (
          <div style={{
              position: "relative",
              width: 20,
              height: 20,
              flexShrink: 0,
            }}>{props.trailingIcon ?? <MediaIconUnfilledCheveronDown2 />}</div>
          )}
        </div>
        )}
      </div>
    </div>
  );
  const __body12 = () => (
    <div className={props.className} style={{
      width: 224,
      height: 36,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "row",
      padding: "8px 12px 8px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "nowrap",
        flexGrow: 1,
        alignSelf: "stretch",
      }}>
        <span style={{
          position: "relative",
          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
          fontWeight: 500,
          fontSize: 14,
          lineHeight: "16px",
          color: "rgb(67,56,202)",
          flexGrow: 1,
        }}>{props.label}</span>
        {props.showRightContent && (
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 8,
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>
          {props.showBadge && (
          <Badge8
            style={{
              position: "relative",
              flexShrink: 0,
              alignSelf: "stretch",
              height: "auto",
            }}
            showIconLeft={false}
            label={"00"}
            showIconRight={false}
            shape={"pill"}
            state={"default"}
            size={"sm"}
            style2={"accent"}
            type={"primary"}
          />
          )}
          {props.showTrailingIcon && (
          <div style={{
              position: "relative",
              width: 16,
              height: 16,
              flexShrink: 0,
            }}>{props.trailingIcon ?? <MediaIconUnfilledCheveronDown2 style={{ transform: "scale(0.800, 0.800)", transformOrigin: "0 0" }} />}</div>
          )}
        </div>
        )}
      </div>
    </div>
  );
  const __body13 = () => (
    <div className={props.className} style={{
      width: 224,
      height: 32,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "row",
      padding: "8px 12px 8px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "nowrap",
        flexGrow: 1,
      }}>
        <span style={{
          position: "relative",
          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
          fontWeight: 500,
          fontSize: 12,
          lineHeight: "14px",
          color: "rgb(67,56,202)",
          flexGrow: 1,
        }}>{props.label}</span>
        {props.showRightContent && (
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 8,
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          {props.showBadge && (
          <div style={{
              position: "relative",
              height: 20,
              width: 28,
              flexShrink: 0,
            }}>{props.icon1 ?? <Badge8 showIconLeft={false} label={"00"} showIconRight={false} shape={"pill"} state={"default"} size={"sm"} style2={"accent"} type={"primary"} />}</div>
          )}
          {props.showTrailingIcon && (
          <div style={{
              position: "relative",
              width: 16,
              height: 16,
              flexShrink: 0,
            }}>{props.trailingIcon ?? <MediaIconUnfilledCheveronDown2 style={{ transform: "scale(0.800, 0.800)", transformOrigin: "0 0" }} />}</div>
          )}
        </div>
        )}
      </div>
    </div>
  );
  const __body14 = () => (
    <div className={props.className} style={{
      width: 224,
      height: 40,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "row",
      padding: "8px 12px 8px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "nowrap",
        flexGrow: 1,
        alignSelf: "stretch",
      }}>
        <span style={{
          position: "relative",
          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
          fontWeight: 500,
          fontSize: 14,
          lineHeight: "16px",
          color: "rgb(67,56,202)",
          flexGrow: 1,
        }}>{props.label}</span>
        {props.showRightContent && (
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 8,
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>
          {props.showBadge && (
          <Badge8
            style={{
              position: "relative",
              flexShrink: 0,
              alignSelf: "stretch",
              height: "auto",
            }}
            showIconLeft={false}
            label={"00"}
            showIconRight={false}
            shape={"pill"}
            state={"default"}
            size={"md"}
            style2={"accent"}
            type={"primary"}
          />
          )}
          {props.showTrailingIcon && (
          <div style={{
              position: "relative",
              width: 20,
              height: 20,
              flexShrink: 0,
            }}>{props.trailingIcon ?? <MediaIconUnfilledCheveronDown2 />}</div>
          )}
        </div>
        )}
      </div>
    </div>
  );
  const __body15 = () => (
    <div className={props.className} style={{
      width: 224,
      height: 36,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "rgb(249,250,251)",
      display: "flex",
      flexDirection: "row",
      padding: "8px 12px 8px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "nowrap",
        flexGrow: 1,
        alignSelf: "stretch",
      }}>
        <span style={{
          position: "relative",
          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
          fontWeight: 500,
          fontSize: 14,
          lineHeight: "16px",
          color: "rgb(107,114,128)",
          flexGrow: 1,
        }}>{props.label}</span>
        {props.showRightContent && (
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 8,
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>
          {props.showBadge && (
          <Badge8
            style={{
              position: "relative",
              flexShrink: 0,
              alignSelf: "stretch",
              height: "auto",
            }}
            showIconLeft={false}
            label={"00"}
            showIconRight={false}
            shape={"pill"}
            state={"default"}
            size={"sm"}
            style2={"accent"}
            type={"neutral"}
          />
          )}
          {props.showTrailingIcon && (
          <div style={{
              position: "relative",
              width: 16,
              height: 16,
              flexShrink: 0,
            }}>{props.trailingIcon ?? <MediaIconUnfilledCheveronDown2 style={{ transform: "scale(0.800, 0.800)", transformOrigin: "0 0" }} />}</div>
          )}
        </div>
        )}
      </div>
    </div>
  );
  const __body16 = () => (
    <div className={props.className} style={{
      width: 224,
      height: 32,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "rgb(249,250,251)",
      display: "flex",
      flexDirection: "row",
      padding: "8px 12px 8px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "nowrap",
        flexGrow: 1,
      }}>
        <span style={{
          position: "relative",
          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
          fontWeight: 500,
          fontSize: 12,
          lineHeight: "14px",
          color: "rgb(107,114,128)",
          flexGrow: 1,
        }}>{props.label}</span>
        {props.showRightContent && (
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 8,
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          {props.showBadge && (
          <div style={{
              position: "relative",
              height: 20,
              width: 28,
              flexShrink: 0,
            }}>{props.icon1 ?? <Badge8 showIconLeft={false} label={"00"} showIconRight={false} shape={"pill"} state={"default"} size={"sm"} style2={"accent"} type={"neutral"} />}</div>
          )}
          {props.showTrailingIcon && (
          <div style={{
              position: "relative",
              width: 16,
              height: 16,
              flexShrink: 0,
            }}>{props.trailingIcon ?? <MediaIconUnfilledCheveronDown2 style={{ transform: "scale(0.800, 0.800)", transformOrigin: "0 0" }} />}</div>
          )}
        </div>
        )}
      </div>
    </div>
  );
  const __body17 = () => (
    <div className={props.className} style={{
      width: 224,
      height: 40,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "rgb(249,250,251)",
      display: "flex",
      flexDirection: "row",
      gap: 8,
      padding: "8px 12px 8px 40px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "nowrap",
        flexGrow: 1,
        alignSelf: "stretch",
      }}>
        <span style={{
          position: "relative",
          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
          fontWeight: 500,
          fontSize: 14,
          lineHeight: "16px",
          color: "rgb(107,114,128)",
          flexGrow: 1,
        }}>{props.label}</span>
        {props.showRightContent && (
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 8,
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>
          {props.showBadge && (
          <Badge8
            style={{
              position: "relative",
              flexShrink: 0,
              alignSelf: "stretch",
              height: "auto",
            }}
            showIconLeft={false}
            label={"00"}
            showIconRight={false}
            shape={"pill"}
            state={"default"}
            size={"md"}
            style2={"accent"}
            type={"neutral"}
          />
          )}
          {props.showTrailingIcon && (
          <div style={{
              position: "relative",
              width: 20,
              height: 20,
              flexShrink: 0,
            }}>{props.trailingIcon ?? <MediaIconUnfilledCheveronDown2 />}</div>
          )}
        </div>
        )}
      </div>
    </div>
  );
  const __impls = {
    // figma: Type=Main, Rest=Default, Size=Medium
    "type=main|rest=default|size=md": __body0,
    // figma: Type=Main, Rest=Default, Size=Small
    "type=main|rest=default|size=sm": __body1,
    // figma: Type=Main, Rest=Default, Size=Large
    "type=main|rest=default|size=lg": __body2,
    // figma: Type=Main, Rest=Active, Size=Medium
    "type=main|rest=active|size=md": __body3,
    // figma: Type=Main, Rest=Active, Size=Small
    "type=main|rest=active|size=sm": __body4,
    // figma: Type=Main, Rest=Active, Size=Large
    "type=main|rest=active|size=lg": __body5,
    // figma: Type=Main, Rest=Hovered, Size=Medium
    "type=main|rest=hovered|size=md": __body6,
    // figma: Type=Main, Rest=Hovered, Size=Small
    "type=main|rest=hovered|size=sm": __body7,
    // figma: Type=Main, Rest=Hovered, Size=Large
    "type=main|rest=hovered|size=lg": __body8,
    // figma: Type=Sub, Rest=Default, Size=Medium
    "type=sub|rest=default|size=md": __body9,
    // figma: Type=Sub, Rest=Default, Size=Small
    "type=sub|rest=default|size=sm": __body10,
    // figma: Type=Sub, Rest=Default, Size=Large
    "type=sub|rest=default|size=lg": __body11,
    // figma: Type=Sub, Rest=Active, Size=Medium
    "type=sub|rest=active|size=md": __body12,
    // figma: Type=Sub, Rest=Active, Size=Small
    "type=sub|rest=active|size=sm": __body13,
    // figma: Type=Sub, Rest=Active, Size=Large
    "type=sub|rest=active|size=lg": __body14,
    // figma: Type=Sub, Rest=Hovered, Size=Medium
    "type=sub|rest=hovered|size=md": __body15,
    // figma: Type=Sub, Rest=Hovered, Size=Small
    "type=sub|rest=hovered|size=sm": __body16,
    // figma: Type=Sub, Rest=Hovered, Size=Large
    "type=sub|rest=hovered|size=lg": __body17,
  };
  return (__impls[__vkey(props)] ?? __body2)();
}
export default SidebarNavigationMenuItems2;
