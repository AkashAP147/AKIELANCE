import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AkielanceSymbol } from "@/components/brand/AkielanceMark";

export default function NotFound() {
  return (
    <section className="bg-obsidian bg-horizon-grid flex min-h-[70vh] items-center justify-center px-6 py-24">
      <div className="max-w-lg text-center space-y-6">
        <div className="flex justify-center text-ink-light">
          <AkielanceSymbol size={40} />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-accent">
          Error 404 // Beyond Mapped Space
        </p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink-light sm:text-5xl">
          Page not found.
        </h1>
        <p className="text-base leading-relaxed text-ink-silver">
          The route you requested does not exist or has been moved. Return to the main horizon
          to continue exploring AKIELANCE.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-ink-light px-6 py-3 text-sm font-medium text-obsidian transition-colors hover:bg-sky-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
