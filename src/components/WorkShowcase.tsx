"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { samerData, type ProjectFilterTag } from "@/data/samer";
import { ProjectCover } from "@/components/ProjectCover";

const FILTERS: ProjectFilterTag[] = ["All", "Next.js", "Supabase", "Firebase", "Real-Time", "Payments"];

export function WorkShowcase() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterTag>("All");

  const filteredProjects =
    activeFilter === "All"
      ? samerData.projects
      : samerData.projects.filter((project) => project.filterTags.includes(activeFilter));

  return (
    <section id="work" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header + Interactive Tech Filter */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-blue">
              Selected Work
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-fg sm:text-5xl">
              Products I&apos;ve built &amp; shipped.
            </h2>
          </div>

          {/* Interactive Filter Pills — Always Single Row */}
          <div className="flex max-w-full shrink-0 items-center gap-1 overflow-x-auto rounded-full border border-border bg-bg-soft p-1.5">
            {FILTERS.map((tag) => {
              const isActive = activeFilter === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setActiveFilter(tag)}
                  className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive ? "text-white" : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="workFilterPill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-blue"
                    />
                  )}
                  <span className="relative z-10">{tag}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Alternating Spacious Project Showcases */}
        <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-28">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const reversed = index % 2 === 1;
              return (
                <motion.article
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  {/* Visual Cover (7 cols) */}
                  <Link
                    href={`/projects/${project.slug}`}
                    className={`block lg:col-span-7 ${reversed ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <ProjectCover project={project} aspect="showcase" />
                  </Link>

                  {/* Narrative & CTA (5 cols) */}
                  <div
                    className={`space-y-5 lg:col-span-5 ${reversed ? "lg:order-1" : "lg:order-2"}`}
                  >
                    <div className="flex items-center gap-3 font-mono text-xs text-fg-subtle">
                      <span className="font-semibold text-blue">{project.number}</span>
                      <span>/</span>
                      <span>{project.role}</span>
                    </div>

                    <div className="space-y-2">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group/title inline-block"
                      >
                        <h3 className="font-display text-3xl font-bold tracking-tight text-fg transition-colors group-hover/title:text-blue">
                          {project.title}
                        </h3>
                      </Link>
                      <p className="text-sm font-medium text-blue">{project.tagline}</p>
                    </div>

                    <p className="text-base leading-relaxed text-fg-muted">
                      {project.summary}
                    </p>

                    {/* Stack tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border bg-bg-soft px-3 py-1 font-mono text-[11px] text-fg-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-5 pt-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-fg transition-colors hover:text-blue"
                      >
                        <span>View Project Details</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>

                      <div className="flex items-center gap-3.5 text-xs font-medium text-fg-muted">
                        {project.links.live && (
                          <a
                            href={project.links.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 transition-colors hover:text-blue"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {project.links.demo && (
                          <a
                            href={project.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 transition-colors hover:text-blue"
                          >
                            <span>Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {project.links.github && (
                          <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 transition-colors hover:text-blue"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
