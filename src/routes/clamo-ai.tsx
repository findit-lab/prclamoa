import { createFileRoute } from "@tanstack/react-router";
import { ClamoAiPage } from "@/components/ClamoAiPage";
import { breadcrumbSchema, faqJsonLdScripts, serviceSchema } from "@/lib/schema";
import { CLAMO_AI_TITLE, CLAMO_AI_DESCRIPTION, clamoAiFaqs } from "@/data/clamo-ai";

const PAGE_URL = "https://clamoa.com/clamo-ai";
const TITLE = CLAMO_AI_TITLE;
const DESCRIPTION = CLAMO_AI_DESCRIPTION;

export const Route = createFileRoute("/clamo-ai")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
    scripts: [
      ...faqJsonLdScripts(clamoAiFaqs),
      {
        type: "application/ld+json",
        children: JSON.stringify(
          serviceSchema({
            serviceType: "Fashion Marketing AI Transformation Consulting",
            name: "CLAMO.AI",
            description: DESCRIPTION,
            url: PAGE_URL,
          }),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "CLAMOA", url: "https://clamoa.com/" },
            { name: "CLAMO.AI", url: PAGE_URL },
          ]),
        ),
      },
    ],
  }),
  component: ClamoAiPage,
});
