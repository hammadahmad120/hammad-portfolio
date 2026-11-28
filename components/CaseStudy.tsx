import type { ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  Database,
  Layers,
  Lock,
  type LucideIcon,
  MessageSquare,
  ShieldCheck,
  Users,
  Workflow,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import type { AiProduct, CaseStudyIcon } from "@/lib/site";
import { cn } from "@/lib/utils";

const icons: Record<CaseStudyIcon, LucideIcon> = {
  database: Database,
  shield: ShieldCheck,
  message: MessageSquare,
  chart: Activity,
  agent: Bot,
  gateway: Workflow,
  tenancy: Users,
  queue: Layers,
};

export type WalkthroughStep = {
  src: string;
  width: number;
  height: number;
  title: string;
  body: string;
  /** Caps the image width, for small captures that would be upscaled. */
  narrow?: boolean;
};

type CaseStudyProps = {
  product: AiProduct;
  /** Decorative product mock shown in the header. */
  preview: ReactNode;
  /** Screenshot walkthrough, for products that have a build to show. */
  walkthrough?: readonly WalkthroughStep[];
  /** One line under the walkthrough heading: which build, and what is hidden. */
  walkthroughNote?: string;
};

export function caseStudyMetadata(product: AiProduct): Metadata {
  return {
    title: `${product.name} — case study`,
    description: product.description,
    openGraph: {
      type: "article",
      title: `${product.name} — ${product.tagline}`,
      description: product.description,
      images: ["/opengraph-image"],
    },
  };
}

const numberBadge =
  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-700 font-display text-sm font-semibold text-white dark:bg-accent-500 dark:text-zinc-950";

/** Case study page body shared by every product in `site.aiProducts`. */
export function CaseStudy({
  product,
  preview,
  walkthrough,
  walkthroughNote,
}: CaseStudyProps) {
  const { caseStudy } = product;
  const flowStart = walkthrough?.length ?? 0;

  return (
    <article className="space-y-16">
      <Link
        href="/projects"
        className="inline-flex items-center text-sm text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
      >
        <ArrowLeft className="mr-1.5 h-4 w-4" aria-hidden="true" />
        All projects
      </Link>

      <header className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-700 dark:text-accent-400">
            Case study
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {product.name}
          </h1>
          <p className="text-xl font-medium text-zinc-700 dark:text-zinc-300">
            {product.tagline}
          </p>
          <dl className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400">Role</dt>
              <dd className="font-medium">{product.role}</dd>
            </div>
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400">Period</dt>
              <dd className="font-medium">{product.period}</dd>
            </div>
            {product.facts.map((fact) => (
              <div key={fact.label} className={cn(fact.wide && "col-span-2")}>
                <dt className="text-zinc-500 dark:text-zinc-400">{fact.label}</dt>
                <dd className="font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        {preview}
      </header>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold tracking-tight">Overview</h2>
        <p className="max-w-3xl leading-relaxed text-zinc-600 dark:text-zinc-400">
          {product.description}
        </p>
        <blockquote className="max-w-3xl border-l-4 border-accent-400 pl-4 italic text-zinc-700 dark:border-accent-600 dark:text-zinc-300">
          {caseStudy.problem}
        </blockquote>
        {caseStudy.origin ? (
          <p className="max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {caseStudy.origin}
          </p>
        ) : null}
      </section>

      <section className="space-y-6">
        <h2 className="font-display text-2xl font-bold tracking-tight">
          Core capabilities
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {product.pillars.map((pillar) => (
            <div
              key={pillar.name}
              className="rounded-xl border border-accent-200/70 bg-accent-50/40 p-5 dark:border-accent-900/50 dark:bg-accent-950/20"
            >
              <h3 className="font-display text-base font-semibold">{pillar.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {pillar.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {walkthrough ? (
        <section className="space-y-8">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-bold tracking-tight">
              Product walkthrough
            </h2>
            {walkthroughNote ? (
              <p className="max-w-3xl text-sm text-zinc-600 dark:text-zinc-400">
                {walkthroughNote}
              </p>
            ) : null}
          </div>
          <ol className="space-y-10">
            {walkthrough.map((step, index) => (
              <li key={step.src} className="space-y-4">
                <div className="flex gap-4">
                  <span className={numberBadge}>{index + 1}</span>
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-semibold">{step.title}</h3>
                    <p className="max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {step.body}
                    </p>
                  </div>
                </div>
                <div
                  className={cn(
                    "overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 shadow-sm dark:border-zinc-800 dark:bg-zinc-900",
                    step.narrow && "max-w-3xl",
                  )}
                >
                  <Image
                    src={step.src}
                    alt={`${product.name} screenshot: ${step.title}`}
                    width={step.width}
                    height={step.height}
                    sizes="(max-width: 1024px) 100vw, 1024px"
                    className="h-auto w-full"
                  />
                </div>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {caseStudy.flow ? (
        <section className="space-y-8">
          <h2 className="font-display text-2xl font-bold tracking-tight">
            {caseStudy.flow.title}
          </h2>
          <ol
            start={flowStart + 1}
            className="grid gap-x-10 gap-y-8 md:grid-cols-2"
          >
            {caseStudy.flow.steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className={numberBadge}>{flowStart + index + 1}</span>
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-semibold">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <section className="space-y-6">
        <h2 className="font-display text-2xl font-bold tracking-tight">
          {caseStudy.sectionsTitle}
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {caseStudy.sections.map((section) => {
            const Icon = icons[section.icon];
            return (
              <div
                key={section.title}
                className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/40"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-50 text-accent-700 dark:bg-accent-950/50 dark:text-accent-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-base font-semibold">
                    {section.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {section.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-bold tracking-tight">
            {product.outcomesTitle}
          </h2>
          <ul className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300">
            {product.outcomes.map((outcome) => (
              <li key={outcome} className="flex gap-3">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-600 dark:text-accent-400"
                  aria-hidden="true"
                />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-bold tracking-tight">Stack</h2>
          <div className="flex flex-wrap gap-2">
            {product.tech.map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 sm:flex sm:items-center sm:justify-between sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/40">
        <div className="flex items-start gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-zinc-700 ring-1 ring-zinc-200 dark:bg-zinc-950 dark:text-zinc-300 dark:ring-zinc-800">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h2 className="font-display text-xl font-semibold">
              {caseStudy.access.title}
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {caseStudy.access.body}
            </p>
          </div>
        </div>
        <Link
          href="/contact"
          className={cn(buttonVariants(), "mt-5 shrink-0 gap-2 sm:ml-6 sm:mt-0")}
        >
          {caseStudy.access.label}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
    </article>
  );
}
