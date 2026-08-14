import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
  ShieldCheck,
  Sparkles,
  Timer,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import heroImage from "@/assets/hero-abstract.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NEXORA TECH — technologia dla firm międzynarodowych" },
      {
        name: "description",
        content:
          "Budujemy aplikacje webowe i mobilne, platformy chmurowe oraz rozwiązania AI dla firm działających globalnie. Poznaj ofertę NEXORA TECH.",
      },
      { property: "og:title", content: "NEXORA TECH — technologia dla firm międzynarodowych" },
      {
        property: "og:description",
        content:
          "Aplikacje webowe i mobilne, chmura, dane i AI. Zespół inżynierski dla firm działających na rynkach międzynarodowych.",
      },
      { property: "og:url", content: "https://aura-construct-show.lovable.app/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://aura-construct-show.lovable.app/" }],
  }),
  component: HomePage,
});

const advantages = [
  {
    icon: Globe2,
    title: "Skala międzynarodowa",
    description:
      "Pracujemy w rozproszonych zespołach dla klientów w Europie i Ameryce Północnej — w kilku strefach czasowych.",
  },
  {
    icon: ShieldCheck,
    title: "Bezpieczeństwo i zgodność",
    description:
      "Procesy zgodne z RODO, przeglądy bezpieczeństwa i audytowalne wdrożenia w każdym projekcie.",
  },
  {
    icon: Timer,
    title: "Przewidywalne wdrożenia",
    description:
      "Krótkie iteracje, jasny zakres i transparentny status prac. Pierwsza wersja produkcyjna w kilka tygodni.",
  },
  {
    icon: Sparkles,
    title: "Jakość inżynierska",
    description:
      "Testy, przeglądy kodu i dokumentacja jako standard — nie jako opcja dodatkowa.",
  },
];

const stats = [
  { value: "120+", label: "wdrożonych projektów" },
  { value: "14", label: "rynków obsługi" },
  { value: "60+", label: "specjalistów w zespole" },
  { value: "10 lat", label: "doświadczenia" },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="gradient-hero relative overflow-hidden">
        <div aria-hidden="true" className="grid-lines absolute inset-0" />
        <div className="container-page relative grid items-center gap-14 py-20 lg:grid-cols-[1.05fr_1fr] lg:py-28">
          <div>
            <Reveal>
              <Badge
                variant="outline"
                className="rounded-full border-primary/25 bg-accent px-3 py-1 text-xs font-semibold tracking-[0.16em] text-accent-foreground uppercase"
              >
                Międzynarodowa firma technologiczna
              </Badge>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 text-4xl leading-[1.05] font-bold text-balance sm:text-5xl lg:text-6xl">
                Technologia, która <span className="text-gradient">skaluje</span> Twój biznes
                ponad granicami
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                NEXORA TECH projektuje, buduje i rozwija oprogramowanie dla organizacji
                działających na wielu rynkach. Od strategii produktu, przez inżynierię, po
                utrzymanie i rozwój.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="rounded-full px-7 shadow-[var(--shadow-glow)]">
                  <Link to="/oferta">
                    Poznaj ofertę
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full px-7">
                  <Link to="/kontakt">Skontaktuj się</Link>
                </Button>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd>
                      <span className="font-display block text-2xl font-bold sm:text-3xl">
                        {stat.value}
                      </span>
                      <span className="mt-1 block text-xs text-muted-foreground sm:text-sm">
                        {stat.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={200} className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2.5rem] bg-[image:var(--gradient-accent)] opacity-15 blur-3xl"
            />
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-lift)]">
              <img
                src={heroImage}
                alt="Abstrakcyjna wizualizacja przepływu danych i siatki technologicznej"
                width={1600}
                height={1200}
                className="aspect-4/3 w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* PRZEWAGI */}
      <section className="container-page py-20 lg:py-28" aria-labelledby="przewagi">
        <SectionHeading
          eyebrow="Dlaczego NEXORA"
          title={<span id="przewagi">Partner technologiczny, nie tylko dostawca kodu</span>}
          description="Łączymy doświadczenie produktowe z dyscypliną inżynierską. Odpowiadamy za efekt, a nie za przepracowane godziny."
        />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 90}>
              <div className="surface-card h-full p-7">
                <span className="grid size-11 place-items-center rounded-xl bg-accent text-accent-foreground">
                  <item.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* USŁUGI */}
      <section className="bg-surface border-y border-border py-20 lg:py-28" aria-labelledby="uslugi">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <SectionHeading
              eyebrow="Oferta"
              title={<span id="uslugi">Kompetencje w jednym zespole</span>}
              description="Od discovery po utrzymanie produkcyjne — prowadzimy projekt na każdym etapie."
            />
            <Reveal delay={120}>
              <Button asChild variant="outline" className="rounded-full">
                <Link to="/oferta">
                  Zobacz pełną ofertę
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </Reveal>
          </div>

          <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service, i) => (
              <Reveal as="li" key={service.title} delay={(i % 3) * 90}>
                <div className="surface-card h-full p-7">
                  <span className="grid size-11 place-items-center rounded-xl bg-[image:var(--gradient-accent)] text-primary-foreground">
                    <service.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{service.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* REALIZACJE */}
      <section className="container-page py-20 lg:py-28" aria-labelledby="realizacje">
        <SectionHeading
          eyebrow="Wybrane realizacje"
          title={<span id="realizacje">Projekty, które działają produkcyjnie</span>}
          description="Przykładowe case studies z różnych branż i rynków. Treści placeholderowe do podmiany."
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project, i) => (
            <Reveal as="li" key={project.slug} delay={i * 90}>
              <article className="surface-card h-full overflow-hidden">
                <img
                  src={project.image}
                  alt={`Wizualizacja projektu: ${project.title}`}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="aspect-16/10 w-full object-cover"
                />
                <div className="p-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary" className="rounded-full">
                      {project.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{project.market}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{project.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={160} className="mt-10">
          <Button asChild variant="outline" className="rounded-full">
            <Link to="/realizacje">
              Wszystkie realizacje
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </Reveal>
      </section>

      {/* RYNEK MIĘDZYNARODOWY */}
      <section className="container-page pb-20 lg:pb-28" aria-labelledby="rynek">
        <Reveal>
          <div className="gradient-ink relative overflow-hidden rounded-[2rem] px-7 py-14 text-ink-foreground sm:px-12 lg:px-16 lg:py-20">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 size-80 rounded-full bg-[image:var(--gradient-accent)] opacity-25 blur-3xl"
            />
            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/20 px-3 py-1 text-xs font-semibold tracking-[0.16em] uppercase">
                  <Globe2 className="size-3.5" aria-hidden="true" />
                  Rynek międzynarodowy
                </span>
                <h2 id="rynek" className="mt-6 text-3xl font-bold text-balance sm:text-4xl">
                  Działamy globalnie — lokalnie tam, gdzie potrzebuje tego Twój zespół
                </h2>
                <p className="mt-4 max-w-xl leading-relaxed text-ink-foreground/70">
                  Realizujemy projekty dla klientów z Europy i Ameryki Północnej. Pracujemy po
                  polsku i angielsku, dostosowując tryb współpracy do stref czasowych oraz
                  wymagań regulacyjnych na poszczególnych rynkach.
                </p>
              </div>
              <ul className="grid grid-cols-2 gap-4">
                {[
                  { v: "14", l: "obsługiwanych rynków" },
                  { v: "4", l: "biura i huby" },
                  { v: "2", l: "języki współpracy" },
                  { v: "24/5", l: "wsparcie zespołów" },
                ].map((item) => (
                  <li
                    key={item.l}
                    className="rounded-2xl border border-ink-foreground/10 bg-ink-foreground/5 p-5"
                  >
                    <span className="font-display block text-2xl font-bold sm:text-3xl">
                      {item.v}
                    </span>
                    <span className="mt-1 block text-xs text-ink-foreground/65 sm:text-sm">
                      {item.l}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CTA KOŃCOWE */}
      <section className="container-page pb-4" aria-labelledby="cta">
        <Reveal>
          <div className="surface-card flex flex-col items-start gap-6 p-9 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 id="cta" className="text-2xl font-bold text-balance sm:text-3xl">
                Masz projekt, który wymaga solidnej technologii?
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Umów bezpłatną konsultację. Odpowiadamy w ciągu jednego dnia roboczego.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="rounded-full px-7">
                <Link to="/kontakt">Skontaktuj się</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-7">
                <Link to="/o-firmie">Poznaj firmę</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
