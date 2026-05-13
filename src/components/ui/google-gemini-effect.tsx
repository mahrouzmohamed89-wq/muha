"use client";
import React from "react";
import { motion, MotionValue } from "framer-motion";

const transition = {
  duration: 0,
  ease: "linear",
};

export function GoogleGeminiEffect({
  pathLengths,
  title,
  description,
}: {
  pathLengths: MotionValue<number>[];
  title?: string;
  description?: string;
}) {
  return (
    <div className="sticky top-80">
      {title && (
        <p className="absolute top-8 left-1/2 -translate-x-1/2 font-display text-white text-lg font-bold text-center">
          {title}
        </p>
      )}
      {description && (
        <p className="absolute top-16 left-1/2 -translate-x-1/2 text-white/50 text-sm text-center max-w-xs">
          {description}
        </p>
      )}
      <svg
        width="1000"
        height="600"
        viewBox="0 0 1000 600"
        fill="none"
        className="absolute -top-60 left-1/2 -translate-x-1/2 w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d="M0 400 Q 250 100 500 400 Q 750 700 1000 400"
          stroke="url(#g1)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          style={{ pathLength: pathLengths[0] }}
          transition={transition}
        />
        <motion.path
          d="M0 420 Q 250 120 500 420 Q 750 720 1000 420"
          stroke="url(#g2)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          style={{ pathLength: pathLengths[1] }}
          transition={transition}
        />
        <motion.path
          d="M0 440 Q 250 140 500 440 Q 750 740 1000 440"
          stroke="url(#g3)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          style={{ pathLength: pathLengths[2] }}
          transition={transition}
        />
        <motion.path
          d="M0 460 Q 250 160 500 460 Q 750 760 1000 460"
          stroke="url(#g4)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          style={{ pathLength: pathLengths[3] }}
          transition={transition}
        />
        <motion.path
          d="M0 480 Q 250 180 500 480 Q 750 780 1000 480"
          stroke="url(#g5)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          style={{ pathLength: pathLengths[4] }}
          transition={transition}
        />

        <defs>
          <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00ff88" />
            <stop offset="100%" stopColor="#0066ff" />
          </linearGradient>
          <linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0066ff" />
            <stop offset="100%" stopColor="#00ff88" />
          </linearGradient>
          <linearGradient id="g3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00ff88" />
            <stop offset="50%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#0066ff" />
          </linearGradient>
          <linearGradient id="g4" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0066ff" />
            <stop offset="100%" stopColor="#00ff88" />
          </linearGradient>
          <linearGradient id="g5" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00ff88" />
            <stop offset="100%" stopColor="#0066ff" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
