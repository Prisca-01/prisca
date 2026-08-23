"use client";

import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import { Section, SectionHeading } from "./Section";
import RevealCard from "./RevealCard";
import { GithubIcon, ExternalLinkIcon } from "./Icons";
export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading number="04" title="Some Things I've Built" />

      <div className="flex flex-col gap-16">
        {projects.map((project, i) => {
          const link = project.github || project.live || "";
          const clickable = Boolean(link);

          return (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-5 md:items-center md:gap-4"
            >
              <div
                className={`md:col-span-3 ${i % 2 === 1 ? "md:order-2" : ""}`}
              >
                <RevealCard
                  href={link}
                  clickable={clickable}
                  eyebrow={project.name.slice(0, 2).toUpperCase()}
                  title={project.name}
                  image={project.image}
                  index={i}
                >
                  <span className="sr-only">{project.name}</span>
                </RevealCard>
              </div>

              <div
                className={`md:col-span-2 ${i % 2 === 1 ? "md:order-1 md:text-right" : ""}`}
              >
                {project.status ? (
                  <span className="font-mono text-xs uppercase tracking-wide text-accent">
                    {project.status}
                  </span>
                ) : (
                  <span className="font-mono text-xs uppercase tracking-wide text-accent">
                    Featured Project
                  </span>
                )}
                <h3 className="font-display mt-1 text-xl font-semibold text-ink">
                  {project.name}
                </h3>

                <div className="mt-3 rounded-lg border border-white/10 bg-bg-raised p-4 text-sm text-ink-dim">
                  {project.description}
                </div>

                <ul
                  className={`mt-4 flex flex-wrap gap-3 font-mono text-xs text-ink-dim ${
                    i % 2 === 1 ? "md:justify-end" : ""
                  }`}
                >
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>

                {(project.github || project.live) && (
                  <div
                    className={`mt-4 flex gap-4 text-ink-dim ${
                      i % 2 === 1 ? "md:justify-end" : ""
                    }`}
                  >
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} on GitHub`}
                        className="transition-colors hover:text-accent"
                      >
                        <GithubIcon size={18} />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} live site`}
                        className="transition-colors hover:text-accent"
                      >
                        <ExternalLinkIcon size={18} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}