import type { Metadata } from "next";
import { Mail, ArrowUpRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand/SocialIcons";
import { siteConfig } from "@/config/site";
import { ContactFormClient } from "@/components/contact/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with AKIELANCE and founder Akash Patil for engineering collaborations, product inquiries, and opportunities.",
};

export default function ContactPage() {
  return (
    <div className="bg-obsidian min-h-screen">
      <section className="bg-horizon-grid border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
          <div className="max-w-2xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-accent">
              Contact
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-ink-light sm:text-5xl">
              Start a Conversation
            </h1>
            <p className="text-lg leading-relaxed text-ink-silver">
              Whether you want to discuss software architecture, AI experiments, or potential
              collaborations, reach out directly below.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-ink-light">
                Direct Channels
              </h2>
              <p className="text-sm leading-relaxed text-ink-silver">
                Operated directly by {siteConfig.founder.name}, {siteConfig.founder.role}.
              </p>
            </div>

            <div className="space-y-4 border-t border-white/10 pt-6">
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
                    <p className="text-sm font-medium text-ink-light">View Repositories</p>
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
                    <p className="text-sm font-medium text-ink-light">Connect with Akash Patil</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-ink-silver" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-white/10 bg-midnight p-8 sm:p-10">
              <ContactFormClient />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
