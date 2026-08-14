import dashboard from "@/assets/case-dashboard.jpg";
import mobile from "@/assets/case-mobile.jpg";
import cloud from "@/assets/case-cloud.jpg";
import ai from "@/assets/case-ai.jpg";

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: "Aplikacje webowe" | "Aplikacje mobilne" | "Cloud & Data" | "AI";
  market: string;
  summary: string;
  challenge: string;
  outcome: string;
  results: string[];
  stack: string[];
  image: string;
};

export const projects: Project[] = [
  {
    slug: "platforma-analityczna",
    title: "Platforma analityczna dla sieci retail",
    client: "Klient placeholder · Retail",
    category: "Aplikacje webowe",
    market: "Europa Zachodnia",
    summary:
      "Modularny panel analityczny konsolidujący dane sprzedażowe z kilkuset lokalizacji w jednym widoku.",
    challenge:
      "Rozproszone źródła danych i raporty przygotowywane ręcznie wydłużały decyzje operacyjne do kilku dni.",
    outcome:
      "Wdrożyliśmy warstwę integracyjną, model danych oraz interfejs z konfigurowalnymi widokami dla trzech grup użytkowników.",
    results: ["-70% czasu raportowania", "12 rynków w jednym panelu", "99,9% dostępności"],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    image: dashboard,
  },
  {
    slug: "aplikacja-mobilna-logistyka",
    title: "Aplikacja mobilna dla operatora logistycznego",
    client: "Klient placeholder · Logistyka",
    category: "Aplikacje mobilne",
    market: "DACH",
    summary:
      "Aplikacja dla kierowców i dyspozytorów z trybem offline oraz synchronizacją zdarzeń w czasie rzeczywistym.",
    challenge:
      "Praca w terenie bez stabilnego zasięgu wymagała pełnej obsługi trybu offline i bezkonfliktowej synchronizacji.",
    outcome:
      "Zaprojektowaliśmy architekturę offline-first oraz spójny system komponentów dla obu platform.",
    results: ["4,8/5 ocena użytkowników", "-35% błędów doręczeń", "2 platformy, 1 kod"],
    stack: ["React Native", "TypeScript", "GraphQL"],
    image: mobile,
  },
  {
    slug: "migracja-chmurowa",
    title: "Migracja infrastruktury do chmury",
    client: "Klient placeholder · Fintech",
    category: "Cloud & Data",
    market: "Beneluks",
    summary:
      "Przeniesienie krytycznych usług do środowiska chmurowego wraz z automatyzacją wdrożeń i monitoringiem.",
    challenge:
      "Monolityczna infrastruktura ograniczała skalowanie w szczytach transakcyjnych i utrudniała audyty.",
    outcome:
      "Zbudowaliśmy pipeline CI/CD, infrastrukturę jako kod oraz warstwę obserwowalności z alertingiem.",
    results: ["-42% kosztów infrastruktury", "Wdrożenia w 9 minut", "Pełna zgodność audytowa"],
    stack: ["Kubernetes", "Terraform", "Go", "Grafana"],
    image: cloud,
  },
  {
    slug: "asystent-ai",
    title: "Asystent AI dla obsługi klienta",
    client: "Klient placeholder · SaaS",
    category: "AI",
    market: "Ameryka Północna",
    summary:
      "Warstwa AI wspierająca zespół supportu w klasyfikacji zgłoszeń i przygotowywaniu odpowiedzi.",
    challenge:
      "Rosnąca liczba zgłoszeń w kilku językach przeciążała zespół i wydłużała czas pierwszej odpowiedzi.",
    outcome:
      "Zaimplementowaliśmy pipeline wyszukiwania semantycznego oraz panel nadzoru z pełną kontrolą człowieka.",
    results: ["-58% czasu pierwszej odpowiedzi", "7 języków obsługi", "Human-in-the-loop"],
    stack: ["Python", "Vector DB", "React", "TypeScript"],
    image: ai,
  },
  {
    slug: "portal-b2b",
    title: "Portal zamówień B2B",
    client: "Klient placeholder · Produkcja",
    category: "Aplikacje webowe",
    market: "Europa Środkowa",
    summary:
      "Samoobsługowy portal dla partnerów handlowych z konfiguratorem produktu i integracją z ERP.",
    challenge:
      "Zamówienia przyjmowane mailowo generowały błędy i obciążały dział obsługi klienta.",
    outcome:
      "Dostarczyliśmy portal z rolami, cennikami kontraktowymi oraz dwukierunkową integracją z ERP.",
    results: ["+31% zamówień online", "-64% korekt zamówień", "Integracja z ERP"],
    stack: ["React", "TypeScript", ".NET", "Azure"],
    image: dashboard,
  },
  {
    slug: "hurtownia-danych",
    title: "Hurtownia danych i raportowanie",
    client: "Klient placeholder · Energetyka",
    category: "Cloud & Data",
    market: "Skandynawia",
    summary:
      "Centralna hurtownia danych z automatycznym zasilaniem i zestawem raportów zarządczych.",
    challenge:
      "Dane pomiarowe przechowywane w kilku systemach uniemożliwiały spójną analizę i prognozowanie.",
    outcome:
      "Zbudowaliśmy procesy ETL, model danych oraz warstwę semantyczną dla narzędzi BI.",
    results: ["120 mln rekordów dziennie", "Raporty w czasie rzeczywistym", "Jedno źródło prawdy"],
    stack: ["dbt", "Snowflake", "Python", "Airflow"],
    image: cloud,
  },
];

export const projectCategories = [
  "Wszystkie",
  "Aplikacje webowe",
  "Aplikacje mobilne",
  "Cloud & Data",
  "AI",
] as const;
