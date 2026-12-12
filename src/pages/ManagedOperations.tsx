import {
  CalendarClock,
  ClipboardCheck,
  FileText,
  LayoutDashboard,
  MessagesSquare,
  ShieldCheck,
  ShoppingCart,
  Tags,
  Target,
  TrendingUp,
  Undo2,
  UserCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Seo } from "@/lib/Seo";
import { orgRef, site } from "@/data/site";
import { PageHero } from "@/components/sections/PageHero";
import { FaqSection } from "@/components/sections/FaqSection";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { NeuronField } from "@/components/brand/NeuronField";
import logoMark from "@/assets/logo/qamira-mark-128.png";
import {
  MANAGED_OPERATIONS_PATH,
  managedOperationsSeo,
  moData,
  moExperience,
  moFaq,
  moFinalCta,
  moHero,
  moHowWeRunIt,
  moPainPoints,
  moTrial,
  moWhoFor,
  moWork,
  type MoIconKey,
  type MoItem,
} from "@/data/content/managedOperations";

// Line icons only: no people, and nothing that suggests phone support.
const icons: Record<MoIconKey, LucideIcon> = {
  orders: ShoppingCart,
  listings: Tags,
  returns: Undo2,
  support: MessagesSquare,
  documents: FileText,
  reporting: LayoutDashboard,
  people: UserCheck,
  quality: ClipboardCheck,
  performance: Target,
  workforce: CalendarClock,
  process: Workflow,
  benefit: TrendingUp,
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Managed Operations",
  serviceType: "Managed back-office and customer support",
  description: managedOperationsSeo.description,
  url: `${site.url}${MANAGED_OPERATIONS_PATH}`,
  provider: orgRef,
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Place", name: "Middle East" },
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Country", name: "Australia" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "What we take on",
    itemListElement: moWork.items.map((item) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: item.title, description: item.body },
    })),
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: moFaq.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

// Holds the 16:9 slot for the series overview video. Until that is
// published, it shows the brand pattern and mark.
function HeroMedia() {
  return (
    <div className="relative aspect-video w-full overflow-hidden border border-charcoal/10 bg-parchment-2" aria-hidden="true">
      <NeuronField className="absolute inset-0 h-full w-full" density={45} interactive={false} />
      <div className="absolute inset-0 flex items-center justify-center">
        <img src={logoMark} alt="" width={96} height={96} className="h-20 w-20 sm:h-24 sm:w-24" />
      </div>
    </div>
  );
}

function ItemGrid({ items }: { items: MoItem[] }) {
  return (
    <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const Icon = icons[item.icon];
        return (
          <RevealItem key={item.title}>
            <Card className="flex h-full flex-col">
              <Icon aria-hidden="true" className="h-6 w-6 text-brass" strokeWidth={1.5} />
              <h3 className="mt-5 text-lg text-charcoal">{item.title}</h3>
              <p className="mt-2.5 text-sm text-charcoal-dim">{item.body}</p>
            </Card>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}

export function ManagedOperations() {
  return (
    <>
      <Seo
        title="Managed back-office and customer support"
        fullTitle={managedOperationsSeo.title}
        path={MANAGED_OPERATIONS_PATH}
        description={managedOperationsSeo.description}
        jsonLd={[serviceJsonLd, faqJsonLd]}
      />

      <PageHero
        eyebrow={moHero.eyebrow}
        title={moHero.title}
        lede={moHero.lede}
        breadcrumbLabel="Operations"
        actions={
          <>
            <Button to={moHero.primaryCta.to}>{moHero.primaryCta.label}</Button>
            <Button href={moHero.secondaryCta.href} variant="ghost" arrow={false}>
              {moHero.secondaryCta.label}
            </Button>
          </>
        }
        media={<HeroMedia />}
      />

      {/* 3.2 Sound familiar? */}
      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <Reveal>
              <h2 className="text-charcoal">{moPainPoints.heading}</h2>
            </Reveal>
            <RevealGroup className="flex flex-col divide-y divide-charcoal/10 border-y border-charcoal/10">
              {moPainPoints.items.map((point) => (
                <RevealItem key={point} className="flex gap-4 py-5">
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-brass" />
                  <p className="text-base text-charcoal sm:text-lg">{point}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Container>
      </Section>

      {/* 3.3 What we take on */}
      <Section tone="surface" bordered>
        <Container>
          <Reveal className="max-w-[46rem]">
            <h2 className="text-charcoal">{moWork.heading}</h2>
            <p className="mt-4 text-base text-charcoal-dim sm:text-lg">{moWork.intro}</p>
          </Reveal>
          <ItemGrid items={moWork.items} />
        </Container>
      </Section>

      {/* 3.4 How we run it -- target of the hero's "See how it works" */}
      <Section tone="white" id="how-we-run-it" className="scroll-mt-24">
        <Container>
          <Reveal className="max-w-[46rem]">
            <h2 className="text-charcoal">{moHowWeRunIt.heading}</h2>
            <p className="mt-4 text-base text-charcoal-dim sm:text-lg">{moHowWeRunIt.intro}</p>
          </Reveal>
          <ItemGrid items={moHowWeRunIt.items} />
        </Container>
      </Section>

      {/* 3.5 Experience strip */}
      <Section tone="navy" className="!py-14 sm:!py-16">
        <Container>
          <Reveal>
            <p className="mx-auto max-w-[60ch] text-center font-display text-xl leading-snug text-cream sm:text-2xl">
              {moExperience}
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* 3.6 Your data stays yours */}
      <Section tone="surface">
        <Container>
          <Reveal className="grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-8">
            <ShieldCheck aria-hidden="true" className="h-10 w-10 text-brass" strokeWidth={1.5} />
            <div className="max-w-[46rem]">
              <h2 className="text-charcoal">{moData.heading}</h2>
              <p className="mt-4 text-base text-charcoal-dim sm:text-lg">{moData.body}</p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 3.7 The 60-day trial */}
      <Section tone="white" bordered>
        <Container>
          <Reveal className="max-w-[46rem]">
            <h2 className="text-charcoal">{moTrial.heading}</h2>
            <p className="mt-4 text-base text-charcoal-dim sm:text-lg">{moTrial.intro}</p>
          </Reveal>
          <RevealGroup className="mt-12 grid gap-6 md:grid-cols-3">
            {moTrial.steps.map((step, i) => (
              <RevealItem key={step.title}>
                <Card className="flex h-full flex-col">
                  <span className="font-mono text-xs text-brass-ink">{`0${i + 1}`}</span>
                  <h3 className="mt-4 text-lg text-charcoal">{step.title}</h3>
                  <p className="mt-2.5 text-sm text-charcoal-dim">{step.body}</p>
                </Card>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-10 max-w-[52rem]">
            <p className="text-base text-charcoal sm:text-lg">{moTrial.closing}</p>
            <div className="mt-8">
              <Button to={moTrial.cta.to}>{moTrial.cta.label}</Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 3.8 Who it's for and where we work from */}
      <Section tone="surface" bordered>
        <Container>
          <Reveal className="max-w-[46rem]">
            <h2 className="text-charcoal">{moWhoFor.heading}</h2>
            <p className="mt-4 text-base text-charcoal-dim sm:text-lg">{moWhoFor.body}</p>
          </Reveal>
        </Container>
      </Section>

      {/* 3.9 FAQ */}
      <FaqSection eyebrow="Frequently asked" heading="Questions about Managed Operations." items={moFaq} />

      {/* 3.10 Final call to action */}
      <Section tone="surface" bordered className="text-center">
        <Container>
          <Reveal className="mx-auto max-w-[42rem]">
            <h2 className="text-charcoal">{moFinalCta.heading}</h2>
            <p className="mx-auto mt-4 max-w-[52ch] text-charcoal-dim">{moFinalCta.body}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Button to={moFinalCta.cta.to}>{moFinalCta.cta.label}</Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
