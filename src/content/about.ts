import type { Localized } from "./types";

/** Education, languages and skills — from the CV and Dilara's own lists. No self-rated levels. */

export const education: { school: string; degree: Localized; period: string; place: Localized; note?: Localized }[] = [
  {
    school: "Sakarya Üniversitesi",
    degree: {
      tr: "Bilişim Sistemleri Mühendisliği (Lisans)",
      en: "B.Sc. Information Systems Engineering",
      de: "B.Sc. Information Systems Engineering",
    },
    period: "2022 – 2026",
    place: { tr: "Sakarya, Türkiye", en: "Sakarya, Türkiye", de: "Sakarya, Türkei" },
    note: { tr: "GNO 3,56 / 4,00", en: "GPA 3.56 / 4.00", de: "Notendurchschnitt 3,56 / 4,00" },
  },
  {
    school: "Fachoberschule Holzkirchen",
    degree: { tr: "Lise", en: "High school", de: "Fachoberschule" },
    period: "2019 – 2021",
    place: { tr: "Almanya", en: "Germany", de: "Deutschland" },
  },
  {
    school: "Realschule Taufkirchen",
    degree: { tr: "Lise", en: "High school", de: "Realschule" },
    period: "2017 – 2019",
    place: { tr: "Almanya", en: "Germany", de: "Deutschland" },
  },
];

export const languages: { name: Localized; level: Localized }[] = [
  { name: { tr: "Türkçe", en: "Turkish", de: "Türkisch" }, level: { tr: "Ana dil", en: "Native", de: "Muttersprache" } },
  { name: { tr: "Almanca", en: "German", de: "Deutsch" }, level: { tr: "C1", en: "C1", de: "C1" } },
  { name: { tr: "İngilizce", en: "English", de: "Englisch" }, level: { tr: "B2", en: "B2", de: "B2" } },
];

export const skillGroups: { title: Localized; items: Localized<string[]> }[] = [
  {
    title: { tr: "İş analizi ve ürün yönetimi", en: "Business analysis and product management", de: "Business-Analyse und Produktmanagement" },
    items: {
      tr: ["Gereksinim analizi", "Use Case", "Süreç modelleme", "Agile & Scrum", "Backlog yönetimi", "Jira", "Confluence", "Lucidchart", "Odoo ERP"],
      en: ["Requirements analysis", "Use cases", "Process modeling", "Agile & Scrum", "Backlog management", "Jira", "Confluence", "Lucidchart", "Odoo ERP"],
      de: ["Anforderungsanalyse", "Use Cases", "Prozessmodellierung", "Agile & Scrum", "Backlog-Management", "Jira", "Confluence", "Lucidchart", "Odoo ERP"],
    },
  },
  {
    title: { tr: "Programlama ve web geliştirme", en: "Programming and web development", de: "Programmierung und Webentwicklung" },
    items: same(["Python", "C#", "C++", "HTML & CSS", "ASP.NET MVC", "Flask"]),
  },
  {
    title: { tr: "Yapay zekâ ve veri analizi", en: "AI and data analysis", de: "KI und Datenanalyse" },
    items: {
      tr: ["Makine öğrenmesi", "Görüntü işleme", "OpenCV", "Python", "YOLOv9", "Power BI"],
      en: ["Machine learning", "Image processing", "OpenCV", "Python", "YOLOv9", "Power BI"],
      de: ["Maschinelles Lernen", "Bildverarbeitung", "OpenCV", "Python", "YOLOv9", "Power BI"],
    },
  },
  {
    title: { tr: "Veritabanı ve entegrasyon", en: "Databases and integration", de: "Datenbanken und Integration" },
    items: same(["Microsoft SQL Server"]),
  },
  {
    title: { tr: "Test ve geliştirme araçları", en: "Testing and development tools", de: "Test- und Entwicklungswerkzeuge" },
    items: same(["Postman", "SoapUI"]),
  },
];

function same(items: string[]): Localized<string[]> {
  return { tr: items, en: items, de: items };
}
