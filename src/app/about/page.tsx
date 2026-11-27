import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { AkielanceSymbol } from "@/components/brand/AkielanceMark";
import { Reveal } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "About AKIELANCE",
  description:
    "The philosophy, vision, and mission behind AKIELANCE — an independent, founder-led technology brand building meaningful digital products.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-obsidian bg-horizon-grid border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="max-w-3xl space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-accent">
              About AKIELANCE
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-ink-light sm:text-5xl lg:text-6xl">
              {siteConfig.brand.philosophy}
            </h1>
            <p className="text-lg leading-relaxed text-ink-silver sm:text-xl">
              AKIELANCE is a founder-led emerging technology brand built on a clear conviction:
              meaningful software comes from combining engineering rigor with thoughtful design.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-alabaster text-ink-dark border-b border-black/10">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
              <div className="border border-black/10 bg-white/70 p-9 space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-slate">
                  Vision
                </p>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-dark">
                  Expanding Possibilities
                </h2>
                <p className="text-base leading-relaxed text-ink-slate">
                  {siteConfig.brand.vision}
                </p>
              </div>

              <div className="border border-black/10 bg-white/70 p-9 space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-slate">
                  Mission
                </p>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-dark">
                  Practical Innovation
                </h2>
                <p className="text-base leading-relaxed text-ink-slate">
                  {siteConfig.brand.mission}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Etymology & Identity */}
      <section className="bg-obsidian text-ink-light border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5 space-y-5">
                <div className="inline-flex items-center justify-center rounded-xl border border-white/12 bg-midnight p-5 text-ink-light">
                  <AkielanceSymbol size={44} />
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-accent">
                  The Name & Mark
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.025em]">
                  AK + CIEL
                </h2>
                <p className="text-base leading-relaxed text-ink-silver">
                  The AKIELANCE wordmark and horizon-A symbol represent a single upward vector:
                  grounded in disciplined execution while reaching into open sky.
                </p>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="border border-white/10 bg-midnight p-8 space-y-3">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-sky-accent">
                    AK — Founder Identity
                  </span>
                  <p className="text-base leading-relaxed text-ink-silver">
                    Rooted in the identity of its founder, {siteConfig.founder.name}, anchoring the
                    brand in personal accountability and hands-on engineering.
                  </p>
                </div>

                <div className="border border-white/10 bg-midnight p-8 space-y-3">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-sky-accent">
                    CIEL — Sky & Open Space
                  </span>
                  <p className="text-base leading-relaxed text-ink-silver">
                    Inspired by the French word for sky, symbolizing altitude, limitless scope,
                    and the ambition to build technology that scales globally.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Founder-Led Clarity */}
      <section className="bg-midnight text-ink-light">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
          <Reveal>
            <div className="max-w-3xl space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-accent">
                Where We Stand Today
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.025em]">
                An Independent, Founder-Led Beginning
              </h2>
              <p className="text-base leading-relaxed text-ink-silver">
                AKIELANCE is intentionally transparent about its stage: it is currently a
                founder-led emerging brand operated by {siteConfig.founder.name}. Rather than
                manufacturing artificial scale, every release, prototype, and engineering note is
                built directly—laying the foundation for a durable technology company over time.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full bg-ink-light px-6 py-3 text-sm font-medium text-obsidian transition-colors hover:bg-sky-accent"
                >
                  Explore Projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/founder"
                  className="inline-flex items-center gap-2 rounded-full border border-white/18 px-6 py-3 text-sm font-medium text-ink-light transition-colors hover:border-white/40"
                >
                  Meet {siteConfig.founder.name}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
