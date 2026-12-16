import { Link } from "@tanstack/react-router";
import clamoAiLogo from "@/assets/clamo-ai-logo-transparent.png.asset.json";
import { clamoAiFaqs } from "@/data/clamo-ai";

const challenges = [
  {
    code: "BOTTLENECK_01",
    title: "반복되는 제작 공정",
    description: "캠페인마다 반복되는 소재 기획과 제작 과정을 점검하고, AI가 지원할 수 있는 작업을 구분합니다.",
  },
  {
    code: "BOTTLENECK_02",
    title: "분산된 채널 운영",
    description: "채널별로 흩어진 콘텐츠와 운영 기준을 연결해 일관된 브랜드 경험을 설계합니다.",
  },
  {
    code: "BOTTLENECK_03",
    title: "데이터와 실행의 단절",
    description: "분석에서 끝나지 않도록 트렌드와 고객 반응을 실제 마케팅 실행으로 연결합니다.",
  },
];

const solutions = [
  {
    number: "01",
    code: "GENERATIVE STUDIO",
    icon: "deployed_code",
    title: "AI Creative &\nVirtual Lookbook",
    description: "패션 브랜드의 무드와 제품 특성을 반영한 AI 룩북·비주얼 제작 방향과 가상 룩북 워크플로우를 설계합니다.",
    tags: ["ART DIRECTION", "VIRTUAL VISUAL", "LOCALIZATION"],
  },
  {
    number: "02",
    code: "SIGNAL INTELLIGENCE",
    icon: "monitoring",
    title: "Fashion Trend &\nMarket Intelligence",
    description: "패션 트렌드와 시장·채널의 변화를 관찰할 데이터 기준을 정리하고, 브랜드 기획과 AI 마케팅 판단에 활용할 분석 체계를 만듭니다.",
    tags: ["TREND SIGNAL", "MARKET DATA", "INSIGHT"],
  },
  {
    number: "03",
    code: "CONTENT PIPELINE",
    icon: "account_tree",
    title: "Omnichannel Content\nAutomation",
    description: "패션 이커머스 상세페이지 콘텐츠, 캠페인 소재, 다국어 운영이 이어지도록 AI 콘텐츠 운영 자동화를 위한 제작·검수 과정을 연결합니다.",
    tags: ["WORKFLOW", "MULTI-CHANNEL", "LOCALIZATION"],
  },
  {
    number: "04",
    code: "ORGANIZATION ENABLEMENT",
    icon: "model_training",
    title: "Enterprise AX\nEnablement",
    description: "패션 브랜드의 AI 도입을 위해 업무 환경에 맞는 도구와 운영 원칙을 정리하고, 마케팅 팀이 직접 활용할 수 있도록 지원합니다.",
    tags: ["AI TOOLKIT", "GUIDELINE", "TRAINING"],
  },
];

const process = [
  { step: "01", title: "DISCOVERY", subtitle: "현황 진단", description: "브랜드의 목표와 현재 업무 흐름을 파악하고 우선순위를 정합니다." },
  { step: "02", title: "PILOT", subtitle: "파일럿 설계", description: "작은 실행 단위로 적용 방식을 검증하고 개선점을 확인합니다." },
  { step: "03", title: "INTEGRATION", subtitle: "운영 연결", description: "검증된 방식을 실제 콘텐츠와 마케팅 운영 과정에 연결합니다." },
  { step: "04", title: "SUPPORT", subtitle: "지속 개선", description: "운영 기준과 팀의 활용 방식을 점검하며 다음 개선 과제를 찾습니다." },
];

export function ClamoAiPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-deep-ink text-surface">
      <header className="sticky top-0 z-50 border-b border-tech-line bg-deep-ink/95 backdrop-blur-md">
        <div className="flex h-[66px] items-center justify-between px-5 md:h-[82px] md:px-16">
          <Link to="/" className="flex items-center" aria-label="CLAMOA 홈으로 이동">
            <img
              src={clamoAiLogo.url}
              alt="CLAMO.AI 로고"
              width={1206}
              height={174}
              className="h-6 w-auto object-contain md:h-8"
            />
          </Link>
          <div className="flex items-center gap-5 md:gap-8">
            <a href="#solutions" className="hidden text-label-caps text-tech-muted hover:text-neon-signal md:block">
              SOLUTIONS
            </a>
            <a href="#process" className="hidden text-label-caps text-tech-muted hover:text-neon-signal md:block">
              PROCESS
            </a>
            <Link
              to="/contact"
              className="border border-neon-signal px-4 py-2 text-label-caps text-neon-signal transition-colors hover:bg-neon-signal hover:text-deep-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-signal"
            >
              START A PROJECT
            </Link>
          </div>
        </div>
      </header>

      <section className="tech-grid relative border-b border-tech-line px-5 py-16 md:px-16 md:py-24">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 animate-system-scan" aria-hidden="true">
          <div className="system-scan-laser absolute inset-x-0 bottom-0 h-24" />
        </div>
        <div className="relative mx-auto max-w-[1600px]">
          <div className="mb-10 flex items-center justify-between border-b border-tech-line pb-4 text-label-caps text-tech-muted md:mb-14">
            <span>[ CLAMOA / AI TRANSFORMATION UNIT ]</span>
            <span className="hidden items-center gap-2 md:flex">
              <span className="h-1.5 w-1.5 bg-neon-signal" /> SYSTEM ONLINE
            </span>
          </div>

          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-8">
              <p className="mb-5 text-label-caps text-neon-signal">FASHION MARKETING, POWERED BY AI</p>
              <h1 className="font-display text-[clamp(64px,15vw,220px)] leading-[0.78] tracking-[-0.065em]">
                CLAMO<span className="text-neon-signal">.</span>AI
              </h1>
              <h2 className="mt-10 max-w-4xl font-display text-[clamp(32px,5vw,76px)] leading-[0.92] tracking-[-0.045em] md:mt-14">
                REENGINEER<br />THE WAY FASHION<br /><span className="text-tech-muted">MARKETING WORKS.</span>
              </h2>
              <p className="mt-8 max-w-2xl text-body-lg text-tech-muted break-keep md:mt-10">
                CLAMO.AI는 패션 AI 마케팅과 브랜드의 AI 도입을 위한 AX 컨설팅 서비스입니다. AI 룩북·비주얼 제작, 패션 트렌드 분석, 콘텐츠 운영 자동화를 연결하며, 브랜드의 일하는 방식을 이해하고 실제 실행에 맞는 시스템을 설계합니다.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-between gap-8 bg-neon-signal px-6 py-4 text-label-caps text-deep-ink transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-signal"
                >
                  AX 상담 문의 <span className="material-symbols-outlined text-[18px]">north_east</span>
                </Link>
                <a
                  href="#solutions"
                  className="inline-flex items-center justify-between gap-8 border border-tech-line px-6 py-4 text-label-caps transition-colors hover:border-neon-signal hover:text-neon-signal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-signal"
                >
                  솔루션 보기 <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
                </a>
              </div>
            </div>

            <aside className="col-span-12 mt-12 self-end border border-tech-line bg-tech-panel p-5 md:p-6 lg:col-span-4 lg:mt-0">
              <div className="flex items-center justify-between border-b border-tech-line pb-4 text-label-caps">
                <span className="text-tech-muted">CAPABILITY MATRIX</span>
                <span className="text-neon-signal">V.01</span>
              </div>
              {["CREATIVE GENERATION", "MARKET INTELLIGENCE", "WORKFLOW AUTOMATION", "TEAM ENABLEMENT"].map((item, index) => (
                <div key={item} className="grid grid-cols-[28px_1fr_auto] items-center gap-3 border-b border-tech-line py-5 text-label-caps last:border-b-0">
                  <span className="text-tech-muted">0{index + 1}</span>
                  <span>{item}</span>
                  <span className="h-2 w-2 bg-neon-signal" aria-label="제공 영역" />
                </div>
              ))}
              <div className="mt-5 flex justify-between text-[10px] tracking-[0.15em] text-tech-muted">
                <span>CLAMOA.AX.SYSTEM</span><span>SEOUL / KR</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-16 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid grid-cols-12 gap-6 border-t border-tech-line pt-6">
            <div className="col-span-12 md:col-span-4">
              <span className="text-label-caps text-neon-signal">01 / THE BOTTLENECK</span>
            </div>
            <div className="col-span-12 md:col-span-8">
              <h2 className="max-w-5xl font-display text-[clamp(38px,5.8vw,88px)] leading-[0.94] tracking-[-0.04em]">
                FAST-MOVING FASHION.<br /><span className="text-tech-muted">FRICTION-FREE SYSTEM.</span>
              </h2>
              <p className="mt-6 max-w-xl text-body-lg text-tech-muted break-keep">빠르게 변하는 패션 시장에서 브랜드가 더 중요한 일에 집중하도록, 반복과 단절이 생기는 지점부터 다시 설계합니다.</p>
            </div>
          </div>
          <div className="mt-14 grid border-l border-t border-tech-line md:grid-cols-3">
            {challenges.map((item) => (
              <article key={item.code} className="group border-b border-r border-tech-line p-7 transition-colors hover:bg-tech-panel md:p-9">
                <div className="mb-16 flex items-center justify-between text-label-caps text-tech-muted md:mb-24">
                  <span>{item.code}</span><span className="h-px w-10 bg-tech-line transition-colors group-hover:bg-neon-signal" />
                </div>
                <h3 className="mb-4 font-display text-3xl tracking-[-0.035em] break-keep">{item.title}</h3>
                <p className="text-body-md text-tech-muted break-keep">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="solutions" className="scroll-mt-24 border-y border-tech-line bg-tech-panel px-5 py-20 md:px-16 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col justify-between gap-6 border-t border-tech-line pt-6 md:flex-row md:items-end">
            <div>
              <span className="text-label-caps text-neon-signal">02 / AX SOLUTIONS</span>
              <h2 className="mt-6 font-display text-[clamp(48px,7vw,108px)] leading-[0.85] tracking-[-0.05em]">FOUR SYSTEMS.<br />ONE WORKFLOW.</h2>
            </div>
            <p className="max-w-sm text-body-md text-tech-muted break-keep">개별 도구 도입에 그치지 않고 브랜드의 기획, 제작, 분석, 운영이 하나의 흐름으로 이어지도록 구성합니다.</p>
          </div>

          <div className="mt-14 grid border-l border-t border-tech-line lg:grid-cols-2">
            {solutions.map((solution) => (
              <article key={solution.number} className="group relative overflow-hidden border-b border-r border-tech-line bg-deep-ink p-7 md:p-10">
                <div className="absolute right-0 top-0 h-20 w-20 border-b border-l border-tech-line opacity-60 transition-colors group-hover:border-neon-signal" />
                <div className="flex items-start justify-between">
                  <span className="font-display text-5xl text-tech-muted transition-colors group-hover:text-neon-signal">{solution.number}</span>
                  <span className="material-symbols-outlined mr-3 mt-3 text-[32px] text-neon-signal">{solution.icon}</span>
                </div>
                <p className="mt-12 text-label-caps text-tech-muted">{solution.code}</p>
                <h3 className="mt-4 whitespace-pre-line font-display text-[clamp(30px,3.2vw,48px)] leading-[0.98] tracking-[-0.04em]">{solution.title}</h3>
                <p className="mt-6 max-w-lg text-body-md text-tech-muted break-keep">{solution.description}</p>
                <div className="mt-10 flex flex-wrap gap-2">
                  {solution.tags.map((tag) => <span key={tag} className="border border-tech-line px-3 py-2 text-[10px] tracking-[0.12em] text-tech-muted">{tag}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-24 px-5 py-20 md:px-16 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <div className="border-t border-tech-line pt-6">
            <span className="text-label-caps text-neon-signal">03 / AX DEPLOYMENT</span>
            <h2 className="mt-6 font-display text-[clamp(48px,7vw,108px)] leading-[0.88] tracking-[-0.05em]">FROM AUDIT<br /><span className="text-tech-muted">TO ADOPTION.</span></h2>
          </div>
          <ol className="mt-16 grid gap-px border border-tech-line bg-tech-line md:grid-cols-2 lg:grid-cols-4">
            {process.map((phase) => (
              <li key={phase.step} className="relative bg-deep-ink p-7 md:p-8">
                <div className="mb-14 flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center border border-neon-signal text-label-caps text-neon-signal">{phase.step}</span>
                  <span className="h-px flex-1 bg-tech-line" />
                </div>
                <p className="text-label-caps text-tech-muted">{phase.subtitle}</p>
                <h3 className="mt-3 font-display text-3xl tracking-[-0.03em]">{phase.title}</h3>
                <p className="mt-5 text-body-md text-tech-muted break-keep">{phase.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 px-5 pb-20 md:px-16 md:pb-32" aria-labelledby="ax-faq-heading">
        <div className="mx-auto max-w-[1600px]">
          <div className="border-t border-tech-line pt-6">
            <span className="text-label-caps text-neon-signal">04 / AX QUESTIONS</span>
            <h2 id="ax-faq-heading" className="mt-6 font-display text-[clamp(38px,5.8vw,88px)] leading-[0.94] tracking-[-0.04em] break-keep">패션 AI 마케팅·AX 컨설팅 FAQ</h2>
          </div>
          <div className="mt-12 border-t border-tech-line">
            {clamoAiFaqs.map(({ q, a }) => (
              <details key={q} className="group border-b border-tech-line">
                <summary className="cursor-pointer py-6 pr-4 text-body-lg break-keep transition-colors hover:text-neon-signal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-signal">{q}</summary>
                <p className="max-w-4xl pb-7 text-body-md text-tech-muted break-keep">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 md:px-16 md:pb-32">
        <div className="tech-grid relative mx-auto max-w-[1600px] overflow-hidden border border-neon-signal bg-tech-panel px-6 py-12 shadow-neon-system md:px-12 md:py-16">
          <div className="relative grid grid-cols-12 items-end gap-8">
            <div className="col-span-12 lg:col-span-8">
              <span className="text-label-caps text-neon-signal">READY FOR TRANSFORMATION?</span>
              <h2 className="mt-6 font-display text-[clamp(44px,7vw,104px)] leading-[0.88] tracking-[-0.05em]">BUILD YOUR<br />FASHION AX SYSTEM.</h2>
              <p className="mt-6 max-w-xl text-body-md text-tech-muted break-keep">브랜드의 현재 과제와 도입을 고려하는 영역을 남겨주시면 CLAMO.AI 상담 방향을 함께 정리합니다.</p>
            </div>
            <div className="col-span-12 lg:col-span-4">
              <Link to="/contact" className="flex items-center justify-between gap-6 bg-neon-signal px-6 py-5 text-label-caps text-deep-ink transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-signal">
                START AX CONSULTING <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
              <a href="mailto:dannjo@clamoa.com" className="mt-4 block text-right text-label-caps text-tech-muted hover:text-neon-signal">DANNJO@CLAMOA.COM</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-tech-line px-5 py-8 md:px-16">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-4 text-label-caps text-tech-muted sm:flex-row sm:items-center sm:justify-between">
          <span className="text-surface">CLAMO.AI <span className="text-tech-muted">/ BY CLAMOA</span></span>
          <span>FASHION MARKETING AX CONSULTING</span>
          <Link to="/" className="hover:text-neon-signal">BACK TO CLAMOA ↗</Link>
        </div>
      </footer>
    </main>
  );
}
