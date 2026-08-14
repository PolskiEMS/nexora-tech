import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { services } from "@/data/services";

export const Route = createFileRoute("/oferta")({
  head: () => ({
    meta: [
      { title: "Oferta — usługi technologiczne NEXORA TECH" },
      {
        name: "description",
        content:
          "Aplikacje webowe i mobilne, chmura i DevOps, AI, dane i analityka oraz product design. Zobacz zakres usług NEXORA TECH.",
      },
      { property: "og:title", content: "Oferta — usługi technologiczne NEXORA TECH" },
      {
        property: "og:description",
        content: "Sześć obszarów kompetencji: web, mobile, chmura, AI, dane i product design.",
      },
      { property: "og:url", content: "https://aura-construct-show.lovable.app/oferta" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://aura-construct-show.lovable.app/oferta" }],
  }),
  component: ServicesPage,
});

const process = [
  { step: "01", title: "Discovery", text: "Warsztaty, analiza wymagań i priorytetyzacja zakresu." },
  { step: "02", title: "Projekt", text: "Architektura, prototypy i plan wdrożenia z estymacją." },
  { step: "03", title: "Budowa", text: "Iteracyjna implementacja z testami i regularnymi demo." },
  { step: "04", title: "Rozwój", text: "Utrzymanie, monitoring i rozwój produktu po starcie." },
];

const faq = [
  {
    q: "Jak wygląda rozpoczęcie współpracy?",
    a: "Zaczynamy od krótkiej rozmowy o celach i ograniczeniach, następnie proponujemy zakres warsztatu discovery zakończonego estymacją i planem wdrożenia.",
  },
  {
    q: "Czy pracujecie z klientami zagranicznymi?",
    a: "Tak. Obsługujemy klientów z Europy i Ameryki Północnej, pracując w języku polskim i angielskim, w trybie dopasowanym do stref czasowych.",
  },
  {
    q: "Czy przejmujecie istniejące systemy?",
    a: "Tak. Przeprowadzamy audyt techniczny, plan przejęcia oraz stopniową modernizację bez przerywania działania produkcji.",
  },
  {
    q: "Jak rozliczacie projekty?",
    a: "Najczęściej w modelu iteracyjnym z ustalonym budżetem na etap. Dla dobrze zdefiniowanych zakresów proponujemy wycenę stałą.",
  },
];

function ServicesPage() {
  return (
    <>
      <section className="gradient-hero relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="grid-lines absolute inset-0" />
        <div className="container-page relative py-20 lg:py-28">
          <SectionHeading
            eyebrow="Oferta"
            title="Usługi technologiczne end-to-end"
            description="Dobieramy zakres do etapu, na którym jest Twój produkt — od pierwszej wersji, przez skalowanie, po modernizację istniejących systemów."
            className="max-w-3xl"
          />
        </div>
      </section>

      <section className="container-page py-20 lg:py-24" aria-label="Zakres usług">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal as="li" key={service.title} delay={(i % 3) * 90}>
              <article className="surface-card flex h-full flex-col p-8">
                <span className="grid size-12 place-items-center rounded-2xl bg-[image:var(--gradient-accent)] text-primary-foreground shadow-[var(--shadow-glow)]">
                  <service.icon className="size-6" aria-hidden="true" />
                </span>
                <h2 className="mt-6 text-xl font-semibold">{service.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-border pt-6">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span className="text-muted-foreground">{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="bg-surface border-y border-border py-20 lg:py-24" aria-labelledby="proces">
        <div className="container-page">
          <SectionHeading
            eyebrow="Proces"
            title={<span id="proces">Cztery etapy każdego wdrożenia</span>}
          />
          <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item, i) => (
              <Reveal as="li" key={item.step} delay={i * 90}>
                <div className="surface-card h-full p-7">
                  <span className="font-display text-sm font-bold text-primary">{item.step}</span>
                  <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page py-20 lg:py-24" aria-labelledby="faq">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="FAQ"
            title={<span id="faq">Najczęstsze pytania</span>}
            description="Nie znalazłeś odpowiedzi? Napisz do nas — odpowiadamy w ciągu jednego dnia roboczego."
          />
          <Reveal delay={120}>
            <Accordion type="single" collapsible className="w-full">
              {faq.map((item) => (
                <AccordionItem key={item.q} value={item.q}>
                  <AccordionTrigger className="text-left text-base font-semibold">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <Button asChild className="mt-8 rounded-full px-7">
              <Link to="/kontakt">Zapytaj o wycenę</Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
