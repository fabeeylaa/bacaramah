"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

const DEFAULT_HREF = "#";
const COMPACT_LAYOUT_BREAKPOINT = 1280;
const ANIMATION_DURATION_MS = 450;
const ICON_SIZE = 32;
const ICON_OFFSET = 8;

function ArrowFillButton({
  btnText = "Hover Me",
  href = DEFAULT_HREF,
  className = "",
  bgColor = "#171717",
  textColor = "#ffffff",
  fillBgColor = "#ffffff",
  fillTextColor = "#171717",
  arrowColor,
  ...props
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isCompactLayout, setIsCompactLayout] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(max-width: ${COMPACT_LAYOUT_BREAKPOINT - 1}px)`);
    const sync = (e) => setIsCompactLayout(e.matches);
    sync(mediaQuery);
    mediaQuery.addEventListener("change", sync);
    return () => mediaQuery.removeEventListener("change", sync);
  }, []);

  const active = isHovered || isPressed;
  const ease = `cubic-bezier(0.785, 0.135, 0.15, 0.86)`;

  return (
    <a
      href={href}
      {...props}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onPointerDown={() => isCompactLayout && setIsPressed(true)}
      onPointerUp={() => setIsPressed(false)}
      onPointerCancel={() => setIsPressed(false)}
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-full cursor-pointer px-8 ${className}`}
      style={{
        display: "inline-flex",
        height: "56px",
        backgroundColor: bgColor,
        color: textColor,
        border: `1px solid ${bgColor}`,
        borderRadius: "9999px",
        overflow: "hidden",
        cursor: "pointer",
        transition: `all ${ANIMATION_DURATION_MS}ms ${ease}`,
      }}
    >
      <span style={{ position: "relative", zIndex: 10, fontSize: "16px", whiteSpace: "nowrap" }}>
        {btnText}
      </span>

      {/* Background fill circle */}
      <div
        style={{
          position: "absolute",
          borderRadius: "50%",
          backgroundColor: fillBgColor,
          transition: `all ${ANIMATION_DURATION_MS}ms ${ease}`,
          top: active ? "0px" : `calc((100% - ${ICON_SIZE}px) / 2)`,
          right: active ? "0px" : `${ICON_OFFSET}px`,
          bottom: active ? "0px" : `calc((100% - ${ICON_SIZE}px) / 2)`,
          left: active ? "0px" : `calc(100% - ${ICON_OFFSET}px - ${ICON_SIZE}px)`,
        }}
      />

      {/* Text reveal overlay */}
      <div
        style={{
          position: "absolute",
          top: "0px",
          right: "0px",
          bottom: "0px",
          left: "0px",
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          paddingLeft: "16px",
          paddingRight: `${ICON_OFFSET + ICON_SIZE + 16}px`,
          overflow: "hidden",
          clipPath: active ? "inset(0% 0% 0% 0%)" : `inset(calc((100% - ${ICON_SIZE}px) / 2) ${ICON_OFFSET}px calc((100% - ${ICON_SIZE}px) / 2) calc(100% - ${ICON_OFFSET}px - ${ICON_SIZE}px))`,
          transition: `clip-path ${ANIMATION_DURATION_MS}ms ${ease}`,
          whiteSpace: "nowrap",
        }}
      >
        <span style={{ color: fillTextColor }}>{btnText}</span>
      </div>

      {/* Arrow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          right: `${ICON_OFFSET}px`,
          zIndex: 20,
          width: `${ICON_SIZE}px`,
          height: `${ICON_SIZE}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          backgroundColor: fillBgColor,
          color: arrowColor || fillTextColor,
          transform: "translateY(-50%)",
        }}
      >
        <ArrowRight
          style={{
            position: "absolute",
            width: "14px",
            height: "14px",
            left: "50%",
            top: "50%",
            transform: active ? "translate(-50%, -50%) scale(1)" : "translate(-50%, -50%) scale(0)",
            transition: `transform ${ANIMATION_DURATION_MS}ms ${ease}`,
          }}
        />
        <ArrowRight
          style={{
            position: "absolute",
            width: "14px",
            height: "14px",
            left: "50%",
            top: "50%",
            transform: active ? "translate(-50%, -50%) scale(0)" : "translate(-50%, -50%) scale(1)",
            transition: `transform ${ANIMATION_DURATION_MS}ms ${ease}`,
          }}
        />
      </div>
    </a>
  );
}

export default ArrowFillButton;
