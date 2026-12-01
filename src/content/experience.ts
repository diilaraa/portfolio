import type { ExperienceItem } from "./types";

/** Reverse chronological. Texts are Dilara's own wording. Logos: official company websites. */
export const experience: ExperienceItem[] = [
  {
    id: "logo-ba",
    company: "Logo Yazılım",
    logo: { src: "/images/logos/logo-yazilim.svg", width: 93, height: 34 },
    role: { tr: "İş Analisti Stajyeri", en: "Business Analyst Intern", de: "Praktikantin Business Analyse" },
    period: { tr: "Şubat – Mayıs 2026", en: "February – May 2026", de: "Februar – Mai 2026" },
    location: { tr: "Türkiye", en: "Türkiye", de: "Türkei" },
    description: {
      tr: [
        "Ürün Yönetimi ekibinde, e-Belge özel entegratör ürününün analiz, geliştirme ve iyileştirme süreçlerinde görev aldım. İş ihtiyaçları ve mevzuat gereksinimleri doğrultusunda fonksiyonel analiz dokümanları, kullanım senaryoları (Use Case), süreç akışları ve arayüz taslakları hazırladım.",
        "Postman ve SoapUI ile API testleri ve doğrulama çalışmaları gerçekleştirdim. Microsoft SQL Server kullanarak veri inceleme ve sorgulama işlemleri yaptım. Ayrıca agent test süreçlerinde görev aldım.",
        "Agile çalışma ortamında yazılım geliştirme ve test ekipleriyle iş birliği yaparak gereksinimlerin değerlendirilmesine, ürün geliştirme ve iyileştirme süreçlerine katkı sağladım.",
      ],
      en: [
        "In the Product Management team, I worked on the analysis, development, and improvement of an e-Document private integrator product. Based on business needs and regulatory requirements, I prepared functional analysis documents, use cases, process flows, and interface drafts.",
        "I carried out API testing and validation with Postman and SoapUI, reviewed and queried data with Microsoft SQL Server, and took part in agent testing.",
        "Working in an Agile environment with the software development and test teams, I contributed to evaluating requirements and to product development and improvement.",
      ],
      de: [
        "Im Produktmanagement-Team habe ich an Analyse, Entwicklung und Verbesserung eines E-Dokument-Integratorprodukts mitgearbeitet. Auf Basis geschäftlicher und regulatorischer Anforderungen habe ich funktionale Analysedokumente, Use Cases, Prozessabläufe und Oberflächenentwürfe erstellt.",
        "Mit Postman und SoapUI habe ich API-Tests und Validierungen durchgeführt, mit Microsoft SQL Server Daten geprüft und abgefragt und an Agent-Tests mitgewirkt.",
        "In einem agilen Umfeld habe ich gemeinsam mit Entwicklungs- und Testteams an der Bewertung von Anforderungen sowie an Produktentwicklung und -verbesserung mitgearbeitet.",
      ],
    },
    toolsKind: "tech",
    tools: ["Jira", "Confluence", "Lucidchart", "Postman", "SoapUI", "MSSQL", "REST", "SOAP", "UBL", "XSD", "Schematron", "XSLT"],
  },
  {
    id: "mikro-pm",
    company: "Mikro Yazılım",
    logo: { src: "/images/logos/mikro-yazilim.png", width: 603, height: 317 },
    role: { tr: "Ürün Yönetimi Stajyeri", en: "Product Management Intern", de: "Praktikantin Produktmanagement" },
    period: { tr: "Ağustos – Eylül 2025", en: "August – September 2025", de: "August – September 2025" },
    location: { tr: "Türkiye", en: "Türkiye", de: "Türkei" },
    description: {
      tr: [
        "Ürün Yönetimi ekibinde Product Owner ile birlikte çalışarak ürün geliştirme ve Agile süreçlerine katkı sağladım. Sprint planlama, backlog yönetimi ve ürün geliştirme taleplerinin önceliklendirilmesi çalışmalarına katıldım.",
        "Ürün ihtiyaçlarının değerlendirilmesi, yeni özelliklerin planlanması ve sürüm güncellemelerine ilişkin kullanıcı bilgilendirmelerinin hazırlanması süreçlerinde görev aldım.",
      ],
      en: [
        "In the Product Management team, I worked with the Product Owner and contributed to product development and Agile processes. I took part in sprint planning, backlog management, and prioritizing product development requests.",
        "I helped evaluate product needs, plan new features, and prepare user communications about release updates.",
      ],
      de: [
        "Im Produktmanagement-Team habe ich mit dem Product Owner zusammengearbeitet und zur Produktentwicklung und zu agilen Prozessen beigetragen. Ich war an Sprintplanung, Backlog-Management und der Priorisierung von Entwicklungsanfragen beteiligt.",
        "Außerdem habe ich an der Bewertung von Produktanforderungen, der Planung neuer Funktionen und der Nutzerkommunikation zu Release-Updates mitgearbeitet.",
      ],
    },
    toolsKind: "methods",
    tools: ["Agile", "Scrum", "Sprint Planning", "Backlog Management", "Release Notes"],
  },
  {
    id: "logo-dev",
    company: "Logo Yazılım",
    logo: { src: "/images/logos/logo-yazilim.svg", width: 93, height: 34 },
    role: { tr: "Yazılım Geliştirme Stajyeri", en: "Software Development Intern", de: "Praktikantin Softwareentwicklung" },
    period: { tr: "Temmuz – Ağustos 2025", en: "July – August 2025", de: "Juli – August 2025" },
    location: { tr: "Türkiye", en: "Türkiye", de: "Türkei" },
    description: {
      tr: [
        "Yazılım geliştirme ekibinde, e-Fatura entegratör ürününün geliştirilmesi ve iyileştirilmesi süreçlerinde görev aldım. C# ve .NET ile backend geliştirme, React ile frontend geliştirme çalışmalarına katkı sağladım.",
        "Microsoft SQL Server ve MongoDB ile veritabanı işlemleri üzerinde çalıştım. REST ve SOAP servislerinin testlerini gerçekleştirdim ve geliştirme süreçlerini Jira üzerinden takip ettim.",
      ],
      en: [
        "In the software development team, I worked on developing and improving an e-Invoice integrator product. I contributed to backend development with C# and .NET and to frontend development with React.",
        "I worked on database operations with Microsoft SQL Server and MongoDB, tested REST and SOAP services, and tracked development work in Jira.",
      ],
      de: [
        "Im Softwareentwicklungsteam habe ich an Entwicklung und Verbesserung eines E-Rechnungs-Integratorprodukts mitgearbeitet. Ich habe zur Backend-Entwicklung mit C# und .NET und zur Frontend-Entwicklung mit React beigetragen.",
        "Ich habe an Datenbankprozessen mit Microsoft SQL Server und MongoDB gearbeitet, REST- und SOAP-Services getestet und die Entwicklung in Jira verfolgt.",
      ],
    },
    toolsKind: "tech",
    tools: ["C#", ".NET", "React", "MSSQL", "MongoDB", "REST", "SOAP", "Postman", "SoapUI", "Jira"],
  },
  {
    id: "kanzlei-heinrich",
    company: "Kanzlei Heinrich",
    logo: { src: "/images/logos/kanzlei-heinrich-kjh.png", width: 345, height: 191 },
    role: { tr: "Muhasebe Ofisi Çalışanı", en: "Accounting Office Employee", de: "Mitarbeiterin Buchhaltung" },
    period: { tr: "Kasım 2019 – Temmuz 2021", en: "November 2019 – July 2021", de: "November 2019 – Juli 2021" },
    location: { tr: "Münih, Almanya", en: "Munich, Germany", de: "München, Deutschland" },
    description: {
      tr: [
        "Şirketlere muhasebe hizmeti sunan bir ofiste gelir ve gider kayıtlarının muhasebe sistemine işlenmesi, finansal verilerin düzenlenmesi ve günlük muhasebe operasyonlarının yürütülmesi süreçlerinde görev aldım.",
        "Bu deneyim sayesinde finansal iş süreçleri, veri doğruluğu ve düzenli kayıt yönetimi konularında deneyim kazandım.",
      ],
      en: [
        "At an office providing accounting services to companies, I recorded income and expenses in the accounting system, organized financial data, and handled day-to-day accounting operations.",
        "This gave me experience in financial business processes, data accuracy, and orderly record keeping.",
      ],
      de: [
        "In einer Kanzlei, die Unternehmen buchhalterisch betreut, habe ich Einnahmen und Ausgaben im Buchhaltungssystem erfasst, Finanzdaten aufbereitet und die laufende Buchhaltung unterstützt.",
        "Dabei habe ich Erfahrung mit finanziellen Geschäftsprozessen, Datengenauigkeit und ordentlicher Belegführung gesammelt.",
      ],
    },
    tools: [],
  },
];
