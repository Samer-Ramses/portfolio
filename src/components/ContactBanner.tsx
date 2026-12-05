"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, FileText, Mail, Phone } from "lucide-react";
import { samerData } from "@/data/samer";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { useToast } from "@/components/ToastProvider";

export function ContactBanner() {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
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
    <section id="contact" className="scroll-mt-20 border-t border-border bg-bg-tint/65">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-blue">
              Start a Conversation
            </p>
            <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-fg sm:text-5xl">
              Have a product or role in mind?{" "}
              <span className="text-blue">Let&apos;s build it.</span>
            </h2>
            <p className="max-w-lg text-base leading-relaxed text-fg-muted">
              Available for Full-Stack Software Engineering roles and end-to-end client web
              applications.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            <button
              type="button"
              onClick={handleCopy}
              className="group flex items-center justify-between rounded-2xl border border-border-strong bg-surface px-5 py-4 text-start transition-colors hover:border-blue"
            >
              <span className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-blue" />
                <span className="font-mono text-sm font-medium text-fg">
                  {samerData.email}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-fg-subtle group-hover:text-blue">
                {copied ? <Check className="h-3.5 w-3.5 text-blue" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </span>
            </button>

            <a
              href={samerData.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-border-strong bg-surface px-5 py-4 transition-colors hover:border-blue"
            >
              <span className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-blue" />
                <span className="font-mono text-sm font-medium text-fg">
                  {samerData.phoneDisplay}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-fg-subtle group-hover:text-blue">
                <span>WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>
        </div>

        {/* Clean Footer */}
        <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-border-strong/60 pt-8 text-xs text-fg-muted sm:flex-row">
          <p className="font-mono">© 2026 {samerData.name}</p>
          <div className="flex items-center gap-5">
            <Link
              href="/resume"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-blue"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </Link>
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
        </footer>
      </div>
    </section>
  );
}
