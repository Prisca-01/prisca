"use client";

import { motion } from "framer-motion";
import { articles } from "@/lib/data";
import { Section, SectionHeading } from "./Section";
import RevealCard from "./RevealCard";

export default function Articles() {
  return (
    <Section id="articles">
      <SectionHeading number="05" title="Featured Articles" />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {articles.map((article, i) => (
          <motion.div
            key={article.url}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          >
            <RevealCard
              href={article.url}
              eyebrow="MD"
              title="Read on Medium"
              image={article.image}
              index={i}
            >
              <h3 className="font-display text-base font-semibold leading-snug text-ink">
                {article.title}
              </h3>
              <p className="mt-2 text-sm text-ink-dim">{article.summary}</p>
            </RevealCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}