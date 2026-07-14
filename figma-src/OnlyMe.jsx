import { Badge8 } from './Badge8.jsx';
import { Button8 } from './Button8.jsx';
import { DropdownBaseItems2 } from './DropdownBaseItems2.jsx';
import { FileUploadPrompts } from './FileUploadPrompts.jsx';
import { InputFieldTextField } from './InputFieldTextField.jsx';
import { MediaIconFilledPlus } from './MediaIconFilledPlus.jsx';
import { MediaIconUnfilledFilter2 } from './MediaIconUnfilledFilter2.jsx';
import { MediaIconUnfilledPlaceholder3 } from './MediaIconUnfilledPlaceholder3.jsx';
import { MediaIconUnfilledSelector2 } from './MediaIconUnfilledSelector2.jsx';
import { MediaIconUnfilledX2 } from './MediaIconUnfilledX2.jsx';
import { MediaIconUnfilledX3 } from './MediaIconUnfilledX3.jsx';
import { PrimaryNavigation } from './PrimaryNavigation.jsx';
import { SideBar2 } from './SideBar2.jsx';
import { Web } from './Web.jsx';

// figma node: 94:35975 Only me
export function OnlyMe(_p = {}) {
  const props = _p;
  return (
    <div className={props.className} style={{
      width: 1440,
      height: 2017,
      overflow: "hidden",
      backgroundColor: "rgb(255,255,255)",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1441,
          height: 70,
        }}>
        <PrimaryNavigation
          style={{ transform: "scale(1.001, 0.875)", transformOrigin: "0 0" }}
          state={"agent logged in"}
        />
      </div>
      <div style={{
        position: "absolute",
        left: 0,
        top: 64,
        width: 1441,
        height: 1964,
        display: "flex",
        flexDirection: "row",
        alignItems: "flex-start",
        flexWrap: "nowrap",
      }}>
        <SideBar2
          style={{
            position: "relative",
            width: 72,
            flexShrink: 0,
            alignSelf: "stretch",
            height: "auto",
          }}
          property1={"new| collapsed"}
        />
        <div style={{
          position: "relative",
          width: 1369,
          display: "flex",
          flexDirection: "column",
          gap: 28,
          padding: "33px 0px 33px 0px",
          alignItems: "flex-start",
          flexWrap: "nowrap",
          boxSizing: "border-box",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "row",
            gap: 40,
            padding: "0px 32px 0px 32px",
            alignItems: "center",
            flexWrap: "nowrap",
            boxSizing: "border-box",
            flexShrink: 0,
            alignSelf: "stretch",
          }}>
            <span style={{
              position: "relative",
              fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
              fontWeight: 600,
              fontSize: 24,
              lineHeight: 1.350000023841858,
              letterSpacing: "-0.020em",
              color: "var(--global-mapping-gray-700)",
              flexGrow: 1,
            }}>Mel Prospecting</span>
            <MediaIconUnfilledX3 style={{
                position: "relative",
                width: 20,
                height: 20,
                flexShrink: 0,
              }} />
          </div>
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            flexWrap: "nowrap",
            flexGrow: 1,
            alignSelf: "stretch",
          }}>
            <div style={{
              position: "relative",
              height: 1537,
              borderRadius: 9,
              backgroundColor: "rgb(255,255,255)",
              display: "flex",
              flexDirection: "column",
              gap: 24,
              padding: "16px 18px 16px 18px",
              alignItems: "flex-start",
              flexWrap: "nowrap",
              boxSizing: "border-box",
              flexShrink: 0,
              alignSelf: "stretch",
            }}>
              <Web
                style={{
                  position: "relative",
                  flexShrink: 0,
                  alignSelf: "stretch",
                  width: "auto",
                }}
                assignTo={"assign to — only me"}
              />
              <div style={{
                position: "relative",
                borderRadius: 8,
                backgroundColor: "rgb(255,255,255)",
                boxShadow: "inset 0 0 0 1px rgb(229,231,235)",
                display: "flex",
                flexDirection: "column",
                gap: 12,
                padding: "16px 16px 16px 16px",
                alignItems: "flex-start",
                flexWrap: "nowrap",
                boxSizing: "border-box",
                flexShrink: 0,
                alignSelf: "stretch",
              }}>
                <div style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  alignItems: "flex-start",
                  flexWrap: "nowrap",
                  flexShrink: 0,
                  alignSelf: "stretch",
                }}>
                  <span style={{
                    position: "relative",
                    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                    fontWeight: 500,
                    fontSize: 14,
                    lineHeight: "16px",
                    color: "rgb(17,24,39)",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>Select Client *</span>
                  <div style={{
                    position: "relative",
                    height: 40,
                    overflow: "hidden",
                    borderRadius: 8,
                    backgroundColor: "rgb(255,255,255)",
                    boxShadow: "inset 0 0 0 1px rgb(229,231,235)",
                    display: "flex",
                    flexDirection: "row",
                    gap: 12,
                    padding: "8px 12px 8px 12px",
                    alignItems: "center",
                    flexWrap: "nowrap",
                    boxSizing: "border-box",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>
                    <div style={{
                      position: "relative",
                      display: "flex",
                      flexDirection: "row",
                      gap: 8,
                      alignItems: "center",
                      flexWrap: "nowrap",
                      flexGrow: 1,
                    }}>
                      <MediaIconUnfilledPlaceholder3 style={{
                          position: "relative",
                          width: 20,
                          height: 20,
                          flexShrink: 0,
                        }} />
                      <div style={{
                        position: "relative",
                        width: 34,
                        display: "flex",
                        flexDirection: "row",
                        gap: 2,
                        alignItems: "center",
                        flexWrap: "nowrap",
                        flexShrink: 0,
                      }}>
                        <span style={{
                          position: "relative",
                          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                          fontWeight: 400,
                          fontSize: 14,
                          whiteSpace: "nowrap",
                          lineHeight: "16px",
                          color: "rgb(156,163,175)",
                          flexShrink: 0,
                        }}>Placeholder</span>
                      </div>
                    </div>
                    <div style={{
                      position: "relative",
                      width: 20,
                      display: "flex",
                      flexDirection: "row",
                      gap: 4,
                      alignItems: "center",
                      flexWrap: "nowrap",
                      flexShrink: 0,
                    }}>
                      <span style={{
                        position: "relative",
                        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                        fontWeight: 400,
                        fontSize: 14,
                        whiteSpace: "nowrap",
                        lineHeight: "16px",
                        color: "rgb(107,114,128)",
                        flexShrink: 0,
                      }}>Add-on</span>
                      <MediaIconUnfilledX2 style={{
                          position: "relative",
                          width: 20,
                          height: 20,
                          flexShrink: 0,
                        }} />
                    </div>
                  </div>
                </div>
                <div style={{
                  position: "relative",
                  height: 16,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  alignItems: "flex-start",
                  flexWrap: "nowrap",
                  flexShrink: 0,
                  alignSelf: "stretch",
                }}>
                  <span style={{
                    position: "relative",
                    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                    fontWeight: 500,
                    fontSize: 14,
                    lineHeight: "16px",
                    color: "rgb(17,24,39)",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>or</span>
                  <div style={{
                    position: "relative",
                    borderRadius: 8,
                    backgroundColor: "rgb(249,250,251)",
                    boxShadow: "0px 1px 2px 0px rgba(16,24,40,0.04), 0px 1px 2px 0px rgba(16,24,40,0.04)",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "flex-start",
                    flexWrap: "nowrap",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>
                    <div style={{
                      position: "relative",
                      borderRadius: 8,
                      backgroundColor: "rgb(255,255,255)",
                      boxShadow: "inset 0 0 0 1px rgb(229,231,235), 0px 1px 2px 0px rgba(16,24,40,0.04), 0px 1px 2px 0px rgba(16,24,40,0.04)",
                      display: "flex",
                      flexDirection: "row",
                      gap: 12,
                      padding: "12px 12px 12px 12px",
                      alignItems: "center",
                      flexWrap: "nowrap",
                      boxSizing: "border-box",
                      flexGrow: 1,
                    }}>
                      <div style={{
                        position: "relative",
                        display: "flex",
                        flexDirection: "row",
                        gap: 8,
                        alignItems: "center",
                        flexWrap: "nowrap",
                        flexGrow: 1,
                      }}>
                        <div style={{
                          position: "relative",
                          display: "flex",
                          flexDirection: "row",
                          gap: 2,
                          alignItems: "center",
                          flexWrap: "nowrap",
                          flexShrink: 0,
                        }}>
                          <span style={{
                            position: "relative",
                            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                            fontWeight: 400,
                            fontSize: 14,
                            whiteSpace: "nowrap",
                            lineHeight: "16px",
                            color: "rgb(156,163,175)",
                            flexShrink: 0,
                          }}>Select a group</span>
                        </div>
                      </div>
                      <div style={{
                        position: "relative",
                        display: "flex",
                        flexDirection: "row",
                        gap: 4,
                        alignItems: "center",
                        flexWrap: "nowrap",
                        flexShrink: 0,
                      }}>
                        <div style={{
                            position: "relative",
                            width: 16,
                            height: 16,
                            flexShrink: 0,
                          }}>
                          <MediaIconUnfilledSelector2 style={{ transform: "scale(0.800, 0.800)", transformOrigin: "0 0" }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  alignItems: "flex-start",
                  flexWrap: "nowrap",
                  flexShrink: 0,
                  alignSelf: "stretch",
                }}>
                  <span style={{
                    position: "relative",
                    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                    fontWeight: 500,
                    fontSize: 14,
                    lineHeight: "16px",
                    color: "rgb(17,24,39)",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>Select Group *</span>
                  <div style={{
                    position: "relative",
                    borderRadius: 8,
                    backgroundColor: "rgb(249,250,251)",
                    boxShadow: "0px 1px 2px 0px rgba(16,24,40,0.04), 0px 1px 2px 0px rgba(16,24,40,0.04)",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "flex-start",
                    flexWrap: "nowrap",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>
                    <div style={{
                      position: "relative",
                      borderRadius: 8,
                      backgroundColor: "rgb(255,255,255)",
                      boxShadow: "inset 0 0 0 1px rgb(229,231,235), 0px 1px 2px 0px rgba(16,24,40,0.04), 0px 1px 2px 0px rgba(16,24,40,0.04)",
                      display: "flex",
                      flexDirection: "row",
                      gap: 12,
                      padding: "12px 12px 12px 12px",
                      alignItems: "center",
                      flexWrap: "nowrap",
                      boxSizing: "border-box",
                      flexGrow: 1,
                    }}>
                      <div style={{
                        position: "relative",
                        display: "flex",
                        flexDirection: "row",
                        gap: 8,
                        alignItems: "center",
                        flexWrap: "nowrap",
                        flexGrow: 1,
                      }}>
                        <div style={{
                          position: "relative",
                          display: "flex",
                          flexDirection: "row",
                          gap: 2,
                          alignItems: "center",
                          flexWrap: "nowrap",
                          flexShrink: 0,
                        }}>
                          <span style={{
                            position: "relative",
                            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                            fontWeight: 400,
                            fontSize: 14,
                            whiteSpace: "nowrap",
                            lineHeight: "16px",
                            color: "rgb(156,163,175)",
                            flexShrink: 0,
                          }}>Select a group</span>
                        </div>
                      </div>
                      <div style={{
                        position: "relative",
                        display: "flex",
                        flexDirection: "row",
                        gap: 4,
                        alignItems: "center",
                        flexWrap: "nowrap",
                        flexShrink: 0,
                      }}>
                        <div style={{
                            position: "relative",
                            width: 16,
                            height: 16,
                            flexShrink: 0,
                          }}>
                          <MediaIconUnfilledSelector2 style={{ transform: "scale(0.800, 0.800)", transformOrigin: "0 0" }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div style={{
                position: "relative",
                borderRadius: 8,
                backgroundColor: "rgb(255,255,255)",
                boxShadow: "inset 0 0 0 1px rgb(229,231,235)",
                display: "flex",
                flexDirection: "column",
                gap: 24,
                padding: "16px 16px 16px 16px",
                alignItems: "flex-start",
                flexWrap: "nowrap",
                boxSizing: "border-box",
                flexShrink: 0,
                alignSelf: "stretch",
              }}>
                <div style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  alignItems: "flex-start",
                  flexWrap: "nowrap",
                  flexShrink: 0,
                  alignSelf: "stretch",
                }}>
                  <span style={{
                    position: "relative",
                    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                    fontWeight: 500,
                    fontSize: 14,
                    lineHeight: "16px",
                    color: "rgb(17,24,39)",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>Client Type *</span>
                  <div style={{
                    position: "relative",
                    borderRadius: 8,
                    backgroundColor: "rgb(249,250,251)",
                    boxShadow: "0px 1px 2px 0px rgba(16,24,40,0.04), 0px 1px 2px 0px rgba(16,24,40,0.04)",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "flex-start",
                    flexWrap: "nowrap",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>
                    <div style={{
                      position: "relative",
                      borderRadius: 8,
                      backgroundColor: "rgb(255,255,255)",
                      boxShadow: "inset 0 0 0 1px rgb(229,231,235), 0px 1px 2px 0px rgba(16,24,40,0.04), 0px 1px 2px 0px rgba(16,24,40,0.04)",
                      display: "flex",
                      flexDirection: "row",
                      gap: 12,
                      padding: "12px 12px 12px 12px",
                      alignItems: "center",
                      flexWrap: "nowrap",
                      boxSizing: "border-box",
                      flexGrow: 1,
                    }}>
                      <div style={{
                        position: "relative",
                        display: "flex",
                        flexDirection: "row",
                        gap: 8,
                        alignItems: "center",
                        flexWrap: "nowrap",
                        flexGrow: 1,
                      }}>
                        <div style={{
                          position: "relative",
                          width: 79,
                          display: "flex",
                          flexDirection: "row",
                          gap: 2,
                          alignItems: "center",
                          flexWrap: "nowrap",
                          flexShrink: 0,
                        }}>
                          <span style={{
                            position: "relative",
                            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                            fontWeight: 400,
                            fontSize: 14,
                            whiteSpace: "nowrap",
                            lineHeight: "16px",
                            color: "rgb(17,24,39)",
                            flexShrink: 0,
                          }}>Buyer</span>
                        </div>
                      </div>
                      <div style={{
                        position: "relative",
                        display: "flex",
                        flexDirection: "row",
                        gap: 4,
                        alignItems: "center",
                        flexWrap: "nowrap",
                        flexShrink: 0,
                      }}>
                        <div style={{
                            position: "relative",
                            width: 16,
                            height: 16,
                            flexShrink: 0,
                          }}>
                          <MediaIconUnfilledSelector2 style={{ transform: "scale(0.800, 0.800)", transformOrigin: "0 0" }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  alignItems: "flex-start",
                  flexWrap: "nowrap",
                  flexShrink: 0,
                  alignSelf: "stretch",
                }}>
                  <span style={{
                    position: "relative",
                    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                    fontWeight: 500,
                    fontSize: 14,
                    lineHeight: "16px",
                    color: "rgb(17,24,39)",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>Status *</span>
                  <div style={{
                    position: "relative",
                    borderRadius: 8,
                    backgroundColor: "rgb(249,250,251)",
                    boxShadow: "0px 1px 2px 0px rgba(16,24,40,0.04), 0px 1px 2px 0px rgba(16,24,40,0.04)",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "flex-start",
                    flexWrap: "nowrap",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>
                    <div style={{
                      position: "relative",
                      borderRadius: 8,
                      backgroundColor: "rgb(255,255,255)",
                      boxShadow: "inset 0 0 0 1px rgb(229,231,235), 0px 1px 2px 0px rgba(16,24,40,0.04), 0px 1px 2px 0px rgba(16,24,40,0.04)",
                      display: "flex",
                      flexDirection: "row",
                      gap: 12,
                      padding: "12px 12px 12px 12px",
                      alignItems: "center",
                      flexWrap: "nowrap",
                      boxSizing: "border-box",
                      flexGrow: 1,
                    }}>
                      <div style={{
                        position: "relative",
                        display: "flex",
                        flexDirection: "row",
                        gap: 8,
                        alignItems: "center",
                        flexWrap: "nowrap",
                        flexGrow: 1,
                      }}>
                        <div style={{
                          position: "relative",
                          display: "flex",
                          flexDirection: "row",
                          gap: 2,
                          alignItems: "center",
                          flexWrap: "nowrap",
                          flexShrink: 0,
                        }}>
                          <span style={{
                            position: "relative",
                            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                            fontWeight: 400,
                            fontSize: 14,
                            whiteSpace: "nowrap",
                            lineHeight: "16px",
                            color: "rgb(156,163,175)",
                            flexShrink: 0,
                          }}>Select a status</span>
                        </div>
                      </div>
                      <div style={{
                        position: "relative",
                        display: "flex",
                        flexDirection: "row",
                        gap: 4,
                        alignItems: "center",
                        flexWrap: "nowrap",
                        flexShrink: 0,
                      }}>
                        <div style={{
                            position: "relative",
                            width: 16,
                            height: 16,
                            flexShrink: 0,
                          }}>
                          <MediaIconUnfilledSelector2 style={{ transform: "scale(0.800, 0.800)", transformOrigin: "0 0" }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  alignItems: "flex-start",
                  flexWrap: "nowrap",
                  flexShrink: 0,
                  alignSelf: "stretch",
                }}>
                  <span style={{
                    position: "relative",
                    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                    fontWeight: 500,
                    fontSize: 14,
                    lineHeight: "16px",
                    color: "rgb(17,24,39)",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>Source *</span>
                  <div style={{
                    position: "relative",
                    borderRadius: 8,
                    backgroundColor: "rgb(249,250,251)",
                    boxShadow: "0px 1px 2px 0px rgba(16,24,40,0.04), 0px 1px 2px 0px rgba(16,24,40,0.04)",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "flex-start",
                    flexWrap: "nowrap",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>
                    <div style={{
                      position: "relative",
                      borderRadius: 8,
                      backgroundColor: "rgb(255,255,255)",
                      boxShadow: "inset 0 0 0 1px rgb(229,231,235), 0px 1px 2px 0px rgba(16,24,40,0.04), 0px 1px 2px 0px rgba(16,24,40,0.04)",
                      display: "flex",
                      flexDirection: "row",
                      gap: 12,
                      padding: "12px 12px 12px 12px",
                      alignItems: "center",
                      flexWrap: "nowrap",
                      boxSizing: "border-box",
                      flexGrow: 1,
                    }}>
                      <div style={{
                        position: "relative",
                        display: "flex",
                        flexDirection: "row",
                        gap: 8,
                        alignItems: "center",
                        flexWrap: "nowrap",
                        flexGrow: 1,
                      }}>
                        <div style={{
                          position: "relative",
                          display: "flex",
                          flexDirection: "row",
                          gap: 2,
                          alignItems: "center",
                          flexWrap: "nowrap",
                          flexShrink: 0,
                        }}>
                          <span style={{
                            position: "relative",
                            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                            fontWeight: 400,
                            fontSize: 14,
                            whiteSpace: "nowrap",
                            lineHeight: "16px",
                            color: "rgb(156,163,175)",
                            flexShrink: 0,
                          }}>Select a source</span>
                        </div>
                      </div>
                      <div style={{
                        position: "relative",
                        display: "flex",
                        flexDirection: "row",
                        gap: 4,
                        alignItems: "center",
                        flexWrap: "nowrap",
                        flexShrink: 0,
                      }}>
                        <div style={{
                            position: "relative",
                            width: 16,
                            height: 16,
                            flexShrink: 0,
                          }}>
                          <MediaIconUnfilledSelector2 style={{ transform: "scale(0.800, 0.800)", transformOrigin: "0 0" }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div style={{
                position: "relative",
                width: 1106,
                borderRadius: 8,
                backgroundColor: "rgb(255,255,255)",
                boxShadow: "inset 0 0 0 1px rgb(229,231,235)",
                display: "flex",
                flexDirection: "column",
                gap: 24,
                padding: "16px 16px 16px 16px",
                alignItems: "flex-start",
                flexWrap: "nowrap",
                boxSizing: "border-box",
                flexShrink: 0,
              }}>
                <div style={{
                  position: "relative",
                  height: 16,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  alignItems: "flex-start",
                  flexWrap: "nowrap",
                  flexShrink: 0,
                  alignSelf: "stretch",
                }}>
                  <span style={{
                    position: "relative",
                    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                    fontWeight: 500,
                    fontSize: 14,
                    lineHeight: "16px",
                    color: "rgb(17,24,39)",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>Set milestones *</span>
                  <div style={{
                    position: "relative",
                    height: 40,
                    overflow: "hidden",
                    borderRadius: 8,
                    backgroundColor: "rgb(255,255,255)",
                    boxShadow: "inset 0 0 0 1px rgb(229,231,235)",
                    display: "flex",
                    flexDirection: "row",
                    gap: 12,
                    padding: "8px 12px 8px 12px",
                    alignItems: "center",
                    flexWrap: "nowrap",
                    boxSizing: "border-box",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>
                    <div style={{
                      position: "relative",
                      display: "flex",
                      flexDirection: "row",
                      gap: 8,
                      alignItems: "center",
                      flexWrap: "nowrap",
                      flexGrow: 1,
                    }}>
                      <div style={{
                        position: "relative",
                        width: 34,
                        display: "flex",
                        flexDirection: "row",
                        gap: 2,
                        alignItems: "center",
                        flexWrap: "nowrap",
                        flexShrink: 0,
                      }}>
                        <span style={{
                          position: "relative",
                          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                          fontWeight: 400,
                          fontSize: 14,
                          whiteSpace: "nowrap",
                          lineHeight: "16px",
                          color: "rgb(156,163,175)",
                          flexShrink: 0,
                        }}>Enter your group name</span>
                      </div>
                    </div>
                    <div style={{
                      position: "relative",
                      width: 74,
                      height: 20,
                      display: "flex",
                      flexDirection: "row",
                      gap: 4,
                      alignItems: "center",
                      flexWrap: "nowrap",
                      flexShrink: 0,
                    }} />
                  </div>
                </div>
                <div style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "row",
                  gap: 11,
                  alignItems: "flex-start",
                  flexWrap: "nowrap",
                  flexShrink: 0,
                  alignSelf: "stretch",
                }}>
                  <div style={{
                    position: "relative",
                    borderRadius: 24,
                    boxShadow: "inset 0 0 0 1px rgb(90,95,242)",
                    display: "flex",
                    flexDirection: "row",
                    gap: 8,
                    padding: "6px 12px 6px 12px",
                    justifyContent: "center",
                    alignItems: "center",
                    flexWrap: "nowrap",
                    boxSizing: "border-box",
                    flexShrink: 0,
                  }}>
                    <div style={{
                      position: "relative",
                      width: 16,
                      height: 16,
                      overflow: "hidden",
                      flexShrink: 0,
                    }}>
                      <svg width={8} height={8} viewBox="0 0 8 8" fill="none" style={{
                        position: "absolute",
                        left: 4,
                        top: 4,
                        width: 8,
                        height: 8,
                        color: "rgb(255,255,255)",
                      }}>
                        <path d={"M 4.75 0 C 4.75 -0.414 4.414 -0.75 4 -0.75 C 3.586 -0.75 3.25 -0.414 3.25 0 L 4 0 L 4.75 0 Z M 3.25 8 C 3.25 8.414 3.586 8.75 4 8.75 C 4.414 8.75 4.75 8.414 4.75 8 L 4 8 L 3.25 8 Z M 8 4.75 C 8.414 4.75 8.75 4.414 8.75 4 C 8.75 3.586 8.414 3.25 8 3.25 L 8 4 L 8 4.75 Z M 0 3.25 C -0.414 3.25 -0.75 3.586 -0.75 4 C -0.75 4.414 -0.414 4.75 0 4.75 L 0 4 L 0 3.25 Z M 4 0 L 3.25 0 L 3.25 8 L 4 8 L 4.75 8 L 4.75 0 L 4 0 Z M 8 4 L 8 3.25 L 0 3.25 L 0 4 L 0 4.75 L 8 4.75 L 8 4 Z"} fill="currentColor" fillRule="nonzero" />
                      </svg>
                    </div>
                    <span style={{
                      position: "relative",
                      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                      fontWeight: 500,
                      fontSize: 14,
                      textAlign: "center",
                      whiteSpace: "nowrap",
                      lineHeight: "16px",
                      color: "rgb(90,95,242)",
                      flexShrink: 0,
                    }}>Create a search board</span>
                  </div>
                  <div style={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "row",
                    gap: 11,
                    alignItems: "flex-start",
                    flexWrap: "nowrap",
                    flexShrink: 0,
                  }}>
                    <div style={{
                      position: "relative",
                      borderRadius: 24,
                      boxShadow: "inset 0 0 0 1px rgb(90,95,242)",
                      display: "flex",
                      flexDirection: "row",
                      gap: 8,
                      padding: "6px 12px 6px 12px",
                      justifyContent: "center",
                      alignItems: "center",
                      flexWrap: "nowrap",
                      boxSizing: "border-box",
                      flexShrink: 0,
                    }}>
                      <div style={{
                        position: "relative",
                        width: 16,
                        height: 16,
                        overflow: "hidden",
                        flexShrink: 0,
                      }}>
                        <svg width={8} height={8} viewBox="0 0 8 8" fill="none" style={{
                          position: "absolute",
                          left: 4,
                          top: 4,
                          width: 8,
                          height: 8,
                          color: "rgb(255,255,255)",
                        }}>
                          <path d={"M 4.75 0 C 4.75 -0.414 4.414 -0.75 4 -0.75 C 3.586 -0.75 3.25 -0.414 3.25 0 L 4 0 L 4.75 0 Z M 3.25 8 C 3.25 8.414 3.586 8.75 4 8.75 C 4.414 8.75 4.75 8.414 4.75 8 L 4 8 L 3.25 8 Z M 8 4.75 C 8.414 4.75 8.75 4.414 8.75 4 C 8.75 3.586 8.414 3.25 8 3.25 L 8 4 L 8 4.75 Z M 0 3.25 C -0.414 3.25 -0.75 3.586 -0.75 4 C -0.75 4.414 -0.414 4.75 0 4.75 L 0 4 L 0 3.25 Z M 4 0 L 3.25 0 L 3.25 8 L 4 8 L 4.75 8 L 4.75 0 L 4 0 Z M 8 4 L 8 3.25 L 0 3.25 L 0 4 L 0 4.75 L 8 4.75 L 8 4 Z"} fill="currentColor" fillRule="nonzero" />
                        </svg>
                      </div>
                      <span style={{
                        position: "relative",
                        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                        fontWeight: 500,
                        fontSize: 14,
                        textAlign: "center",
                        whiteSpace: "nowrap",
                        lineHeight: "16px",
                        color: "rgb(90,95,242)",
                        flexShrink: 0,
                      }}>Download client app</span>
                    </div>
                  </div>
                  <Badge8
                    style={{ position: "relative", width: 232, flexShrink: 0 }}
                    showIconLeft={false}
                    label={"Schedule property showing"}
                    iconRight={<MediaIconUnfilledX2 />}
                    shape={"pill"}
                    state={"default"}
                    size={"lg"}
                    style2={"filled"}
                    type={"primary"}
                  />
                  <Badge8
                    style={{ position: "relative", width: 217, flexShrink: 0 }}
                    showIconLeft={false}
                    label={"Schedule client meetings"}
                    iconRight={<MediaIconUnfilledX2 />}
                    shape={"pill"}
                    state={"default"}
                    size={"lg"}
                    style2={"filled"}
                    type={"primary"}
                  />
                  <div style={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "row",
                    gap: 11,
                    alignItems: "flex-start",
                    flexWrap: "nowrap",
                    flexShrink: 0,
                  }}>
                    <div style={{
                      position: "relative",
                      borderRadius: 24,
                      boxShadow: "inset 0 0 0 1px rgb(90,95,242)",
                      display: "flex",
                      flexDirection: "row",
                      gap: 8,
                      padding: "6px 12px 6px 12px",
                      justifyContent: "center",
                      alignItems: "center",
                      flexWrap: "nowrap",
                      boxSizing: "border-box",
                      flexShrink: 0,
                    }}>
                      <div style={{
                        position: "relative",
                        width: 16,
                        height: 16,
                        overflow: "hidden",
                        flexShrink: 0,
                      }}>
                        <svg width={8} height={8} viewBox="0 0 8 8" fill="none" style={{
                          position: "absolute",
                          left: 4,
                          top: 4,
                          width: 8,
                          height: 8,
                          color: "rgb(255,255,255)",
                        }}>
                          <path d={"M 4.75 0 C 4.75 -0.414 4.414 -0.75 4 -0.75 C 3.586 -0.75 3.25 -0.414 3.25 0 L 4 0 L 4.75 0 Z M 3.25 8 C 3.25 8.414 3.586 8.75 4 8.75 C 4.414 8.75 4.75 8.414 4.75 8 L 4 8 L 3.25 8 Z M 8 4.75 C 8.414 4.75 8.75 4.414 8.75 4 C 8.75 3.586 8.414 3.25 8 3.25 L 8 4 L 8 4.75 Z M 0 3.25 C -0.414 3.25 -0.75 3.586 -0.75 4 C -0.75 4.414 -0.414 4.75 0 4.75 L 0 4 L 0 3.25 Z M 4 0 L 3.25 0 L 3.25 8 L 4 8 L 4.75 8 L 4.75 0 L 4 0 Z M 8 4 L 8 3.25 L 0 3.25 L 0 4 L 0 4.75 L 8 4.75 L 8 4 Z"} fill="currentColor" fillRule="nonzero" />
                        </svg>
                      </div>
                      <span style={{
                        position: "relative",
                        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                        fontWeight: 500,
                        fontSize: 14,
                        textAlign: "center",
                        whiteSpace: "nowrap",
                        lineHeight: "16px",
                        color: "rgb(90,95,242)",
                        flexShrink: 0,
                      }}>Home valuation report</span>
                    </div>
                  </div>
                </div>
                <div style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                  alignItems: "flex-start",
                  flexWrap: "nowrap",
                  flexShrink: 0,
                }}>
                  <div style={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "row",
                    gap: 24,
                    alignItems: "flex-start",
                    flexWrap: "nowrap",
                    flexShrink: 0,
                  }}>
                    <div style={{
                      position: "relative",
                      display: "flex",
                      flexDirection: "row",
                      gap: 11,
                      alignItems: "flex-start",
                      flexWrap: "nowrap",
                      flexShrink: 0,
                    }}>
                      <div style={{
                        position: "relative",
                        borderRadius: 24,
                        boxShadow: "inset 0 0 0 1px rgb(90,95,242)",
                        display: "flex",
                        flexDirection: "row",
                        gap: 8,
                        padding: "6px 12px 6px 12px",
                        justifyContent: "center",
                        alignItems: "center",
                        flexWrap: "nowrap",
                        boxSizing: "border-box",
                        flexShrink: 0,
                      }}>
                        <div style={{
                          position: "relative",
                          width: 16,
                          height: 16,
                          overflow: "hidden",
                          flexShrink: 0,
                        }}>
                          <svg width={8} height={8} viewBox="0 0 8 8" fill="none" style={{
                            position: "absolute",
                            left: 4,
                            top: 4,
                            width: 8,
                            height: 8,
                            color: "rgb(255,255,255)",
                          }}>
                            <path d={"M 4.75 0 C 4.75 -0.414 4.414 -0.75 4 -0.75 C 3.586 -0.75 3.25 -0.414 3.25 0 L 4 0 L 4.75 0 Z M 3.25 8 C 3.25 8.414 3.586 8.75 4 8.75 C 4.414 8.75 4.75 8.414 4.75 8 L 4 8 L 3.25 8 Z M 8 4.75 C 8.414 4.75 8.75 4.414 8.75 4 C 8.75 3.586 8.414 3.25 8 3.25 L 8 4 L 8 4.75 Z M 0 3.25 C -0.414 3.25 -0.75 3.586 -0.75 4 C -0.75 4.414 -0.414 4.75 0 4.75 L 0 4 L 0 3.25 Z M 4 0 L 3.25 0 L 3.25 8 L 4 8 L 4.75 8 L 4.75 0 L 4 0 Z M 8 4 L 8 3.25 L 0 3.25 L 0 4 L 0 4.75 L 8 4.75 L 8 4 Z"} fill="currentColor" fillRule="nonzero" />
                          </svg>
                        </div>
                        <span style={{
                          position: "relative",
                          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                          fontWeight: 500,
                          fontSize: 14,
                          textAlign: "center",
                          whiteSpace: "nowrap",
                          lineHeight: "16px",
                          color: "rgb(90,95,242)",
                          flexShrink: 0,
                        }}>Post Sale: Agent testimonial collection</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div style={{
                position: "relative",
                width: 1106,
                borderRadius: 8,
                backgroundColor: "rgb(255,255,255)",
                boxShadow: "inset 0 0 0 1px rgb(229,231,235)",
                display: "flex",
                flexDirection: "column",
                gap: 24,
                padding: "16px 16px 16px 16px",
                alignItems: "flex-start",
                flexWrap: "nowrap",
                boxSizing: "border-box",
                flexShrink: 0,
              }}>
                <div style={{
                  position: "relative",
                  height: 16,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  alignItems: "flex-start",
                  flexWrap: "nowrap",
                  flexShrink: 0,
                  alignSelf: "stretch",
                }}>
                  <span style={{
                    position: "relative",
                    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                    fontWeight: 500,
                    fontSize: 14,
                    lineHeight: "16px",
                    color: "rgb(17,24,39)",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>Set reminder</span>
                  <div style={{
                    position: "relative",
                    height: 40,
                    overflow: "hidden",
                    borderRadius: 8,
                    backgroundColor: "rgb(255,255,255)",
                    boxShadow: "inset 0 0 0 1px rgb(229,231,235)",
                    display: "flex",
                    flexDirection: "row",
                    gap: 12,
                    padding: "8px 12px 8px 12px",
                    alignItems: "center",
                    flexWrap: "nowrap",
                    boxSizing: "border-box",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>
                    <div style={{
                      position: "relative",
                      display: "flex",
                      flexDirection: "row",
                      gap: 8,
                      alignItems: "center",
                      flexWrap: "nowrap",
                      flexGrow: 1,
                    }}>
                      <div style={{
                        position: "relative",
                        width: 34,
                        display: "flex",
                        flexDirection: "row",
                        gap: 2,
                        alignItems: "center",
                        flexWrap: "nowrap",
                        flexShrink: 0,
                      }}>
                        <span style={{
                          position: "relative",
                          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                          fontWeight: 400,
                          fontSize: 14,
                          whiteSpace: "nowrap",
                          lineHeight: "16px",
                          color: "rgb(156,163,175)",
                          flexShrink: 0,
                        }}>Enter your group name</span>
                      </div>
                    </div>
                    <div style={{
                      position: "relative",
                      width: 74,
                      height: 20,
                      display: "flex",
                      flexDirection: "row",
                      gap: 4,
                      alignItems: "center",
                      flexWrap: "nowrap",
                      flexShrink: 0,
                    }} />
                  </div>
                </div>
                <div style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "row",
                  gap: 11,
                  alignItems: "flex-start",
                  flexWrap: "nowrap",
                  flexShrink: 0,
                }}>
                  <div style={{
                    position: "relative",
                    borderRadius: 24,
                    boxShadow: "inset 0 0 0 1px rgb(90,95,242)",
                    display: "flex",
                    flexDirection: "row",
                    gap: 8,
                    padding: "6px 12px 6px 12px",
                    justifyContent: "center",
                    alignItems: "center",
                    flexWrap: "nowrap",
                    boxSizing: "border-box",
                    flexShrink: 0,
                  }}>
                    <div style={{
                      position: "relative",
                      width: 16,
                      height: 16,
                      overflow: "hidden",
                      flexShrink: 0,
                    }}>
                      <svg width={8} height={8} viewBox="0 0 8 8" fill="none" style={{
                        position: "absolute",
                        left: 4,
                        top: 4,
                        width: 8,
                        height: 8,
                        color: "rgb(255,255,255)",
                      }}>
                        <path d={"M 4.75 0 C 4.75 -0.414 4.414 -0.75 4 -0.75 C 3.586 -0.75 3.25 -0.414 3.25 0 L 4 0 L 4.75 0 Z M 3.25 8 C 3.25 8.414 3.586 8.75 4 8.75 C 4.414 8.75 4.75 8.414 4.75 8 L 4 8 L 3.25 8 Z M 8 4.75 C 8.414 4.75 8.75 4.414 8.75 4 C 8.75 3.586 8.414 3.25 8 3.25 L 8 4 L 8 4.75 Z M 0 3.25 C -0.414 3.25 -0.75 3.586 -0.75 4 C -0.75 4.414 -0.414 4.75 0 4.75 L 0 4 L 0 3.25 Z M 4 0 L 3.25 0 L 3.25 8 L 4 8 L 4.75 8 L 4.75 0 L 4 0 Z M 8 4 L 8 3.25 L 0 3.25 L 0 4 L 0 4.75 L 8 4.75 L 8 4 Z"} fill="currentColor" fillRule="nonzero" />
                      </svg>
                    </div>
                    <span style={{
                      position: "relative",
                      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                      fontWeight: 500,
                      fontSize: 14,
                      textAlign: "center",
                      whiteSpace: "nowrap",
                      lineHeight: "16px",
                      color: "rgb(90,95,242)",
                      flexShrink: 0,
                    }}>Wish anniversary</span>
                  </div>
                  <Badge8
                    style={{ position: "relative", width: 105, flexShrink: 0 }}
                    showIconLeft={false}
                    label={"Birthday"}
                    iconRight={<MediaIconUnfilledX2 />}
                    shape={"pill"}
                    state={"default"}
                    size={"lg"}
                    style2={"filled"}
                    type={"primary"}
                  />
                </div>
              </div>
              <div style={{
                position: "relative",
                width: 1106,
                borderRadius: 8,
                backgroundColor: "rgb(255,255,255)",
                boxShadow: "inset 0 0 0 1px rgb(229,231,235)",
                display: "flex",
                flexDirection: "column",
                gap: 24,
                padding: "16px 16px 16px 16px",
                alignItems: "flex-start",
                flexWrap: "nowrap",
                boxSizing: "border-box",
                flexShrink: 0,
              }}>
                <div style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "row",
                  gap: 24,
                  alignItems: "flex-start",
                  flexWrap: "nowrap",
                  flexShrink: 0,
                  alignSelf: "stretch",
                }}>
                  <div style={{
                    position: "relative",
                    height: 16,
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    alignItems: "flex-start",
                    flexWrap: "nowrap",
                    flexGrow: 1,
                  }}>
                    <span style={{
                      position: "relative",
                      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                      fontWeight: 500,
                      fontSize: 14,
                      lineHeight: "16px",
                      color: "rgb(17,24,39)",
                      flexShrink: 0,
                      alignSelf: "stretch",
                      whiteSpace: "pre-wrap",
                    }}>{"Tags "}<span style={{ fontWeight: 500 }}>{"*"}</span></span>
                    <div style={{
                      position: "relative",
                      height: 40,
                      overflow: "hidden",
                      borderRadius: 8,
                      backgroundColor: "rgb(255,255,255)",
                      boxShadow: "inset 0 0 0 1px rgb(229,231,235)",
                      display: "flex",
                      flexDirection: "row",
                      gap: 12,
                      padding: "8px 12px 8px 12px",
                      alignItems: "center",
                      flexWrap: "nowrap",
                      boxSizing: "border-box",
                      flexShrink: 0,
                      alignSelf: "stretch",
                    }}>
                      <div style={{
                        position: "relative",
                        display: "flex",
                        flexDirection: "row",
                        gap: 8,
                        alignItems: "center",
                        flexWrap: "nowrap",
                        flexGrow: 1,
                      }}>
                        <div style={{
                          position: "relative",
                          width: 34,
                          display: "flex",
                          flexDirection: "row",
                          gap: 2,
                          alignItems: "center",
                          flexWrap: "nowrap",
                          flexShrink: 0,
                        }}>
                          <span style={{
                            position: "relative",
                            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                            fontWeight: 400,
                            fontSize: 14,
                            whiteSpace: "nowrap",
                            lineHeight: "16px",
                            color: "rgb(156,163,175)",
                            flexShrink: 0,
                          }}>Enter your group name</span>
                        </div>
                      </div>
                      <div style={{
                        position: "relative",
                        width: 74,
                        height: 20,
                        display: "flex",
                        flexDirection: "row",
                        gap: 4,
                        alignItems: "center",
                        flexWrap: "nowrap",
                        flexShrink: 0,
                      }} />
                    </div>
                  </div>
                </div>
                <div style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  alignItems: "flex-start",
                  flexWrap: "nowrap",
                  flexShrink: 0,
                  alignSelf: "stretch",
                }}>
                  <DropdownBaseItems2
                    style={{
                      position: "relative",
                      flexShrink: 0,
                      alignSelf: "stretch",
                      width: "auto",
                    }}
                    text1={"Search tags"}
                    type={"search"}
                    state={"hover"}
                    selection={false}
                  />
                </div>
              </div>
              <div style={{
                position: "relative",
                width: 1106,
                borderRadius: 8,
                backgroundColor: "rgb(255,255,255)",
                boxShadow: "inset 0 0 0 1px rgb(229,231,235)",
                display: "flex",
                flexDirection: "column",
                gap: 24,
                padding: "16px 16px 16px 16px",
                alignItems: "flex-start",
                flexWrap: "nowrap",
                boxSizing: "border-box",
                flexShrink: 0,
              }}>
                <div style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  alignItems: "flex-start",
                  flexWrap: "nowrap",
                  flexShrink: 0,
                  alignSelf: "stretch",
                }}>
                  <div style={{
                    position: "relative",
                    height: 16,
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    alignItems: "flex-start",
                    flexWrap: "nowrap",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>
                    <span style={{
                      position: "relative",
                      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                      fontWeight: 500,
                      fontSize: 14,
                      lineHeight: "16px",
                      color: "rgb(17,24,39)",
                      flexShrink: 0,
                      alignSelf: "stretch",
                    }}>AI Prospecting Instructions</span>
                    <div style={{
                      position: "relative",
                      height: 40,
                      overflow: "hidden",
                      borderRadius: 8,
                      backgroundColor: "rgb(255,255,255)",
                      boxShadow: "inset 0 0 0 1px rgb(229,231,235)",
                      display: "flex",
                      flexDirection: "row",
                      gap: 12,
                      padding: "8px 12px 8px 12px",
                      alignItems: "center",
                      flexWrap: "nowrap",
                      boxSizing: "border-box",
                      flexShrink: 0,
                      alignSelf: "stretch",
                    }}>
                      <div style={{
                        position: "relative",
                        display: "flex",
                        flexDirection: "row",
                        gap: 8,
                        alignItems: "center",
                        flexWrap: "nowrap",
                        flexGrow: 1,
                      }}>
                        <div style={{
                          position: "relative",
                          width: 34,
                          display: "flex",
                          flexDirection: "row",
                          gap: 2,
                          alignItems: "center",
                          flexWrap: "nowrap",
                          flexShrink: 0,
                        }}>
                          <span style={{
                            position: "relative",
                            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                            fontWeight: 400,
                            fontSize: 14,
                            whiteSpace: "nowrap",
                            lineHeight: "16px",
                            color: "rgb(156,163,175)",
                            flexShrink: 0,
                          }}>Enter your group name</span>
                        </div>
                      </div>
                      <div style={{
                        position: "relative",
                        width: 74,
                        height: 20,
                        display: "flex",
                        flexDirection: "row",
                        gap: 4,
                        alignItems: "center",
                        flexWrap: "nowrap",
                        flexShrink: 0,
                      }} />
                    </div>
                  </div>
                  <div style={{
                    position: "relative",
                    height: 16,
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    alignItems: "flex-start",
                    flexWrap: "nowrap",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>
                    <span style={{
                      position: "relative",
                      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                      fontWeight: 400,
                      fontSize: 14,
                      lineHeight: "16px",
                      color: "rgb(17,24,39)",
                      flexShrink: 0,
                      alignSelf: "stretch",
                    }}>Custom instructions help MEL understand your pscript trainings, communication style, and workflows</span>
                    <div style={{
                      position: "relative",
                      height: 40,
                      overflow: "hidden",
                      borderRadius: 8,
                      backgroundColor: "rgb(255,255,255)",
                      boxShadow: "inset 0 0 0 1px rgb(229,231,235)",
                      display: "flex",
                      flexDirection: "row",
                      gap: 12,
                      padding: "8px 12px 8px 12px",
                      alignItems: "center",
                      flexWrap: "nowrap",
                      boxSizing: "border-box",
                      flexShrink: 0,
                      alignSelf: "stretch",
                    }}>
                      <div style={{
                        position: "relative",
                        display: "flex",
                        flexDirection: "row",
                        gap: 8,
                        alignItems: "center",
                        flexWrap: "nowrap",
                        flexGrow: 1,
                      }}>
                        <div style={{
                          position: "relative",
                          width: 34,
                          display: "flex",
                          flexDirection: "row",
                          gap: 2,
                          alignItems: "center",
                          flexWrap: "nowrap",
                          flexShrink: 0,
                        }}>
                          <span style={{
                            position: "relative",
                            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                            fontWeight: 400,
                            fontSize: 14,
                            whiteSpace: "nowrap",
                            lineHeight: "16px",
                            color: "rgb(156,163,175)",
                            flexShrink: 0,
                          }}>Enter your group name</span>
                        </div>
                      </div>
                      <div style={{
                        position: "relative",
                        width: 74,
                        height: 20,
                        display: "flex",
                        flexDirection: "row",
                        gap: 4,
                        alignItems: "center",
                        flexWrap: "nowrap",
                        flexShrink: 0,
                      }} />
                    </div>
                  </div>
                </div>
                <InputFieldTextField
                  style={{
                    position: "relative",
                    height: 303,
                    flexShrink: 0,
                    alignSelf: "stretch",
                    width: "auto",
                  }}
                  showLabel={false}
                  label={"Enter instruction description"}
                  placeholderText={"Type your instruction here"}
                  helperText={"4/240"}
                  showCounter={false}
                  type={"boxed"}
                  state={"default"}
                  destructive={"no"}
                />
                <div style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  gap: 15.994331359863281,
                  alignItems: "flex-start",
                  flexWrap: "nowrap",
                  flexShrink: 0,
                  alignSelf: "stretch",
                }}>
                  <div style={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    alignItems: "flex-start",
                    flexWrap: "nowrap",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>
                    <div style={{
                      position: "relative",
                      height: 16,
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                      alignItems: "flex-start",
                      flexWrap: "nowrap",
                      flexShrink: 0,
                      alignSelf: "stretch",
                    }}>
                      <span style={{
                        position: "relative",
                        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                        fontWeight: 500,
                        fontSize: 14,
                        lineHeight: "16px",
                        color: "rgb(17,24,39)",
                        flexShrink: 0,
                        alignSelf: "stretch",
                      }}>Script Training</span>
                      <div style={{
                        position: "relative",
                        height: 40,
                        overflow: "hidden",
                        borderRadius: 8,
                        backgroundColor: "rgb(255,255,255)",
                        boxShadow: "inset 0 0 0 1px rgb(229,231,235)",
                        display: "flex",
                        flexDirection: "row",
                        gap: 12,
                        padding: "8px 12px 8px 12px",
                        alignItems: "center",
                        flexWrap: "nowrap",
                        boxSizing: "border-box",
                        flexShrink: 0,
                        alignSelf: "stretch",
                      }}>
                        <div style={{
                          position: "relative",
                          display: "flex",
                          flexDirection: "row",
                          gap: 8,
                          alignItems: "center",
                          flexWrap: "nowrap",
                          flexGrow: 1,
                        }}>
                          <div style={{
                            position: "relative",
                            width: 34,
                            display: "flex",
                            flexDirection: "row",
                            gap: 2,
                            alignItems: "center",
                            flexWrap: "nowrap",
                            flexShrink: 0,
                          }}>
                            <span style={{
                              position: "relative",
                              fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                              fontWeight: 400,
                              fontSize: 14,
                              whiteSpace: "nowrap",
                              lineHeight: "16px",
                              color: "rgb(156,163,175)",
                              flexShrink: 0,
                            }}>Enter your group name</span>
                          </div>
                        </div>
                        <div style={{
                          position: "relative",
                          width: 74,
                          height: 20,
                          display: "flex",
                          flexDirection: "row",
                          gap: 4,
                          alignItems: "center",
                          flexWrap: "nowrap",
                          flexShrink: 0,
                        }} />
                      </div>
                    </div>
                    <div style={{
                      position: "relative",
                      height: 16,
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                      alignItems: "flex-start",
                      flexWrap: "nowrap",
                      flexShrink: 0,
                      alignSelf: "stretch",
                    }}>
                      <span style={{
                        position: "relative",
                        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                        fontWeight: 400,
                        fontSize: 14,
                        lineHeight: "16px",
                        color: "rgb(17,24,39)",
                        flexShrink: 0,
                        alignSelf: "stretch",
                      }}>Attach script training material to guide Mel’s prospecting behavior</span>
                      <div style={{
                        position: "relative",
                        height: 40,
                        overflow: "hidden",
                        borderRadius: 8,
                        backgroundColor: "rgb(255,255,255)",
                        boxShadow: "inset 0 0 0 1px rgb(229,231,235)",
                        display: "flex",
                        flexDirection: "row",
                        gap: 12,
                        padding: "8px 12px 8px 12px",
                        alignItems: "center",
                        flexWrap: "nowrap",
                        boxSizing: "border-box",
                        flexShrink: 0,
                        alignSelf: "stretch",
                      }}>
                        <div style={{
                          position: "relative",
                          display: "flex",
                          flexDirection: "row",
                          gap: 8,
                          alignItems: "center",
                          flexWrap: "nowrap",
                          flexGrow: 1,
                        }}>
                          <div style={{
                            position: "relative",
                            width: 34,
                            display: "flex",
                            flexDirection: "row",
                            gap: 2,
                            alignItems: "center",
                            flexWrap: "nowrap",
                            flexShrink: 0,
                          }}>
                            <span style={{
                              position: "relative",
                              fontFamily: "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                              fontWeight: 400,
                              fontSize: 14,
                              whiteSpace: "nowrap",
                              lineHeight: "16px",
                              color: "rgb(156,163,175)",
                              flexShrink: 0,
                            }}>Enter your group name</span>
                          </div>
                        </div>
                        <div style={{
                          position: "relative",
                          width: 74,
                          height: 20,
                          display: "flex",
                          flexDirection: "row",
                          gap: 4,
                          alignItems: "center",
                          flexWrap: "nowrap",
                          flexShrink: 0,
                        }} />
                      </div>
                    </div>
                  </div>
                  <div style={{
                    position: "relative",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    gap: 15.99432373046875,
                    alignItems: "flex-start",
                    flexWrap: "nowrap",
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}>
                    <FileUploadPrompts
                      style={{
                        position: "relative",
                        flexShrink: 0,
                        alignSelf: "stretch",
                        width: "auto",
                      }}
                      description={"Supported formats: PDF, DOC, DOCX, TXT (Max 10MB)"}
                      type={"drag or browse"}
                      state={"default"}
                    />
                  </div>
                </div>
              </div>
              <div style={{
                position: "relative",
                backgroundColor: "rgb(249,250,251)",
                borderTop: "1px solid rgb(229,231,235)",
                borderRight: "1px solid rgb(229,231,235)",
                borderBottom: "1px solid rgb(229,231,235)",
                borderLeft: "1px solid rgb(229,231,235)",
                display: "flex",
                flexDirection: "column",
                gap: 16,
                padding: "12px 20px 12px 20px",
                alignItems: "flex-end",
                flexWrap: "nowrap",
                boxSizing: "border-box",
                flexShrink: 0,
                alignSelf: "stretch",
              }}>
                <div style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "row",
                  gap: 24,
                  justifyContent: "flex-end",
                  alignItems: "center",
                  flexWrap: "nowrap",
                  flexShrink: 0,
                  alignSelf: "stretch",
                }}>
                  <div style={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "row",
                    gap: 12,
                    justifyContent: "center",
                    alignItems: "center",
                    flexWrap: "nowrap",
                    flexShrink: 0,
                  }}>
                    <Button8
                      style={{
                        position: "relative",
                        width: 79,
                        height: 36,
                        flexShrink: 0,
                      }}
                      buttonText={"Cancel"}
                      iconLeft={false}
                      iconRight={false}
                      leftIcon={<MediaIconUnfilledFilter2 />}
                      size={"md"}
                      type={"tertiary"}
                      destructive={"no"}
                      state={"default"}
                    />
                    <Button8
                      style={{
                        position: "relative",
                        width: 65,
                        height: 36,
                        flexShrink: 0,
                      }}
                      iconRight={false}
                      iconLeft={false}
                      buttonText={"Save"}
                      leftIcon={<MediaIconFilledPlus />}
                      size={"md"}
                      type={"primary"}
                      destructive={"no"}
                      state={"default"}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default OnlyMe;
