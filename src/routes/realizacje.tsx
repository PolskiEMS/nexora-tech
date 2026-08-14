import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { projects, projectCategories } from "@/data/projects";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/realizacje")({
  head: () => ({
    meta: [
      { title: "Aplikacje i realizacje — case studies NEXORA TECH" },
      {
        name: "description",
        content:
          "Przegląd wdrożeń NEXORA TECH: aplikacje webowe i mobilne, platformy chmurowe, projekty danych i AI dla klientów międzynarodowych.",
      },
      { property: "og:title", content: "Aplikacje i realizacje — case studies NEXORA TECH" },
      {
        property: "og:description",
        content: "Filtrowana siatka projektów z opisem wyzwania, rozwiązania i rezultatów.",
      },
      { property: "og:url", content: "https://aura-construct-show.lovable.app/realizacje" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://aura-construct-show.lovable.app/realizacje" }],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [active, setActive] = useState<string>("Wszystkie");

  const filtered = useMemo(
    () => (active === "Wszystkie" ? projects : projects.filter((p) => p.category === active)),
    [active],
  );

  return (
    <>
      <section className="gradient-hero relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="grid-lines absolute inset-0" />
        <div className="container-page relative py-20 lg:py-28">
          <SectionHeading
            eyebrow="Aplikacje i realizacje"
            title="Wdrożenia, które pracują na wyniki klientów"
            description="Wybrane case studies z rynków europejskich i północnoamerykańskich. Dane i nazwy klientów są placeholderowe."
            className="max-w-3xl"
          />
        </div>
      </section>

      <section className="container-page py-16 lg:py-20">
        <div
          role="group"
          aria-label="Filtry kategorii projektów"
          className="flex flex-wrap gap-2"
        >
          {projectCategories.map((category) => {
            const isActive = active === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(category)}
                className={cn(
                  "min-h-11 rounded-full border px-5 text-sm font-medium transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-[var(--shadow-glow)]"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className="mt-5 text-sm text-muted-foreground">
          Wyświetlane projekty: {filtered.length}
        </p>

        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          {filtered.map((project, i) => (
            <Reveal as="li" key={project.slug} delay={(i % 2) * 90}>
              <article className="surface-card flex h-full flex-col overflow-hidden">
                <img
                  src={project.image}
                  alt={`Wizualizacja projektu: ${project.title}`}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="aspect-16/10 w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary" className="rounded-full">
                      {project.category}
                    </Badge>
                    <Badge variant="outline" className="rounded-full">
                      {project.market}
                    </Badge>
                  </div>
                  <h2 className="mt-4 text-xl font-semibold">{project.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{project.client}</p>

                  <dl className="mt-5 space-y-3 text-sm">
                    <div>
                      <dt className="font-semibold">Wyzwanie</dt>
                      <dd className="mt-1 leading-relaxed text-muted-foreground">
                        {project.challenge}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold">Rozwiązanie</dt>
                      <dd className="mt-1 leading-relaxed text-muted-foreground">
                        {project.outcome}
                      </dd>
                    </div>
                  </dl>

                  <ul className="mt-6 grid gap-3 border-t border-border pt-6 sm:grid-cols-3">
                    {project.results.map((result) => (
                      <li key={result} className="text-sm font-semibold text-gradient">
                        {result}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li key={tech}>
                        <span className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">
                          {tech}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="container-page pb-20 lg:pb-24">
        <Reveal>
          <div className="gradient-ink flex flex-col items-start gap-6 rounded-[2rem] p-9 text-ink-foreground sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="max-w-xl text-2xl font-bold text-balance sm:text-3xl">
              Twój projekt może być kolejnym case study
            </h2>
            <Button asChild size="lg" className="rounded-full px-7">
              <Link to="/kontakt">Porozmawiajmy o wdrożeniu</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
