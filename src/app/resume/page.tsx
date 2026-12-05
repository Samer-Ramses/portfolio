import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, FileText } from "lucide-react";
import { samerData } from "@/data/samer";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Resume / CV",
  description: `View and download ${samerData.name}'s Full-Stack Software Engineer resume (PDF).`,
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    title: `Resume — ${samerData.name}`,
    description: `View and download ${samerData.name}'s Full-Stack Software Engineer resume (PDF).`,
    url: `${SITE_URL}/resume`,
  },
};

export default function ResumePage() {
  return (
    <main className="bg-bg pb-20 pt-10 sm:pt-14">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Back link */}
        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-xs font-medium text-fg-muted transition-colors hover:text-blue"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Portfolio</span>
        </Link>

        {/* Header & Action Controls */}
        <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-blue">
              Curriculum Vitae
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">
              {samerData.name} — Resume
            </h1>
            <p className="text-sm text-fg-muted">
              {samerData.role} · Updated PDF Preview
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={samerData.resumeUrl}
              download="Samer-Ramses-CV.pdf"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-blue px-5 text-xs font-semibold text-white transition-colors hover:bg-blue-hover"
            >
              <Download className="h-4 w-4" />
              <span>Download PDF</span>
            </a>

            <a
              href={samerData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border-strong bg-surface px-5 text-xs font-semibold text-fg transition-colors hover:border-blue hover:text-blue"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Open Full Screen</span>
            </a>
          </div>
        </div>

        {/* Embedded In-Site PDF Viewer */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
          {/* Viewer Top Strip */}
          <div className="flex items-center justify-between border-b border-border bg-bg-soft px-5 py-3">
            <div className="flex items-center gap-2 text-xs font-medium text-fg">
              <FileText className="h-4 w-4 text-blue" />
              <span className="font-mono">Samer-Ramses-CV.pdf</span>
            </div>
            <a
              href={samerData.resumeUrl}
              download="Samer-Ramses-CV.pdf"
              className="font-mono text-[11px] font-medium text-blue hover:underline"
            >
              Save copy ↓
            </a>
          </div>

          {/* PDF Frame with Clean Fallback for Browsers Without Inline PDF Support */}
          <object
            data={`${samerData.resumeUrl}#view=FitH&toolbar=1`}
            type="application/pdf"
            aria-label={`${samerData.name} Resume PDF`}
            className="h-[78vh] min-h-[680px] w-full bg-bg-soft"
          >
            <div className="flex flex-col items-center justify-center gap-4 px-6 py-20 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-soft text-blue">
                <FileText className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-semibold text-fg">
                  Inline PDF preview isn&apos;t supported on this browser.
                </p>
                <p className="text-sm text-fg-muted">
                  You can open or download the PDF directly using the buttons below.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a
                  href={samerData.resumeUrl}
                  download="Samer-Ramses-CV.pdf"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-blue px-5 text-xs font-semibold text-white hover:bg-blue-hover"
                >
                  <Download className="h-4 w-4" />
                  <span>Download CV (PDF)</span>
                </a>
                <a
                  href={samerData.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-border-strong bg-surface px-5 text-xs font-semibold text-fg hover:border-blue hover:text-blue"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open PDF</span>
                </a>
              </div>
            </div>
          </object>
        </div>
      </div>
    </main>
  );
}
