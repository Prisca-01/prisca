"use client";

import { motion } from "framer-motion";

const text = "FRONTEND DEVELOPER • FRONTEND DEVELOPER • ";

export default function RotatingBadge() {
  return (
    <div className="pointer-events-none absolute left-250 top-24 hidden h-24 w-24 -translate-x-1/2 md:block">
      <motion.svg
        viewBox="0 0 200 200"
        className="h-full w-full"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
      >
        <defs>
          <path
            id="circlePath"
            d="M 100,100 m -75,0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
            fill="none"
          />
        </defs>
        <text className="fill-ink-dim font-mono text-[14px] uppercase tracking-[0.2em]">
          <textPath href="#circlePath">{text}</textPath>
        </text>
      </motion.svg>
    </div>
  );
}