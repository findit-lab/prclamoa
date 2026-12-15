import { createFileRoute } from "@tanstack/react-router";
import { ClamoAiPage } from "@/components/ClamoAiPage";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

const PAGE_URL = "https://clamoa.com/clamo-ai";
const TITLE = "CLAMO.AI — 패션 마케팅 AX 컨설팅";
const DESCRIPTION =
  "CLAMO.AI는 패션 브랜드의 크리에이티브, 트렌드 분석, 콘텐츠 운영을 AI 중심으로 전환하는 패션 마케팅 전문 AX 컨설팅 서비스입니다.";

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
