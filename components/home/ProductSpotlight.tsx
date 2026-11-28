import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import type { AiProduct } from "@/lib/site";
import { cn } from "@/lib/utils";

type ProductSpotlightProps = {
  product: AiProduct;
  /** Decorative product mock shown beside the copy. */
  preview: ReactNode;
  /** Puts the mock on the left on large screens. */
  flip?: boolean;
};

/** Home teaser for one AI product: copy, two capability cards, mock, case-study link. */
export function ProductSpotlight({
  product,
  preview,
  flip = false,
}: ProductSpotlightProps) {
  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-2xl border border-accent-200/70 from-accent-50 via-white to-white p-6 sm:p-10 dark:border-accent-900/50 dark:from-accent-950/40 dark:via-zinc-950 dark:to-zinc-950",
        flip ? "bg-gradient-to-bl" : "bg-gradient-to-br",
      )}
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className={cn("space-y-6", flip && "lg:order-2")}>
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-700 dark:text-accent-400">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            AI product · {product.period}
          </p>
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {product.name}
              </h3>
              {product.status ? (
                <Badge className="border-accent-200 bg-accent-50 text-accent-800 dark:border-accent-900 dark:bg-accent-950/50 dark:text-accent-300">
                  {product.status}
                </Badge>
              ) : null}
            </div>
            <p className="text-lg font-medium text-zinc-700 dark:text-zinc-300">
              {product.tagline}
            </p>
          </div>
          <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">
            {product.description}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {product.pillars.map((pillar) => (
              <div
                key={pillar.name}
                className="rounded-xl border border-accent-200/70 bg-white/70 p-4 dark:border-accent-900/50 dark:bg-zinc-950/40"
              >
                <h4 className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                  {pillar.name}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {pillar.summary}
                </p>
              </div>
            ))}
          </div>
          <Link
            href={`/projects/${product.slug}`}
            className={cn(buttonVariants(), "gap-2")}
          >
            Read the case study
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        {preview}
      </div>
    </article>
  );
}
