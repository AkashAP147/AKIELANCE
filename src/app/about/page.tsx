import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { AkielanceSymbol } from "@/components/brand/AkielanceMark";
import { GitHubIcon, LinkedInIcon } from "@/components/brand/SocialIcons";
import { ContactFormClient } from "@/components/contact/ContactFormClient";
import { Reveal } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "About",
  description:
    "About AKIELANCE — company philosophy, vision, mission, leadership by founder Akash Patil, and direct contact channels.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* 1. COMPANY OVERVIEW */}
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
              AKIELANCE is an independent technology company and product lab founded on a clear
              conviction: meaningful software comes from combining engineering rigor with thoughtful
              design.
            </p>
          </div>
        </div>
      </section>

      {/* 2. VISION & MISSION */}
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

      {/* 3. ETYMOLOGY & IDENTITY */}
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
                    company in personal accountability and hands-on engineering.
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

      {/* 4. LEADERSHIP & TECHNICAL CAPABILITIES */}
      <section id="leadership" className="scroll-mt-20 bg-alabaster text-ink-dark border-b border-black/10">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8 space-y-16">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8 space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-slate">
                  Leadership & Engineering
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-ink-dark sm:text-4xl">
                  {siteConfig.founder.name} — {siteConfig.founder.role}
                </h2>
                <p className="max-w-2xl text-base leading-relaxed text-ink-slate sm:text-lg">
                  AKIELANCE is currently a founder-led emerging company operated directly by{" "}
                  {siteConfig.founder.name}. Rather than manufacturing artificial scale, every
                  system, prototype, and engineering note is built hands-on—laying the foundation
                  for a durable global technology company.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <a
                  href={siteConfig.links.resumePath}
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-ink-dark px-6 py-3 text-sm font-medium text-alabaster transition-colors hover:bg-sky-accent hover:text-obsidian"
                >
                  <Download className="h-4 w-4" />
                  Company Profile / Resume (PDF)
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-black/15 px-4 py-2.5 text-xs font-medium text-ink-dark transition-colors hover:border-black/40"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-black/15 px-4 py-2.5 text-xs font-medium text-ink-dark transition-colors hover:border-black/40"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {siteConfig.founder.skills.map((group) => (
                <div
                  key={group.domain}
                  className="border border-black/10 bg-white/75 p-7 space-y-4"
                >
                  <h3 className="font-display text-lg font-semibold text-ink-dark">
                    {group.domain}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-black/10 bg-stone px-3 py-1 font-mono text-xs text-ink-dark"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <div className="space-y-6 border-t border-black/10 pt-12">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="space-y-1">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-slate">
                    Active Research & Engineering Focus
                  </p>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-ink-dark">
                    Where We Are Investing Effort
                  </h3>
                </div>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 text-sm font-medium text-ink-dark underline decoration-black/25 underline-offset-4 hover:decoration-ink-dark"
                >
                  Explore Projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {siteConfig.founder.learningFocus.map((item) => (
                  <div
                    key={item.topic}
                    className="border border-black/10 bg-white/75 p-7 space-y-2.5"
                  >
                    <h4 className="font-display text-base font-semibold text-ink-dark">
                      {item.topic}
                    </h4>
                    <p className="text-sm leading-relaxed text-ink-slate">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. CONTACT & DIRECT CHANNELS */}
      <section id="contact" className="scroll-mt-20 bg-obsidian text-ink-light">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
          <Reveal>
            <div className="mb-14 max-w-2xl space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-accent">
                Contact AKIELANCE
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
                Start a Conversation
              </h2>
              <p className="text-base leading-relaxed text-ink-silver">
                Reach out for product inquiries, engineering collaborations, or strategic
                opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-4">
                <a
                  href={`mailto:${siteConfig.links.email}`}
                  className="flex items-center justify-between border border-white/10 bg-midnight p-5 transition-colors hover:border-sky-accent/50"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-sky-accent" />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-ink-silver">
                        Email
                      </p>
                      <p className="text-sm font-medium text-ink-light">
                        {siteConfig.links.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-silver" />
                </a>

                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-white/10 bg-midnight p-5 transition-colors hover:border-sky-accent/50"
                >
                  <div className="flex items-center gap-3">
                    <GitHubIcon className="h-4 w-4 text-sky-accent" />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-ink-silver">
                        GitHub
                      </p>
                      <p className="text-sm font-medium text-ink-light">AkashAP147</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-silver" />
                </a>

                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-white/10 bg-midnight p-5 transition-colors hover:border-sky-accent/50"
                >
                  <div className="flex items-center gap-3">
                    <LinkedInIcon className="h-4 w-4 text-sky-accent" />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-ink-silver">
                        LinkedIn
                      </p>
                      <p className="text-sm font-medium text-ink-light">Akash Patil</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-silver" />
                </a>
              </div>

              <div className="lg:col-span-7">
                <div className="border border-white/10 bg-midnight p-8 sm:p-10">
                  <ContactFormClient />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
