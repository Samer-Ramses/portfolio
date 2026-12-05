"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/samer";

interface ProjectCoverProps {
  project: ProjectItem;
  aspect?: "showcase" | "banner";
}

const TONE_MAP: Record<ProjectItem["coverTone"], string> = {
  cerulean: "from-[#e3eef9] via-[#edf4fb] to-[#d5e6f7]",
  slate: "from-[#e7eff7] via-[#f1f6fb] to-[#dce7f2]",
  mist: "from-[#e9f2fa] via-[#f4f8fc] to-[#d9e9f6]",
};

export function ProjectCover({ project, aspect = "showcase" }: ProjectCoverProps) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  };

  const aspectClass =
    aspect === "banner" ? "aspect-[21/9] min-h-[260px]" : "aspect-[16/10]";

  if (project.image) {
    return (
      <div
        className={`group/cover relative w-full overflow-hidden rounded-3xl border border-border bg-bg-soft shadow-sm transition-shadow duration-500 hover:shadow-md ${
          aspect === "banner" ? "aspect-[16/10]" : "aspect-[16/10]"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover/cover:scale-[1.02]"
        />
        {aspect === "showcase" && (
          <span className="pointer-events-none absolute bottom-4 end-4 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white/90 text-fg shadow-xs backdrop-blur-xs transition-all duration-300 group-hover/cover:border-blue group-hover/cover:bg-blue group-hover/cover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className={`group/cover relative w-full overflow-hidden rounded-3xl border border-border bg-gradient-to-br ${TONE_MAP[project.coverTone]} ${aspectClass}`}
    >
      {/* Subtle interactive light spotlight following cursor */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.65), transparent 65%)`,
        }}
      />

      {/* Subtle architectural dot pattern */}
      <div className="pointer-events-none absolute inset-0 calm-dots opacity-70" />

      {/* Oversized quiet watermark number */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 end-5 select-none font-display text-[9rem] font-bold leading-none text-blue/[0.08] transition-transform duration-700 ease-out group-hover/cover:-translate-y-2 sm:text-[11rem]"
      >
        {project.number}
      </span>

      {/* Top minimal bar */}
      <div className="relative z-10 flex items-center justify-between p-5 sm:p-7">
        <span className="rounded-full border border-white/80 bg-white/75 px-3 py-1 font-mono text-[11px] font-medium text-blue backdrop-blur-xs">
          {project.category}
        </span>

        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/80 text-fg transition-all duration-300 group-hover/cover:bg-blue group-hover/cover:text-white">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      {/* Centered Clean Studio Typographic Specimen */}
      <div className="relative z-10 flex h-[calc(100%-6.5rem)] flex-col justify-end p-5 sm:p-7">
        <div className="max-w-md space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-blue/80">
            {project.coverLabel}
          </p>
          <p className="font-display text-3xl font-bold tracking-tight text-fg transition-transform duration-500 ease-out group-hover/cover:translate-x-1 sm:text-4xl">
            {project.title}
          </p>
        </div>
      </div>
    </div>
  );
}
