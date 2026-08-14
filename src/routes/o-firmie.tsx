import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, Handshake, HeartHandshake, Recycle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/o-firmie")({
  head: () => ({
    meta: [
      { title: "O firmie — NEXORA TECH" },
      {
        name: "description",
        content:
          "Misja, wartości i liczby NEXORA TECH — zespołu inżynierskiego budującego oprogramowanie dla klientów międzynarodowych.",
      },
      { property: "og:title", content: "O firmie — NEXORA TECH" },
      {
        property: "og:description",
        content: "Kim jesteśmy, jak pracujemy i co jest dla nas ważne w projektach technologicznych.",
      },
      { property: "og:url", content: "https://aura-construct-show.lovable.app/o-firmie" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://aura-construct-show.lovable.app/o-firmie" }],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: Compass,
    title: "Jasność",
    description: "Mówimy wprost o ryzykach, kosztach i terminach. Bez ukrytych założeń.",
  },
  {
    icon: Handshake,
    title: "Partnerstwo",
    description: "Pracujemy jak wewnętrzny zespół klienta, a nie zewnętrzny wykonawca.",
  },
  {
    icon: Recycle,
    title: "Trwałość",
    description: "Budujemy systemy, które da się rozwijać przez lata, także bez nas.",
  },
  {
    icon: HeartHandshake,
    title: "Odpowiedzialność",
    description: "Bierzemy odpowiedzialność za rezultat wdrożenia, nie tylko za dostarczony kod.",
  },
];

const stats = [
  { value: "2016", label: "rok założenia" },
  { value: "120+", label: "zrealizowanych projektów" },
  { value: "60+", label: "specjalistów" },
  { value: "14", label: "rynków obsługi" },
];

const team = [
  { role: "Chief Executive Officer", area: "Strategia i rozwój" },
  { role: "Chief Technology Officer", area: "Architektura i inżynieria" },
  { role: "Head of Product Design", area: "Produkt i UX" },
  { role: "Head of Delivery", area: "Wdrożenia i jakość" },
  { role: "Head of Cloud", area: "Infrastruktura i DevOps" },
  { role: "Head of Data & AI", area: "Dane i modele" },
];

const timeline = [
  { year: "2016", text: "Start zespołu jako butik inżynierski w Warszawie." },
  { year: "2019", text: "Pierwsze wdrożenia dla klientów z rynku DACH." },
  { year: "2022", text: "Otwarcie hubów w Berlinie i Amsterdamie." },
  { year: "2025", text: "Rozwój praktyki AI i obsługa klientów z Ameryki Północnej." },
];

function AboutPage() {
  return (
    <>
      <section className="gradient-hero relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="grid-lines absolute inset-0" />
        <div className="container-page relative py-20 lg:py-28">
          <SectionHeading
            eyebrow="O firmie"
            title="Zespół inżynierski z międzynarodowym doświadczeniem"
            description="NEXORA TECH to firma technologiczna budująca oprogramowanie dla organizacji, dla których niezawodność i skala mają realne znaczenie biznesowe. Poniższe treści są placeholderowe i łatwe do podmiany."
            className="max-w-3xl"
          />
        </div>
      </section>

      <section className="container-page py-20 lg:py-24" aria-labelledby="misja">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="surface-card h-full p-9">
              <h2 id="misja" className="text-2xl font-bold">
                Nasza misja
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Chcemy, aby technologia była dla naszych klientów przewagą, a nie obciążeniem.
                Projektujemy systemy proste w utrzymaniu, dobrze udokumentowane i gotowe na
                wzrost skali — niezależnie od rynku, na którym działają.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="gradient-ink h-full rounded-2xl p-9 text-ink-foreground">
              <h2 className="text-2xl font-bold">Jak pracujemy</h2>
              <ul className="mt-4 space-y-3 text-ink-foreground/75">
                <li>· Discovery i jasne zdefiniowanie zakresu przed startem prac.</li>
                <li>· Krótkie iteracje z demo dla interesariuszy co dwa tygodnie.</li>
                <li>· Przeglądy kodu, testy automatyczne i monitoring produkcyjny.</li>
                <li>· Przekazanie wiedzy i dokumentacji zespołowi klienta.</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface border-y border-border py-20 lg:py-24" aria-labelledby="wartosci">
        <div className="container-page">
          <SectionHeading
            eyebrow="Wartości"
            title={<span id="wartosci">Cztery zasady, które realnie stosujemy</span>}
          />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <Reveal as="li" key={value.title} delay={i * 90}>
                <div className="surface-card h-full p-7">
                  <span className="grid size-11 place-items-center rounded-xl bg-accent text-accent-foreground">
                    <value.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{value.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page py-20 lg:py-24" aria-labelledby="liczby">
        <SectionHeading eyebrow="Liczby" title={<span id="liczby">NEXORA TECH w skrócie</span>} />
        <dl className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80}>
              <div className="surface-card p-7">
                <dt className="text-sm text-muted-foreground">{stat.label}</dt>
                <dd className="font-display mt-2 text-3xl font-bold text-gradient sm:text-4xl">
                  {stat.value}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {timeline.map((item, i) => (
            <Reveal key={item.year} delay={i * 80}>
              <div className="border-t-2 border-primary/40 pt-5">
                <span className="font-display text-sm font-bold text-primary">{item.year}</span>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-surface border-y border-border py-20 lg:py-24" aria-labelledby="zespol">
        <div className="container-page">
          <SectionHeading
            eyebrow="Zespół"
            title={<span id="zespol">Role i kompetencje</span>}
            description="Neutralne placeholdery ról — do uzupełnienia o nazwiska i zdjęcia zespołu."
          />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, i) => (
              <Reveal as="li" key={member.role} delay={(i % 3) * 90}>
                <div className="surface-card flex h-full items-center gap-4 p-6">
                  <span
                    aria-hidden="true"
                    className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[image:var(--gradient-accent)] font-display text-lg font-bold text-primary-foreground opacity-90"
                  >
                    NT
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold">{member.role}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{member.area}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page py-20 lg:py-24">
        <Reveal>
          <div className="surface-card flex flex-col items-start gap-6 p-9 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="max-w-xl text-2xl font-bold text-balance sm:text-3xl">
              Chcesz poznać nasz sposób pracy od środka?
            </h2>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="rounded-full px-7">
                <Link to="/kontakt">Umów rozmowę</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-7">
                <Link to="/realizacje">Zobacz realizacje</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
