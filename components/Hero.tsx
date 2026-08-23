"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
// import { Volume2, VolumeX } from "lucide-react";
import RotatingBadge from "./RotatingBadge";
import OffsetButton from "./OffsetButton";

export default function Hero() {
  const [muted, setMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggleSound = () => {
    if (!audioRef.current) return;
    if (muted) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
    setMuted((m) => !m);
  };

  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col justify-center px-6 pt-32 md:px-16 lg:px-24"
    >
      <RotatingBadge />
      <audio ref={audioRef} src="/sound/ambient.mp3" loop />

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="font-mono text-sm text-accent"
      >
        Hi, my name is
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-display mt-2 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
      >
        Prisca Onyemaechi.
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="font-display mt-2 text-4xl font-semibold leading-[1.05] tracking-tight text-ink-dim sm:text-5xl md:text-6xl"
      >
        I enjoy playing around with code.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-6 max-w-xl text-ink-dim"
      >
        I&apos;m a frontend developer focused on turning ideas and designs into 
        thoughtful, functional web experiences. Currently building at{" "}
        <span className="text-ink">MedLabConvo</span> and{" "}
        <span className="text-ink">Rise Academy</span>.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-10 flex items-center gap-6"
      >
        <OffsetButton href="#projects">View projects</OffsetButton>

        {/* <button
          onClick={toggleSound}
          aria-label={muted ? "Play ambient sound" : "Mute ambient sound"}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-ink-dim transition-colors hover:border-accent hover:text-accent"
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button> */}
      </motion.div>
    </section>
  );
}
