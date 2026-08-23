"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/data";
import { Section, SectionHeading } from "./Section";

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading number="02" title="Experience" />

      <div className="flex flex-col divide-y divide-white/10 border-y border-white/10">
        {experience.map((job, i) => (
          <motion.div
            key={job.company}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="grid grid-cols-1 gap-2 py-6 md:grid-cols-[180px_1fr] md:gap-8"
          >
            <span className="font-mono text-sm text-ink-dim">{job.period}</span>
            <div>
              <h3 className="font-display text-lg font-semibold text-ink">
                {job.role} <span className="text-accent">· {job.company}</span>
              </h3>
              <p className="mt-2 max-w-2xl text-ink-dim">{job.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}