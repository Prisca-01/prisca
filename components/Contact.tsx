"use client";

import { motion } from "framer-motion";
import OffsetButton from "./OffsetButton";

export default function Contact() {
  return (
    <section
      id="contact"
      className="flex flex-col items-center px-6 py-20 text-center md:px-16"
    >
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="section-number text-sm"
      >
        06. What&apos;s next?
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="font-display mt-3 text-4xl font-semibold tracking-tight sm:text-5xl"
      >
        Get in touch
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-4 max-w-md text-ink-dim"
      >
        I&apos;m always happy to connect, exchange ideas, or talk about 
        something interesting you&apos;re building. My inbox is open.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-10"
      >
        <OffsetButton href="mailto:priscaonyemaechi26@gmail.com">
          Say hello
        </OffsetButton>
      </motion.div>
    </section>
  );
}