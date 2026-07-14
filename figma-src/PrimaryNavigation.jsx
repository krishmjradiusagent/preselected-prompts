import { Arrow } from './Arrow.jsx';
import { ButtonWeb } from './ButtonWeb.jsx';
import { NavDropdownItem } from './NavDropdownItem.jsx';
import { NavItems } from './NavItems.jsx';
import { PremiumUser } from './PremiumUser.jsx';
import { RadiusAgentRealty } from './RadiusAgentRealty.jsx';
import { RadiusLogo } from './RadiusLogo.jsx';

// figma node: 94:688 Primary Navigation (6 variants)
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "state=" + __venc(p.state);

export function PrimaryNavigation(_p = {}) {
  const props = { ..._p, state: _p.state ?? "non premium" };
  const __body0 = () => (
    <div className={props.className} style={{
      width: 1440,
      height: 80,
      overflow: "hidden",
      boxShadow: "inset 0 0 0 1px rgb(255,255,255)",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 1440,
        height: 80,
        backgroundColor: "rgb(255,255,255)",
        boxShadow: "0px 4px 4px 0px rgba(0,0,0,0.25)",
      }} />
      <div style={{
        position: "absolute",
        left: 1185,
        top: 0,
        width: 1,
        height: 80,
        backgroundColor: "rgb(239,239,239)",
      }} />
      <NavItems
        style={{
          position: "absolute",
          left: 630,
          top: 32,
          width: 498,
        }}
        property1={"default"}
      />
      <div style={{
          position: "absolute",
          left: 20,
          top: 25.158,
          width: 137.93,
          height: 29.685,
        }}>
        <RadiusAgentRealty
          style={{ transform: "scale(0.300, 0.300)", transformOrigin: "0 0" }}
          version={"default"}
        />
      </div>
      <div style={{
        position: "absolute",
        left: 1211,
        top: 16,
        width: 214,
        display: "flex",
        flexDirection: "row",
        gap: 16,
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "nowrap",
      }}>
        <div style={{
          position: "relative",
          width: 182,
          height: 48,
          flexShrink: 0,
        }}>
          <div style={{
            position: "absolute",
            left: 0,
            top: 0,
            display: "flex",
            flexDirection: "row",
            gap: 16,
            alignItems: "center",
            flexWrap: "nowrap",
          }}>
            <div className="fig-asset-14441018a55517ba" style={{
              position: "relative",
              width: 48,
              height: 48,
              borderRadius: "50%",
              flexShrink: 0,
            }} />
            <div style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              gap: 2,
              justifyContent: "center",
              alignItems: "flex-start",
              flexWrap: "nowrap",
              flexShrink: 0,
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
              }}>{props.text1 ?? "Vanessa Brown"}</span>
            </div>
          </div>
        </div>
        <div style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 16,
            height: 16,
            transform: "matrix(0,-1,1,0,198,32)",
            transformOrigin: "0 0",
          }}>{props.icon1 ?? <Arrow direction={"left"} size={"16"} />}</div>
      </div>
    </div>
  );
  const __body1 = () => (
    <div className={props.className} style={{
      width: 1440,
      height: 80,
      backgroundColor: "rgb(255,255,255)",
      boxShadow: "0px 4px 8px 0px rgba(0,0,0,0.05)",
      display: "flex",
      flexDirection: "column",
      gap: 9,
      padding: "0px 33px 0px 33px",
      justifyContent: "center",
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
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <div style={{
          position: "relative",
          width: 429,
          display: "flex",
          flexDirection: "row",
          gap: 74,
          alignItems: "flex-start",
          flexWrap: "nowrap",
          flexShrink: 0,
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
          }}>{props.text1 ?? "For Teams"}</span>
          <span style={{
            position: "relative",
            fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
            fontWeight: 400,
            fontSize: 16,
            whiteSpace: "nowrap",
            lineHeight: "16px",
            color: "rgb(48,48,48)",
            flexShrink: 0,
          }}>{props.text2 ?? "For Individuals"}</span>
          <NavDropdownItem
            style={{ position: "relative", width: 129, flexShrink: 0 }}
            text1={"Pricing"}
            state={"default"}
          />
        </div>
        <div style={{
            position: "relative",
            width: 172,
            height: 37.017,
            flexShrink: 0,
          }}>
          <RadiusAgentRealty
            style={{ transform: "scale(0.374, 0.374)", transformOrigin: "0 0" }}
            version={"default"}
          />
        </div>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 74,
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          <NavDropdownItem
            style={{ position: "relative", width: 129, flexShrink: 0 }}
            text1={"Community"}
            state={"default"}
          />
          <NavDropdownItem
            style={{ position: "relative", width: 129, flexShrink: 0 }}
            text1={"Jobs"}
            state={"default"}
          />
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "row",
            gap: 20,
            alignItems: "center",
            flexWrap: "nowrap",
            flexShrink: 0,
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
            }}>{props.text3 ?? "Log In"}</span>
            <ButtonWeb
              style={{
                position: "relative",
                width: 84.193,
                height: 36.907,
                flexShrink: 0,
              }}
              text1={"Apply"}
              color={"colored"}
              state={"hover"}
              icon={false}
              size={"sm"}
            />
          </div>
        </div>
      </div>
    </div>
  );
  const __body2 = () => (
    <div className={props.className} style={{
      width: 1440,
      height: 80,
      overflow: "hidden",
      backgroundColor: "rgb(255,255,255)",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
          position: "absolute",
          left: 634,
          top: 21.491,
          width: 172,
          height: 37.017,
        }}>
        <RadiusAgentRealty
          style={{ transform: "scale(0.374, 0.374)", transformOrigin: "0 0" }}
          version={"default"}
        />
      </div>
    </div>
  );
  const __body3 = () => (
    <div className={props.className} style={{
      width: 1440,
      height: 80,
      overflow: "hidden",
      boxShadow: "inset 0 0 0 1px rgb(255,255,255), 0px 4px 8px 0px rgba(0,0,0,0.05)",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 1440,
        height: 80,
        backgroundColor: "rgb(255,255,255)",
        boxShadow: "0px 4px 4px 0px rgba(0,0,0,0.25)",
      }} />
      <div style={{
        position: "absolute",
        left: 1186,
        top: 0,
        width: 1,
        height: 80,
        backgroundColor: "rgb(239,239,239)",
      }} />
      <div style={{
        position: "absolute",
        left: 1203,
        top: 11,
        width: 182,
        height: 48,
      }} />
      <div style={{
          position: "absolute",
          left: 19,
          top: 17,
          width: 164,
          height: 36,
        }}>
        <RadiusLogo
          style={{ transform: "scale(0.352, 0.353)", transformOrigin: "0 0" }}
          logoColor={"default"}
        />
      </div>
      <div style={{
        position: "absolute",
        left: 876,
        top: 32,
        display: "flex",
        flexDirection: "row",
        gap: 32,
        justifyContent: "flex-end",
        alignItems: "center",
        flexWrap: "nowrap",
      }}>
        <NavItems
          style={{ position: "relative", width: 273, flexShrink: 0 }}
          text2={"Our Community"}
          property1={"default"}
        />
      </div>
      <div style={{
        position: "absolute",
        left: 1206,
        top: 16,
        width: 210,
        display: "flex",
        flexDirection: "row",
        gap: 16,
        alignItems: "center",
        flexWrap: "nowrap",
      }}>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 16,
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          <div className="fig-asset-14441018a55517ba" style={{
            position: "relative",
            width: 48,
            height: 48,
            borderRadius: "50%",
            flexShrink: 0,
          }} />
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: 5,
            justifyContent: "center",
            alignItems: "flex-start",
            flexWrap: "nowrap",
            flexShrink: 0,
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
            }}>{props.text1 ?? "Vanessa Brown"}</span>
            <div style={{
              position: "relative",
              display: "flex",
              flexDirection: "row",
              gap: 5,
              alignItems: "center",
              flexWrap: "nowrap",
              flexShrink: 0,
            }}>
              <div style={{
                  position: "relative",
                  width: 12,
                  height: 12,
                  flexShrink: 0,
                }}>{props.icon1 ?? <PremiumUser />}</div>
              <span style={{
                position: "relative",
                fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 400,
                fontSize: 12,
                whiteSpace: "nowrap",
                lineHeight: "100%",
                color: "rgb(48,48,48)",
                flexShrink: 0,
              }}>{props.text2 ?? "Radius Agent"}</span>
            </div>
          </div>
        </div>
        <div style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 16,
            height: 16,
            transform: "matrix(0,-1,1,0,194,32)",
            transformOrigin: "0 0",
          }}>{props.icon2 ?? <Arrow direction={"left"} size={"16"} />}</div>
      </div>
      <div style={{
          position: "absolute",
          left: 20,
          top: 25.158,
          width: 137.93,
          height: 29.685,
        }}>
        <RadiusAgentRealty
          style={{ transform: "scale(0.300, 0.300)", transformOrigin: "0 0" }}
          version={"default"}
        />
      </div>
    </div>
  );
  const __body4 = () => (
    <div className={props.className} style={{
      width: 1440,
      height: 80,
      overflow: "hidden",
      boxShadow: "inset 0 0 0 1px rgb(255,255,255)",
      position: "relative",
      color: "rgb(48,48,48)",
      ...props.style,
    }}>
      <div style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 1440,
        height: 80,
        backgroundColor: "rgb(255,255,255)",
        boxShadow: "0px 4px 4px 0px rgba(0,0,0,0.25)",
      }} />
      <div style={{
        position: "absolute",
        left: 1186,
        top: 0,
        width: 1,
        height: 80,
        backgroundColor: "rgb(239,239,239)",
      }} />
      <div style={{
        position: "absolute",
        left: 1203,
        top: 11,
        width: 182,
        height: 48,
      }} />
      <div style={{
        position: "absolute",
        left: 651,
        top: 32,
        display: "flex",
        flexDirection: "row",
        gap: 32,
        justifyContent: "flex-end",
        alignItems: "center",
        flexWrap: "nowrap",
      }}>
        <NavItems
          style={{ position: "relative", width: 498, flexShrink: 0 }}
          text2={"Our Community"}
          property1={"default"}
        />
      </div>
      <div style={{
        position: "absolute",
        left: 1206,
        top: 16,
        width: 210,
        display: "flex",
        flexDirection: "row",
        gap: 16,
        alignItems: "center",
        flexWrap: "nowrap",
      }}>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 16,
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          <div className="fig-asset-14441018a55517ba" style={{
            position: "relative",
            width: 48,
            height: 48,
            borderRadius: "50%",
            flexShrink: 0,
          }} />
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: 5,
            justifyContent: "center",
            alignItems: "flex-start",
            flexWrap: "nowrap",
            flexShrink: 0,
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
            }}>{props.text1 ?? "Vanessa Brown"}</span>
            <div style={{
              position: "relative",
              display: "flex",
              flexDirection: "row",
              gap: 5,
              alignItems: "center",
              flexWrap: "nowrap",
              flexShrink: 0,
            }}>
              <div style={{
                  position: "relative",
                  width: 12,
                  height: 12,
                  flexShrink: 0,
                }}>{props.icon1 ?? <PremiumUser />}</div>
              <span style={{
                position: "relative",
                fontFamily: "\"ATC Arquette\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 400,
                fontSize: 12,
                whiteSpace: "nowrap",
                lineHeight: "100%",
                color: "rgb(48,48,48)",
                flexShrink: 0,
              }}>{props.text2 ?? "Radius Agent"}</span>
            </div>
          </div>
        </div>
        <div style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 16,
            height: 16,
            transform: "matrix(0,-1,1,0,194,32)",
            transformOrigin: "0 0",
          }}>{props.icon2 ?? <Arrow direction={"left"} size={"16"} />}</div>
      </div>
      <div style={{
        position: "absolute",
        left: 20,
        top: 17.163,
        display: "flex",
        flexDirection: "row",
        gap: 25,
        alignItems: "center",
        flexWrap: "nowrap",
      }}>
        <div style={{
            position: "relative",
            width: 137.93,
            height: 29.685,
            flexShrink: 0,
          }}>
          <RadiusAgentRealty
            style={{ transform: "scale(0.300, 0.300)", transformOrigin: "0 0" }}
            version={"default"}
          />
        </div>
        <svg width={1} height={31.880} viewBox="-0.500 0 1 31.880" fill="none" style={{
          position: "relative",
          width: 1,
          height: 31.88,
          flexShrink: 0,
        }}>
          <path d={"M 0 0 L -0.5 0 L -0.5 31.88 L 0 31.88 L 0.5 31.88 L 0.5 0 L 0 0 Z"} fill="currentColor" fillRule="nonzero" />
        </svg>
        <div className="fig-asset-358e79d0f06217cc-0f360c73" style={{
          position: "relative",
          width: 139.784,
          height: 45.674,
          flexShrink: 0,
        }} />
      </div>
    </div>
  );
  const __body5 = () => (
    <div className={props.className} style={{
      width: 1440,
      height: 80,
      overflow: "hidden",
      backgroundColor: "rgb(255,255,255)",
      boxShadow: "0px 4px 8px 0px rgba(0,0,0,0.05)",
      position: "relative",
      color: "rgb(59,96,228)",
      ...props.style,
    }}>
      <div style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 1440,
        height: 80,
        boxShadow: "0px 4px 4px 0px rgba(0,0,0,0.25)",
      }} />
      <div style={{
        position: "absolute",
        left: 1186,
        top: 0,
        width: 1,
        height: 80,
        backgroundColor: "rgb(239,239,239)",
      }} />
      <div style={{
        position: "absolute",
        left: 1203,
        top: 11,
        width: 182,
        height: 48,
      }} />
      <NavItems
        style={{
          position: "absolute",
          left: 631,
          top: 32,
          width: 498,
        }}
        property1={"default"}
      />
      <div style={{
        position: "absolute",
        left: 1206,
        top: 16,
        width: 210,
        display: "flex",
        flexDirection: "row",
        gap: 16,
        alignItems: "center",
        flexWrap: "nowrap",
      }}>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          gap: 16,
          alignItems: "center",
          flexWrap: "nowrap",
          flexShrink: 0,
        }}>
          <div className="fig-asset-14441018a55517ba" style={{
            position: "relative",
            width: 48,
            height: 48,
            borderRadius: "50%",
            flexShrink: 0,
          }} />
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: 2,
            justifyContent: "center",
            alignItems: "flex-start",
            flexWrap: "nowrap",
            flexShrink: 0,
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
            }}>{props.text1 ?? "Vanessa Brown"}</span>
          </div>
        </div>
        <div style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 16,
            height: 16,
            transform: "matrix(0,-1,1,0,194,32)",
            transformOrigin: "0 0",
          }}>{props.icon1 ?? <Arrow direction={"left"} size={"16"} />}</div>
      </div>
      <div style={{
        position: "absolute",
        left: 884,
        top: -21,
        width: 66,
        height: 33,
      }}>
        <svg width={65.824} height={32.825} viewBox="0 0 65.824 32.825" fill="none" style={{
          position: "absolute",
          left: -3,
          top: 0.088,
          width: 65.824,
          height: 32.825,
        }}>
          <path d={"M 66.824 0 C 66.824 -0.552 66.377 -1 65.824 -1 C 65.272 -1 64.824 -0.552 64.824 0 L 65.824 0 L 66.824 0 Z M 1 0 C 1 -0.552 0.552 -1 0 -1 C -0.552 -1 -1 -0.552 -1 0 L 0 0 L 1 0 Z M 65.824 0 L 64.824 0 C 64.824 17.574 50.539 31.825 32.912 31.825 L 32.912 32.825 L 32.912 33.825 C 51.639 33.825 66.824 18.683 66.824 0 L 65.824 0 Z M 32.912 32.825 L 32.912 31.825 C 15.285 31.825 1 17.574 1 0 L 0 0 L -1 0 C -1 18.683 14.186 33.825 32.912 33.825 L 32.912 32.825 Z"} fill="currentColor" fillRule="nonzero" />
        </svg>
      </div>
      <div style={{
          position: "absolute",
          left: 20,
          top: 25.158,
          width: 137.93,
          height: 29.685,
        }}>
        <RadiusAgentRealty
          style={{ transform: "scale(0.300, 0.300)", transformOrigin: "0 0" }}
          version={"default"}
        />
      </div>
    </div>
  );
  const __impls = {
    // figma: State = Non Premium
    "state=non premium": __body0,
    // figma: State=Logged Out
    "state=logged out": __body1,
    // figma: State = No Links
    "state=no links": __body2,
    // figma: State=Agent Logged In
    "state=agent logged in": __body3,
    // figma: State=Team Member Logged In
    "state=team member logged in": __body4,
    // figma: State=Network Logged In
    "state=network logged in": __body5,
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
export default PrimaryNavigation;
