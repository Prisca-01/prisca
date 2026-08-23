"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { nav } from "@/lib/data";
import OffsetButton from "./OffsetButton";

export default function Nav() {
  const [active, setActive] = useState("about");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = nav.map((n) => document.getElementById(n.id));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <nav className="flex w-full max-w-4xl items-center justify-between rounded-2xl border border-white/10 bg-bg-raised/80 px-5 py-3 backdrop-blur-md">
        <a href="#about" className="font-display text-lg font-semibold tracking-tight">
          prisca<span className="text-accent">.</span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {nav.slice(0, -1).map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`font-mono text-xs transition-colors ${
                active === item.id ? "text-accent" : "text-ink-dim hover:text-ink"
              }`}
            >
              <span className="text-accent">{item.number}.</span> {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <OffsetButton href="#contact" className="text-xs">
            Say hello
          </OffsetButton>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex items-center gap-2 font-mono text-xs text-ink md:hidden"
        >
          MENU
          <span className="flex flex-col gap-[3px]">
            <span
              className={`h-[2px] w-5 bg-ink transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`}
            />
            <span className={`h-[2px] w-5 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
            <span
              className={`h-[2px] w-5 bg-ink transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-4 top-20 rounded-2xl border border-white/10 bg-bg-raised p-6 md:hidden"
          >
            <nav className="flex flex-col gap-4">
              {nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="font-mono text-sm text-ink"
                >
                  <span className="text-accent">{item.number}.</span> {item.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}