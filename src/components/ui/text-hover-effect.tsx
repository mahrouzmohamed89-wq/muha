"use client";
import React, { useRef, useState, useId } from "react";

export function TextHoverEffect({
  text,
  duration = 0.2,
}: {
  text: string;
  duration?: number;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const id = useId();
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [maskPosition, setMaskPosition] = useState({ cx: "50%", cy: "50%" });

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const cxPercentage = ((e.clientX - rect.left) / rect.width) * 100;
    const cyPercentage = ((e.clientY - rect.top) / rect.height) * 100;
    setMaskPosition({
      cx: `${cxPercentage}%`,
      cy: `${cyPercentage}%`,
    });
  };

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      viewBox="0 0 300 100"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      className="select-none cursor-default"
    >
      <defs>
        <linearGradient
          id={`textGradient-${id}`}
          gradientUnits="userSpaceOnUse"
          cx="50%"
          cy="50%"
          r="25%"
        >
          {hovered && (
            <>
              <stop offset="0%" stopColor="#00ff88" />
              <stop offset="50%" stopColor="#0066ff" />
              <stop offset="100%" stopColor="#00ff88" />
            </>
          )}
        </linearGradient>
        <radialGradient
          id={`revealMask-${id}`}
          gradientUnits="userSpaceOnUse"
          r="20%"
          cx={maskPosition.cx}
          cy={maskPosition.cy}
          style={{ transition: `cx ${duration}s, cy ${duration}s` }}
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </radialGradient>
        <mask id={`textMask-${id}`}>
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill={`url(#revealMask-${id})`}
          />
        </mask>
      </defs>
      {/* Stroke outline base */}
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        strokeWidth="0.5"
        className="font-display font-black fill-transparent stroke-[#333] text-7xl"
        style={{ fontFamily: "'Syne', sans-serif", fontSize: "5rem" }}
      >
        {text}
      </text>
      {/* Animated gradient fill */}
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        strokeWidth="0.5"
        className="font-display font-black"
        style={{
          fill: `url(#textGradient-${id})`,
          stroke: `url(#textGradient-${id})`,
          fontFamily: "'Syne', sans-serif",
          fontSize: "5rem",
        }}
        mask={`url(#textMask-${id})`}
      >
        {text}
      </text>
    </svg>
  );
}
