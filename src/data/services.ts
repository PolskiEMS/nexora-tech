import {
  Boxes,
  BrainCircuit,
  Cloud,
  Code2,
  LineChart,
  Smartphone,
} from "lucide-react";

export const services = [
  {
    icon: Code2,
    title: "Aplikacje webowe",
    description:
      "Projektujemy i wdrażamy systemy webowe: portale klienckie, panele operacyjne i produkty SaaS.",
    points: ["Architektura frontend i backend", "Design system", "Integracje API"],
  },
  {
    icon: Smartphone,
    title: "Aplikacje mobilne",
    description:
      "Aplikacje iOS i Android budowane w jednym kodzie, z naciskiem na wydajność i pracę offline.",
    points: ["React Native", "Tryb offline-first", "Publikacja w sklepach"],
  },
  {
    icon: Cloud,
    title: "Chmura i DevOps",
    description:
      "Migracje do chmury, infrastruktura jako kod oraz automatyzacja wdrożeń i monitoringu.",
    points: ["Kubernetes i IaC", "CI/CD", "Obserwowalność"],
  },
  {
    icon: BrainCircuit,
    title: "Rozwiązania AI",
    description:
      "Wdrożenia modeli językowych i automatyzacji procesów z zachowaniem kontroli i zgodności.",
    points: ["Wyszukiwanie semantyczne", "Automatyzacja procesów", "Human-in-the-loop"],
  },
  {
    icon: LineChart,
    title: "Dane i analityka",
    description:
      "Hurtownie danych, procesy ETL i raportowanie, które realnie wspiera decyzje biznesowe.",
    points: ["Modelowanie danych", "Pipeline'y ETL", "Dashboardy BI"],
  },
  {
    icon: Boxes,
    title: "Product design & discovery",
    description:
      "Warsztaty produktowe, prototypy i walidacja zakresu przed rozpoczęciem budowy systemu.",
    points: ["Warsztaty discovery", "Prototypy UX", "Roadmapa wdrożenia"],
  },
] as const;
