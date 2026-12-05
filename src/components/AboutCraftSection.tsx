"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { samerData } from "@/data/samer";

export function AboutCraftSection() {
  const [activeTab, setActiveTab] = useState(samerData.stackTabs[0].id);
  const currentTab =
    samerData.stackTabs.find((tab) => tab.id === activeTab) ?? samerData.stackTabs[0];

  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-border bg-bg-soft/65 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Story Header */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-3 lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-blue">
              Approach &amp; Background
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-fg sm:text-4xl">
              {samerData.about.heading}
            </h2>
          </div>

          <div className="space-y-4 text-base leading-relaxed text-fg-muted lg:col-span-7">
            {samerData.about.story.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* 3 Clean Craft Pillars */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {samerData.about.pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="rounded-2xl border border-border bg-surface p-7"
            >
              <span className="font-mono text-xs font-semibold text-blue">
                {pillar.number}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-fg">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{pillar.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Tech Stack Explorer */}
        <div className="mt-16 rounded-3xl border border-border bg-surface p-6 sm:p-9">
          <div className="flex flex-col justify-between gap-6 border-b border-border pb-6 md:flex-row md:items-center">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-blue">
                Tech Stack
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-fg">
                Tools I build with daily
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {samerData.stackTabs.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      isActive
                        ? "bg-blue text-white"
                        : "bg-bg-soft text-fg-muted hover:text-fg"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <p className="max-w-sm text-sm leading-relaxed text-fg-muted">
              {currentTab.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {currentTab.items.map((item) => (
                <span
                  key={item}
                  className="rounded-xl border border-border bg-bg-soft px-3.5 py-2 font-mono text-xs font-medium text-fg"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Quiet, Confident Background Strip */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-border border-y border-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {samerData.credentials.map((cred) => (
            <div key={cred.label} className="py-5 sm:pe-6 lg:px-6 lg:first:ps-0 lg:last:pe-0">
              <p className="font-mono text-[11px] uppercase tracking-widest text-blue">
                {cred.label}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-fg">{cred.title}</p>
              <p className="mt-0.5 font-mono text-xs text-fg-subtle">{cred.meta}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
