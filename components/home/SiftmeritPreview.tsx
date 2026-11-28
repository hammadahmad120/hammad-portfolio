import Image from "next/image";
import { ListChecks, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

const pipeline = ["Criteria", "Source", "Assess", "Verify", "Score", "Rank"];

/**
 * Siftmerit product shot: a real screenshot of the ranked shortlist in the same
 * framed card as `InstantBotPreview`, with one proof line pulled out underneath.
 */
export function SiftmeritPreview() {
  return (
    <div className="relative">
      <div
        className="absolute -inset-4 -z-10 rounded-3xl bg-accent-400/20 blur-2xl dark:bg-accent-500/10"
        aria-hidden="true"
      />
      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex items-center gap-2 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-accent-700 text-white dark:bg-accent-500 dark:text-zinc-950">
            <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold">Siftmerit</span>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Evidence-backed
          </span>
        </div>

        <Image
          src="/siftmerit/shortlist.webp"
          alt="Siftmerit shortlist for an AI Engineer role: 48 CVs read, 11 qualified, with the top candidate's verdicts shown beside quotes from the CV"
          width={1400}
          height={816}
          sizes="(max-width: 1024px) 100vw, 600px"
          className="h-auto w-full dark:brightness-90"
        />

        <div className="flex items-start gap-2.5 border-t border-zinc-200 px-4 py-3 dark:border-zinc-800">
          <Quote
            className="mt-0.5 h-4 w-4 shrink-0 text-accent-600 dark:text-accent-400"
            aria-hidden="true"
          />
          <div className="space-y-1.5 text-xs">
            <p className="italic leading-relaxed text-zinc-700 dark:text-zinc-300">
              Built internal web apps and dashboards in TypeScript and Python
              (FastAPI) for the delivery teams.
            </p>
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-zinc-500 dark:text-zinc-400">
              Strong proficiency in Python
              <span className="rounded-md border border-accent-200 bg-accent-50 px-1.5 py-0.5 font-medium text-accent-800 dark:border-accent-900 dark:bg-accent-950/50 dark:text-accent-300">
                Met, quoted from the CV
              </span>
            </p>
          </div>
        </div>

        <div className="border-t border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900/50">
          <ol
            className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400"
            aria-label="Pipeline"
          >
            {pipeline.map((step, index) => (
              <li key={step} className="flex items-center gap-2">
                <span
                  className={cn(
                    step === "Verify" &&
                      "font-semibold text-accent-700 dark:text-accent-400",
                  )}
                >
                  {step}
                </span>
                {index < pipeline.length - 1 ? (
                  <span aria-hidden="true">→</span>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
