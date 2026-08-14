import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, Globe2, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/kontakt")({
  head: () => ({
    meta: [
      { title: "Kontakt — NEXORA TECH" },
      {
        name: "description",
        content:
          "Skontaktuj się z NEXORA TECH: formularz kontaktowy, dane firmy, biura w Europie i USA. Odpowiadamy w ciągu jednego dnia roboczego.",
      },
      { property: "og:title", content: "Kontakt — NEXORA TECH" },
      {
        property: "og:description",
        content: "Napisz do nas lub umów bezpłatną konsultację technologiczną.",
      },
      { property: "og:url", content: "https://aura-construct-show.lovable.app/kontakt" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://aura-construct-show.lovable.app/kontakt" }],
  }),
  component: ContactPage,
});

const details = [
  { icon: Mail, label: "E-mail", value: "hello@nexoratech.example", href: "mailto:hello@nexoratech.example" },
  { icon: Phone, label: "Telefon", value: "+48 000 000 000", href: "tel:+48000000000" },
  { icon: MapPin, label: "Siedziba", value: "ul. Przykładowa 12, 00-001 Warszawa" },
  { icon: Clock, label: "Godziny pracy", value: "Pon.–Pt., 9:00–18:00 CET" },
];

const locations = [
  { city: "Warszawa", role: "Siedziba główna" },
  { city: "Berlin", role: "Hub inżynierski" },
  { city: "Amsterdam", role: "Biuro handlowe" },
  { city: "Austin", role: "Obsługa rynku USA" },
];

function ContactPage() {
  const [consent, setConsent] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [scope, setScope] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!consent) {
      toast.error("Wymagana jest zgoda na przetwarzanie danych.");
      return;
    }
    toast.success("Dziękujemy! Odezwiemy się w ciągu jednego dnia roboczego.");
    event.currentTarget.reset();
    setConsent(false);
    setMarketing(false);
    setScope("");
  }

  return (
    <>
      <section className="gradient-hero relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="grid-lines absolute inset-0" />
        <div className="container-page relative py-20 lg:py-28">
          <SectionHeading
            eyebrow="Kontakt"
            title="Porozmawiajmy o Twoim projekcie"
            description="Opisz krótko potrzebę — wrócimy z propozycją kolejnego kroku w ciągu jednego dnia roboczego."
            className="max-w-3xl"
          />
        </div>
      </section>

      <section className="container-page py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <form onSubmit={handleSubmit} className="surface-card p-8 sm:p-10" noValidate={false}>
              <h2 className="text-xl font-semibold">Formularz kontaktowy</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Pola oznaczone gwiazdką (*) są wymagane.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="name">Imię i nazwisko *</Label>
                  <Input id="name" name="name" autoComplete="name" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="company">Firma</Label>
                  <Input id="company" name="company" autoComplete="organization" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Adres e-mail *</Label>
                  <Input id="email" name="email" type="email" autoComplete="email" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone">Telefon</Label>
                  <Input id="phone" name="phone" type="tel" autoComplete="tel" />
                </div>
                <div className="grid gap-2 sm:col-span-2">
                  <Label htmlFor="scope">Zakres współpracy</Label>
                  <Select value={scope} onValueChange={setScope}>
                    <SelectTrigger id="scope" className="w-full">
                      <SelectValue placeholder="Wybierz obszar" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="web">Aplikacja webowa</SelectItem>
                      <SelectItem value="mobile">Aplikacja mobilna</SelectItem>
                      <SelectItem value="cloud">Chmura i DevOps</SelectItem>
                      <SelectItem value="ai">Rozwiązania AI</SelectItem>
                      <SelectItem value="data">Dane i analityka</SelectItem>
                      <SelectItem value="other">Inny temat</SelectItem>
                    </SelectContent>
                  </Select>
                  <input type="hidden" name="scope" value={scope} />
                </div>
                <div className="grid gap-2 sm:col-span-2">
                  <Label htmlFor="message">Wiadomość *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Opisz krótko cel projektu, kontekst i oczekiwany termin."
                  />
                </div>
              </div>

              <fieldset className="mt-8 space-y-4 border-t border-border pt-6">
                <legend className="sr-only">Zgody</legend>
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="consent"
                    checked={consent}
                    onCheckedChange={(v) => setConsent(v === true)}
                    aria-describedby="consent-desc"
                    className="mt-0.5"
                  />
                  <Label htmlFor="consent" className="text-sm leading-relaxed font-normal">
                    <span id="consent-desc">
                      Wyrażam zgodę na przetwarzanie moich danych osobowych w celu obsługi
                      zapytania. *
                    </span>
                  </Label>
                </div>
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="marketing"
                    checked={marketing}
                    onCheckedChange={(v) => setMarketing(v === true)}
                    className="mt-0.5"
                  />
                  <Label htmlFor="marketing" className="text-sm leading-relaxed font-normal">
                    Chcę otrzymywać informacje o publikacjach i wydarzeniach NEXORA TECH.
                  </Label>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Administratorem danych jest NEXORA TECH (treść placeholderowa). Dane
                  przetwarzamy wyłącznie w celu kontaktu; przysługuje Ci prawo dostępu,
                  sprostowania i usunięcia danych.
                </p>
              </fieldset>

              <Button type="submit" size="lg" className="mt-8 w-full rounded-full sm:w-auto sm:px-9">
                Wyślij wiadomość
              </Button>
            </form>
          </Reveal>

          <Reveal delay={120} className="space-y-6">
            <div className="surface-card p-8">
              <h2 className="text-xl font-semibold">Dane kontaktowe</h2>
              <ul className="mt-6 space-y-5">
                {details.map((item) => (
                  <li key={item.label} className="flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
                      <item.icon className="size-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm font-medium break-words transition-colors hover:text-primary"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium">{item.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="gradient-ink rounded-2xl p-8 text-ink-foreground">
              <h2 className="flex items-center gap-2 text-xl font-semibold">
                <Globe2 className="size-5 text-primary" aria-hidden="true" />
                Lokalizacje
              </h2>
              <ul className="mt-6 space-y-4">
                {locations.map((loc) => (
                  <li
                    key={loc.city}
                    className="flex items-center justify-between gap-4 border-b border-ink-foreground/10 pb-3 last:border-0 last:pb-0"
                  >
                    <span className="font-medium">{loc.city}</span>
                    <span className="text-sm text-ink-foreground/60">{loc.role}</span>
                  </li>
                ))}
              </ul>
              <div
                aria-hidden="true"
                className="mt-8 h-32 rounded-xl border border-ink-foreground/10 bg-[radial-gradient(circle_at_30%_40%,color-mix(in_oklab,var(--primary)_45%,transparent),transparent_60%)]"
              />
              <p className="mt-3 text-xs text-ink-foreground/55">
                Mapa placeholderowa — do podmiany na osadzoną mapę lokalizacji.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
