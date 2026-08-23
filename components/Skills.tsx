"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import { Section, SectionHeading } from "./Section";

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading number="03" title="Skillset" />

      <div className="flex flex-wrap gap-3">
        {skills.map((skill, i) => (
          <motion.span
            key={skill}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.3, delay: i * 0.04 }}
            className="rounded-full border border-white/10 bg-bg-raised px-4 py-2 font-mono text-sm text-ink-dim transition-colors hover:border-accent hover:text-accent"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </Section>
  );
}
