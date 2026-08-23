"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skills } from "@/lib/data";

export default function Loader({ onDone }: { onDone: () => void }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (index >= skills.length) {
      const t = setTimeout(() => {
        setVisible(false);
        setTimeout(onDone, 500);
      }, 250);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setIndex((i) => i + 1), 130);
    return () => clearTimeout(t);
  }, [index, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-bg"
        >
          <span className="font-display text-2xl font-semibold tracking-tight">
            prisca<span className="text-accent">.</span>
          </span>
          <div className="font-mono text-sm text-ink-dim">
            {skills[Math.min(index, skills.length - 1)]}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}