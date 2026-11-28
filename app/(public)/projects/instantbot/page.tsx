import type { Metadata } from "next";
import {
  CaseStudy,
  caseStudyMetadata,
  type WalkthroughStep,
} from "@/components/CaseStudy";
import { InstantBotPreview } from "@/components/home/InstantBotPreview";
import { getAiProduct } from "@/lib/site";

const product = getAiProduct("instantbot");

const walkthrough: WalkthroughStep[] = [
  {
    src: "/instantbot/01-documents.png",
    width: 1060,
    height: 1009,
    title: "Add knowledge",
    body: "Upload PDFs per tenant. Each document is parsed, chunked, and embedded, with processing status updating live.",
  },
  {
    src: "/instantbot/02-knowledge-assistant.png",
    width: 1426,
    height: 1009,
    title: "Answers grounded in the documents",
    body: "A policy question gets a structured, grounded answer with follow-ups. An off-topic question is refused and routed to a human instead of being improvised.",
  },
  {
    src: "/instantbot/04-performance.png",
    width: 1825,
    height: 1009,
    title: "Performance and documentation gaps",
    body: "Answer rate, helpful-response feedback, volume over time, and the questions the knowledge base could not answer, so the owner knows what to document next.",
  },
  {
    src: "/instantbot/05-website-widget.png",
    width: 1248,
    height: 1009,
    title: "Embeddable website chatbot",
    body: "A copy-paste snippet adds the assistant to any site. Test and live keys are scoped to allowed domains and can be rotated or disabled.",
  },
  {
    src: "/instantbot/06-whatsapp.png",
    width: 780,
    height: 1009,
    title: "WhatsApp Business channel",
    body: "Connect a WhatsApp number through the Meta API, choose open or invite-only access, and set per-person and per-day message limits.",
  },
];

export const metadata: Metadata = caseStudyMetadata(product);

export default function InstantBotCaseStudyPage() {
  return (
    <CaseStudy
      product={product}
      preview={<InstantBotPreview />}
      walkthrough={walkthrough}
      walkthroughNote="Screenshots from the internal validation build. Tenant names, keys, and personal details are blurred."
    />
  );
}
