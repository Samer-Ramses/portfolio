"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from "lucide-react";
import type { ProjectItem, ProjectScreenshot } from "@/data/samer";
import { ProjectCover } from "@/components/ProjectCover";
import { ContactBanner } from "@/components/ContactBanner";

interface ProjectDetailViewProps {
  project: ProjectItem;
  nextProject: ProjectItem;
}

export function ProjectDetailView({ project, nextProject }: ProjectDetailViewProps) {
  const gallery: ProjectScreenshot[] = project.gallery ?? [];
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeShot = lightboxIndex !== null ? gallery[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % gallery.length));
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + gallery.length) % gallery.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, gallery.length]);

  const showPrev = () =>
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + gallery.length) % gallery.length
    );

  const showNext = () =>
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % gallery.length));

  return (
    <>
      <article className="bg-bg pb-24 pt-10 sm:pt-14">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          {/* Back link */}
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 text-xs font-medium text-fg-muted transition-colors hover:text-blue"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Selected Work</span>
          </Link>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div className="space-y-3">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-blue">
                Project {project.number} · {project.category}
              </p>
              <h1 className="font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl">
                {project.title}
              </h1>
              <p className="max-w-2xl text-lg text-fg-muted">{project.tagline}</p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-1.5 rounded-full bg-blue px-5 text-xs font-semibold text-white transition-colors hover:bg-blue-hover"
                >
                  <span>Visit Live</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-1.5 rounded-full border border-border-strong bg-surface px-5 text-xs font-semibold text-fg transition-colors hover:border-blue hover:text-blue"
                >
                  <span>Watch Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-1.5 rounded-full border border-border-strong bg-surface px-5 text-xs font-semibold text-fg transition-colors hover:border-blue hover:text-blue"
                >
                  <span>View Code</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.div>

          {/* Main Visual Banner */}
          <div className="mt-10">
            <ProjectCover project={project} aspect="banner" />
          </div>

          {/* Clean Meta Strip */}
          <div className="mt-8 grid grid-cols-1 gap-6 rounded-2xl border border-border bg-bg-soft/70 p-6 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-fg-subtle">
                Role
              </p>
              <p className="mt-1 text-sm font-semibold text-fg">{project.role}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-fg-subtle">
                Category
              </p>
              <p className="mt-1 text-sm font-semibold text-fg">{project.category}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-fg-subtle">
                Tech Stack
              </p>
              <p className="mt-1 font-mono text-xs text-fg-muted">
                {project.stack.join(" · ")}
              </p>
            </div>
          </div>

          {/* Story & What Was Built */}
          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-blue">
                Overview
              </p>
              <p className="text-base leading-relaxed text-fg-muted">{project.overview}</p>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-blue">
                What I Built
              </p>
              <ul className="space-y-3">
                {project.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-4 text-sm leading-relaxed text-fg"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Screenshot Gallery (supports any count with balanced rows + full lightbox nav) */}
          {gallery.length > 0 && (
            <section className="mt-16 border-t border-border pt-14">
              <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-blue">
                  Screens &amp; Interface ({gallery.length})
                </p>
                <span className="font-mono text-[11px] text-fg-subtle">
                  Click any screen to browse full-size
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {gallery.map((shot, idx) => {
                  const spanFull = idx === 0 && gallery.length % 2 === 1;
                  return (
                    <button
                      key={`${shot.src}-${idx}`}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className={`group overflow-hidden rounded-2xl border border-border bg-surface text-start transition-all hover:border-blue hover:shadow-md ${
                        spanFull ? "md:col-span-2" : ""
                      }`}
                    >
                      <div className="relative overflow-hidden bg-bg-soft">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={shot.src}
                          alt={shot.caption}
                          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
                        />
                        <span className="absolute bottom-3 end-3 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-white/90 text-fg opacity-0 transition-opacity group-hover:opacity-100">
                          <Expand className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <p className="px-4 py-3 text-xs font-medium text-fg-muted">
                        {shot.caption}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Next Project Navigation Card */}
          <div className="mt-20 border-t border-border pt-12">
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col justify-between gap-4 rounded-3xl border border-border bg-bg-soft p-8 transition-colors hover:border-blue sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-blue">
                  Next Project · {nextProject.number}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-fg transition-colors group-hover:text-blue sm:text-3xl">
                  {nextProject.title}
                </h2>
                <p className="mt-1 text-sm text-fg-muted">{nextProject.tagline}</p>
              </div>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface text-fg transition-colors group-hover:border-blue group-hover:bg-blue group-hover:text-white">
                <ArrowRight className="h-5 w-5" />
              </span>
            </Link>
          </div>
        </div>
      </article>

      {/* Lightbox Modal with Prev/Next Navigation & Keyboard Support */}
      {activeShot && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.caption}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-fg/85 p-4 backdrop-blur-xs sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close preview"
              className="absolute end-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white/95 text-fg shadow-xs hover:border-blue hover:text-blue"
            >
              <X className="h-4 w-4" />
            </button>

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous screenshot"
                  className="absolute start-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white/95 text-fg shadow-md hover:border-blue hover:text-blue"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next screenshot"
                  className="absolute end-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white/95 text-fg shadow-md hover:border-blue hover:text-blue"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeShot.src}
              alt={activeShot.caption}
              className="max-h-[80vh] w-full bg-bg-soft object-contain"
            />
            <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-3 text-xs">
              <p className="font-medium text-fg-muted">{activeShot.caption}</p>
              <span className="shrink-0 font-mono text-fg-subtle">
                {lightboxIndex + 1} / {gallery.length}
              </span>
            </div>
          </div>
        </div>
      )}

      <ContactBanner />
    </>
  );
}
