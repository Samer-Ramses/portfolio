"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowDown, Check, Copy, FileText } from "lucide-react";
import { samerData } from "@/data/samer";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { useToast } from "@/components/ToastProvider";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroShowcase() {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  // Subtle mouse-driven studio parallax for Samer's cutout portrait
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const bgShiftX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const bgShiftY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const portraitShiftX = useTransform(smoothX, [-1, 1], [5, -5]);
  const portraitShiftY = useTransform(smoothY, [-1, 1], [4, -4]);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(samerData.email);
      setCopied(true);
      showToast("Email copied to clipboard");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${samerData.email}`;
    }
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden border-b border-border bg-bg"
    >
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl grid-cols-1 items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:py-16">
        {/* Left 7 Cols: Bold Display Statement */}
        <div className="order-2 space-y-7 lg:order-1 lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-blue"
          >
            {samerData.role} · {samerData.location}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: EASE }}
            className="font-display text-[clamp(2.75rem,5.8vw,5rem)] font-bold leading-[1.04] tracking-[-0.03em] text-fg"
          >
            {samerData.heroHeadlineTop}
            <br />
            <span className="text-blue">{samerData.heroHeadlineAccent}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: EASE }}
            className="max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg"
          >
            {samerData.heroIntro}
          </motion.p>

          {/* Clean Two-Tier Action Strip — Zero Awkward Wrapping */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: EASE }}
            className="space-y-5 pt-2"
          >
            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-blue px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-hover"
              >
                <span>Explore Selected Work</span>
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>

              <Link
                href="/resume"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-border-strong bg-surface px-6 text-sm font-medium text-fg transition-colors hover:border-blue hover:text-blue"
              >
                <FileText className="h-4 w-4 text-blue" />
                <span>View CV</span>
              </Link>
            </div>

            {/* Quiet Secondary Row: Copy Email + Socials */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-fg-muted">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-blue"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-blue" />
                    <span className="text-blue">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-fg-subtle" />
                    <span>{samerData.email}</span>
                  </>
                )}
              </button>

              <span className="hidden h-3.5 w-px bg-border-strong sm:inline-block" />

              <a
                href={samerData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-blue"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href={samerData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-blue"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right 5 Cols: Studio Portrait Centerpiece sized crisply to native resolution */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
          className="order-1 lg:order-2 lg:col-span-5"
        >
          <div className="relative mx-auto w-full max-w-[360px] overflow-hidden rounded-[2rem] border border-border bg-bg-tint pt-5">
            {/* Layered Architectural Backdrop shifting gently with cursor */}
            <motion.div
              style={{ x: bgShiftX, y: bgShiftY }}
              className="pointer-events-none absolute -inset-4 calm-dots"
            />
            <motion.div
              style={{ x: bgShiftX, y: bgShiftY }}
              className="pointer-events-none absolute bottom-0 left-1/2 h-[74%] w-[82%] -translate-x-1/2 rounded-t-[10rem] bg-gradient-to-b from-[#cde0f2] to-[#ddeaf6]"
            />

            {/* Subtle top-left editorial coordinate label */}
            <div className="relative z-10 flex items-center justify-between px-6 font-mono text-[10px] uppercase tracking-[0.18em] text-blue/80">
              <span>{samerData.name}</span>
              <span>Full-Stack</span>
            </div>

            {/* Cutout Portrait rendered unoptimized & within its native 370x376px size so it stays crisp */}
            <motion.div
              style={{ x: portraitShiftX, y: portraitShiftY }}
              className="relative z-10 mt-3 flex justify-center px-6"
            >
              <Image
                src={samerData.photo}
                alt={samerData.name}
                width={370}
                height={376}
                priority
                unoptimized
                className="h-auto w-full max-w-[290px] select-none object-contain drop-shadow-[0_14px_20px_rgba(15,29,46,0.14)]"
              />
            </motion.div>

            {/* Clean bottom frosted strip */}
            <div className="relative z-20 mx-4 -mt-4 mb-4 flex items-center justify-between rounded-2xl border border-white/80 bg-white/85 px-4 py-2.5 backdrop-blur-md">
              <div>
                <p className="text-xs font-semibold text-fg">Next.js · React · Node.js</p>
                <p className="font-mono text-[10px] text-fg-muted">MongoDB · MySQL · Supabase</p>
              </div>
              <span className="rounded-full bg-blue-soft px-2.5 py-1 font-mono text-[10px] font-semibold text-blue">
                5+ Shipped
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
