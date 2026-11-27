"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { journalEntries, journalCategories, type JournalCategory } from "@/data/journal";

export function JournalListClient() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | JournalCategory>("All");

  const filtered =
    selectedCategory === "All"
      ? journalEntries
      : journalEntries.filter((entry) => entry.category === selectedCategory);

  return (
    <div className="space-y-10">
      <div
        role="tablist"
        aria-label="Filter journal entries by category"
        className="flex flex-wrap items-center gap-2.5 border-b border-white/10 pb-6"
      >
        {journalCategories.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                isSelected
                  ? "bg-ink-light text-obsidian"
                  : "border border-white/12 bg-white/[0.03] text-ink-silver hover:border-white/30 hover:text-ink-light"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-white/10 border-b border-white/10">
        {filtered.map((entry) => (
          <Link
            key={entry.slug}
            href={`/journal/${entry.slug}`}
            className="group grid grid-cols-1 gap-6 py-9 transition-colors hover:bg-white/[0.02] md:grid-cols-12 md:px-4"
          >
            <div className="md:col-span-3 space-y-1">
              <span className="block font-mono text-xs uppercase tracking-[0.16em] text-sky-accent">
                {entry.category}
              </span>
              <span className="block font-mono text-xs text-ink-silver">
                {entry.date} · {entry.readingTime}
              </span>
            </div>

            <div className="md:col-span-7 space-y-2.5">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-light transition-colors group-hover:text-sky-accent">
                {entry.title}
              </h2>
              <p className="text-sm leading-relaxed text-ink-silver">{entry.summary}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-midnight px-2.5 py-0.5 font-mono text-[11px] text-ink-silver"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="md:col-span-2 flex items-start justify-start md:justify-end">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-silver group-hover:text-ink-light">
                Read Note
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
