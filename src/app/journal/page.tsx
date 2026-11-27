import type { Metadata } from "next";
import { JournalListClient } from "@/components/journal/JournalListClient";

export const metadata: Metadata = {
  title: "Experiments & Journal",
  description:
    "Technical experiments, product ideas, engineering notes, and development updates from AKIELANCE.",
};

export default function JournalPage() {
  return (
    <div className="bg-obsidian min-h-screen">
      <section className="bg-horizon-grid border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
          <div className="max-w-3xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-accent">
              Experiments & Journal
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-ink-light sm:text-5xl">
              Notes from the Lab
            </h1>
            <p className="text-lg leading-relaxed text-ink-silver">
              Technical experiments, architectural notes, product ideas, and learnings recorded
              while building AKIELANCE.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <JournalListClient />
      </section>
    </div>
  );
}
