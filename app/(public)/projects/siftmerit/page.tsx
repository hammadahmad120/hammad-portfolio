import type { Metadata } from "next";
import {
  CaseStudy,
  caseStudyMetadata,
  type WalkthroughStep,
} from "@/components/CaseStudy";
import { SiftmeritPreview } from "@/components/home/SiftmeritPreview";
import { getAiProduct } from "@/lib/site";

const product = getAiProduct("siftmerit");

const walkthrough: WalkthroughStep[] = [
  {
    src: "/siftmerit/01-new-job.webp",
    width: 900,
    height: 880,
    narrow: true,
    title: "Start with the job description",
    body: "Open a role with its title, the job description, the subject words applicants use, and a posting date. It is saved as a draft: no mail is searched and no CV is read until the recruiter says so.",
  },
  {
    src: "/siftmerit/02-requirements.webp",
    width: 1168,
    height: 962,
    title: "From job description to hiring criteria",
    body: "Siftmerit drafts a structured set of hiring criteria, each classified as must-have, preferred, or nice-to-have. The recruiter fine-tunes it on a visual three-column board and signs it off before a single CV is read, so the AI always works to a human-approved brief. Reprioritise a criterion later and the whole shortlist re-ranks instantly, with no additional AI spend.",
  },
  {
    src: "/siftmerit/03-applications.webp",
    width: 2000,
    height: 1528,
    title: "Sourcing straight from the inbox",
    body: "Siftmerit connects to the company's Gmail through a secure, read-only MCP server and finds the applications on its own. Deterministic filters group them by subject line, so real applications are included and invoices and newsletters are excluded in a click, at zero AI cost.",
  },
  {
    src: "/siftmerit/04-cv-reading.webp",
    width: 2000,
    height: 1380,
    title: "Every CV assessed, on your terms",
    body: "CVs are read in batches of 50 and nothing more is read until the recruiter clicks, which keeps AI spend under control. Each CV gets a single structured LLM assessment against every criterion. Cover letters, certificates, duplicates, and unreadable files are set aside and reported, never silently lost.",
  },
  {
    src: "/siftmerit/05-candidates.webp",
    width: 2000,
    height: 2711,
    title: "Rankings that explain themselves",
    body: "Qualified candidates are ranked best first, and every verdict sits beside the exact line of the CV that earned it, with an automated check that shuts out hallucinated evidence. A deterministic scoring engine, not the model, produces the ranking, so the same input always gives the same shortlist. Strong candidates who miss a single must-have are surfaced separately and can be added back in a click.",
  },
];

export const metadata: Metadata = caseStudyMetadata(product);

export default function SiftmeritCaseStudyPage() {
  return (
    <CaseStudy
      product={product}
      preview={<SiftmeritPreview />}
      walkthrough={walkthrough}
      walkthroughNote="Screenshots from the development build, running on sample data. The account header is cropped out."
    />
  );
}
