import type { ArchiveProject, Project } from "./types";

/**
 * Every claim here is sourced: thesis (Sakarya Üniversitesi, 2025–2026), the two journal
 * papers, or Dilara's own confirmation. See docs/PLAN.md §6 before changing any metric.
 */
export const projects: Project[] = [
  {
    slug: "mpox-decision-support",
    featured: true,
    category: "research",
    status: "research",
    title: {
      tr: "Mpox tanısı için yapay zekâ destekli karar destek sistemi",
      en: "AI-assisted decision support for mpox assessment",
      de: "KI-gestütztes Entscheidungsunterstützungssystem für Mpox",
    },
    summary: {
      tr: "Klinik verileri, deri lezyonu görüntülerini ve epidemiyolojik bilgileri bir araya getiren çok modlu bir karar destek sistemi geliştirdik. TÜBİTAK 2209-A kapsamında yürütücülüğünü üstlendiğim bitirme projesinde, ekip arkadaşımla birlikte makine öğrenmesi ve görüntü analizi yöntemlerini bir web uygulamasında bütünleştirdik.",
      en: "We built a multimodal decision support system that brings together clinical data, skin-lesion images, and epidemiological information. In this graduation project, which I led under TÜBİTAK 2209-A, my teammate and I integrated machine learning and image analysis methods into a single web application.",
      de: "Wir haben ein multimodales Entscheidungsunterstützungssystem entwickelt, das klinische Daten, Hautläsionsbilder und epidemiologische Informationen zusammenführt. In diesem Abschlussprojekt, das ich im Rahmen von TÜBİTAK 2209-A geleitet habe, haben meine Teamkollegin und ich Methoden des maschinellen Lernens und der Bildanalyse in einer Webanwendung integriert.",
    },
    short: {
      tr: "Klinik verileri, deri lezyonu görüntülerini ve epidemiyolojik bilgileri bir araya getiren çok modlu bir karar destek sistemi geliştirdik.",
      en: "We built a multimodal decision support system that brings together clinical data, skin-lesion images, and epidemiological information.",
      de: "Wir haben ein multimodales Entscheidungsunterstützungssystem entwickelt, das klinische Daten, Hautläsionsbilder und epidemiologische Informationen zusammenführt.",
    },
    period: { tr: "Kasım 2024 – 2026", en: "Nov 2024 – 2026", de: "Nov. 2024 – 2026" },
    role: { tr: "Proje Yürütücüsü", en: "Project Lead", de: "Projektleitung" },
    team: { tr: "Hayrunnisa Yılmaz", en: "Hayrunnisa Yılmaz", de: "Hayrunnisa Yılmaz" },
    advisor: {
      tr: "Dr. Öğr. Üyesi Fatma Akalın",
      en: "Asst. Prof. Fatma Akalın",
      de: "Dr. Fatma Akalın",
    },
    stack: ["Python", "NumPy", "Pandas", "scikit-learn", "YOLOv9", "OpenCV", "Flask", "Jinja2", "HTML & CSS", "Matplotlib", "Plotly"],
    keyStack: ["Python", "scikit-learn", "YOLOv9", "Flask"],
    cover: {
      src: "/images/work/mpox-decision-support/web-app-home.webp",
      width: 881,
      height: 752,
      alt: {
        tr: "Klinik karar destek sistemi web uygulamasının ana sayfası: klinik veri girişi, epidemiyolojik panel ve lezyon görüntü analizi modülleri.",
        en: "Home screen of the clinical decision support web app with clinical data, epidemiology dashboard, and lesion image analysis modules.",
        de: "Startseite der Web-App mit den Modulen klinische Daten, Epidemiologie-Dashboard und Läsionsbildanalyse.",
      },
    },
  },
  {
    slug: "cvd-image-filters",
    featured: true,
    category: "research",
    status: "research",
    title: {
      tr: "Renk görme farklılıkları için özgün görüntü işleme filtreleri",
      en: "Image processing filters for color vision deficiency",
      de: "Bildverarbeitungsfilter für Farbsehschwächen",
    },
    summary: {
      tr: "Yedi farklı renk görme tipine yönelik özgün görüntü işleme filtreleri tasarladım. Filtrelerin geliştirilmesi, uygulanması ve değerlendirilmesi süreçlerinde görev aldım. Araştırma bulguları, iki uluslararası hakemli dergide yayımlanan makalelere dönüştü.",
      en: "I designed original image processing filters for seven types of color vision deficiency and worked on developing, applying, and evaluating them. The findings became papers published in two international peer-reviewed journals.",
      de: "Ich habe eigene Bildverarbeitungsfilter für sieben Arten von Farbsehschwäche entworfen und an ihrer Entwicklung, Anwendung und Bewertung mitgearbeitet. Aus den Ergebnissen entstanden Artikel in zwei internationalen begutachteten Fachzeitschriften.",
    },
    short: {
      tr: "Yedi farklı renk görme tipine yönelik özgün görüntü işleme filtreleri tasarladım.",
      en: "I designed original image processing filters for seven types of color vision deficiency.",
      de: "Ich habe eigene Bildverarbeitungsfilter für sieben Arten von Farbsehschwäche entworfen.",
    },
    period: { tr: "2025", en: "2025", de: "2025" },
    role: {
      tr: "Özgün filtre geliştirme · Deneysel değerlendirme · Akademik yazım",
      en: "Original filter development · Experimental evaluation · Academic writing",
      de: "Entwicklung eigener Filter · Experimentelle Bewertung · Wissenschaftliches Schreiben",
    },
    advisor: {
      tr: "Dr. Öğr. Üyesi Fatma Akalın",
      en: "Asst. Prof. Fatma Akalın",
      de: "Dr. Fatma Akalın",
    },
    stack: ["Python", "OpenCV", "NumPy", "MobileNetV1", "MobileNetV2"],
    keyStack: ["Python", "OpenCV", "MobileNetV1", "MobileNetV2"],
    cover: {
      src: "/images/work/cvd-image-filters/ishihara-after.webp",
      width: 168,
      height: 170,
      alt: {
        tr: "Özgün filtrelerin Ishihara test plakası üzerindeki ara ve son çıktıları; 8 rakamı adım adım belirginleşiyor.",
        en: "Intermediate and final outputs of the filters on an Ishihara test plate; the number 8 becomes clearer step by step.",
        de: "Zwischen- und Endergebnisse der Filter auf einer Ishihara-Tafel; die Zahl 8 wird Schritt für Schritt deutlicher.",
      },
      credit: {
        tr: "Akalın, Özkan Aksoy, Top ve Kara, Symmetry 2025, Şekil 6 (CC BY 4.0)",
        en: "Akalın, Özkan Aksoy, Top & Kara, Symmetry 2025, Fig. 6 (CC BY 4.0)",
        de: "Akalın, Özkan Aksoy, Top & Kara, Symmetry 2025, Abb. 6 (CC BY 4.0)",
      },
    },
  },
  {
    slug: "electricmotor",
    featured: true,
    category: "web",
    status: "live",
    title: { tr: "ElectricMotor", en: "ElectricMotor", de: "ElectricMotor" },
    summary: {
      tr: "Birleşik Arap Emirlikleri'nin Sharjah şehrinde hizmet veren bağımsız bir Tesla servis merkezi için kurumsal web sitesini tasarladım ve geliştirdim. Markanın hizmetlerini tanıtan, müşterilerin servis hakkında bilgi almasını ve randevu talebi oluşturmasını kolaylaştıran web sitesini uçtan uca hazırlayarak yayına aldım.",
      en: "I designed and built the corporate website for an independent Tesla service center in Sharjah, United Arab Emirates. I prepared the site end to end and launched it: it presents the brand's services and makes it easy for customers to learn about the service and request an appointment.",
      de: "Ich habe die Unternehmenswebsite für ein unabhängiges Tesla-Servicezentrum in Sharjah (Vereinigte Arabische Emirate) gestaltet und entwickelt. Die Website, die die Leistungen der Marke vorstellt und Kunden Informationen und Terminanfragen erleichtert, habe ich von Anfang bis Ende umgesetzt und veröffentlicht.",
    },
    short: {
      tr: "Birleşik Arap Emirlikleri'nin Sharjah şehrinde hizmet veren bağımsız bir Tesla servis merkezi için kurumsal web sitesini tasarladım ve geliştirdim.",
      en: "I designed and built the corporate website for an independent Tesla service center in Sharjah, United Arab Emirates.",
      de: "Ich habe die Unternehmenswebsite für ein unabhängiges Tesla-Servicezentrum in Sharjah (Vereinigte Arabische Emirate) gestaltet und entwickelt.",
    },
    period: { tr: "Ağustos 2026", en: "August 2026", de: "August 2026" },
    role: {
      tr: "Tasarım · Frontend ve web geliştirme · Yayına alma",
      en: "Design · Frontend and web development · Launch",
      de: "Design · Frontend- und Webentwicklung · Launch",
    },
    stack: ["Next.js", "React", "TypeScript"],
    cover: {
      src: "/images/work/electricmotor/home-hero-hd.webp",
      width: 1901,
      height: 908,
      alt: {
        tr: "ElectricMotor ana sayfası: koyu zemin üzerinde kırmızı bir Tesla Roadster, hizmet sloganı ve randevu butonları.",
        en: "ElectricMotor home page: a red Tesla Roadster on a dark background with the service tagline and booking buttons.",
        de: "ElectricMotor-Startseite: ein roter Tesla Roadster auf dunklem Hintergrund mit Leistungsslogan und Termin-Buttons.",
      },
    },
    links: [{ label: { tr: "Canlı site", en: "Live site", de: "Live-Website" }, href: "https://electricmotor.ae/" }],
  },
  {
    slug: "dokar-zemin",
    featured: true,
    category: "web",
    status: "live",
    title: { tr: "Dokar Zemin", en: "Dokar Zemin", de: "Dokar Zemin" },
    summary: {
      tr: "Zemin iyileştirme ve temel mühendisliği alanında faaliyet gösteren Dokar Zemin için Türkçe ve İngilizce kurumsal web sitesini tasarladım, geliştirdim ve yayına aldım. Firmanın hizmetlerini, mühendislik projelerini ve saha deneyimini dijital ortamda tanıtan kapsamlı bir web platformu oluşturdum.",
      en: "I designed, built, and launched the Turkish and English corporate website for Dokar Zemin, a company working in ground improvement and foundation engineering. I created a comprehensive web platform that presents the company's services, engineering projects, and field experience online.",
      de: "Für Dokar Zemin, ein Unternehmen für Baugrundverbesserung und Grundbau, habe ich die türkisch- und englischsprachige Unternehmenswebsite gestaltet, entwickelt und veröffentlicht. Entstanden ist eine umfassende Webplattform, die Leistungen, Ingenieurprojekte und Praxiserfahrung des Unternehmens online vorstellt.",
    },
    short: {
      tr: "Zemin iyileştirme ve temel mühendisliği alanında faaliyet gösteren Dokar Zemin için Türkçe ve İngilizce kurumsal web sitesini tasarladım, geliştirdim ve yayına aldım.",
      en: "I designed, built, and launched the Turkish and English corporate website for Dokar Zemin, a company working in ground improvement and foundation engineering.",
      de: "Für Dokar Zemin, ein Unternehmen für Baugrundverbesserung und Grundbau, habe ich die türkisch- und englischsprachige Unternehmenswebsite gestaltet, entwickelt und veröffentlicht.",
    },
    period: { tr: "2026", en: "2026", de: "2026" },
    role: {
      tr: "Tasarım · Frontend ve web geliştirme · Yayına alma",
      en: "Design · Frontend and web development · Launch",
      de: "Design · Frontend- und Webentwicklung · Launch",
    },
    stack: ["Astro", "Tailwind CSS"],
    cover: {
      src: "/images/work/dokar-zemin/homepage.webp",
      width: 1896,
      height: 872,
      focus: "left",
      alt: {
        tr: "Dokar Zemin ana sayfa tasarımı: şantiyedeki fore kazık makineleri üzerinde \"Zemin İyileştirme Sistemleri\" başlığı.",
        en: "Dokar Zemin home page design: the headline \"Zemin İyileştirme Sistemleri\" (ground improvement systems) over piling rigs.",
        de: "Dokar-Zemin-Startseitendesign: die Überschrift \"Zemin İyileştirme Sistemleri\" (Baugrundverbesserung) über Bohrgeräten.",
      },
    },
    links: [{ label: { tr: "Canlı site", en: "Live site", de: "Live-Website" }, href: "https://dokarzemin.com.tr/" }],
  },
  {
    slug: "teknofest-blood-cell",
    category: "research",
    status: "competition",
    title: {
      tr: "Kan hücresi görüntülerinden lösemi tespiti — TEKNOFEST 2025",
      en: "Leukemia detection from blood cell images — TEKNOFEST 2025",
      de: "Leukämieerkennung aus Blutzellbildern — TEKNOFEST 2025",
    },
    summary: {
      tr: "Akut Lenfoblastik Lösemi (ALL) tespitine yönelik, görüntü işleme ve yapay zekâ destekli bir klinik karar destek sistemi üzerine çalıştık. SAU InWo takımıyla TEKNOFEST 2025 İnsanlık Yararına Teknoloji Yarışması'nın Sağlık Teknolojileri kategorisinde yarı finale kaldık.",
      en: "We worked on an image processing and AI-assisted clinical decision support system for detecting Acute Lymphoblastic Leukemia (ALL). With team SAU InWo we reached the semi-finals of the TEKNOFEST 2025 Technology for the Benefit of Humanity competition in the Health Technologies category.",
      de: "Wir haben an einem bildverarbeitungs- und KI-gestützten klinischen Entscheidungsunterstützungssystem zur Erkennung akuter lymphatischer Leukämie (ALL) gearbeitet. Mit dem Team SAU InWo erreichten wir beim TEKNOFEST-2025-Wettbewerb „Technologie zum Wohl der Menschheit“ in der Kategorie Gesundheitstechnologien das Halbfinale.",
    },
    period: { tr: "Mart – Ağustos 2025", en: "Mar – Aug 2025", de: "März – Aug. 2025" },
    role: {
      tr: "Takım Kaptanı · Görüntü işleme ve filtre geliştirme",
      en: "Team Captain · Image processing and filter development",
      de: "Teamkapitänin · Bildverarbeitung und Filterentwicklung",
    },
    team: {
      tr: "Esma Kara, Hayrunnisa Yılmaz",
      en: "Esma Kara, Hayrunnisa Yılmaz",
      de: "Esma Kara, Hayrunnisa Yılmaz",
    },
    advisor: {
      tr: "Dr. Öğr. Üyesi Fatma Akalın",
      en: "Asst. Prof. Fatma Akalın",
      de: "Dr. Fatma Akalın",
    },
    stack: ["Python", "OpenCV", "NumPy", "SciPy", "YOLOv9", "Flask"],
    cover: {
      src: "/images/work/teknofest-blood-cell/inwo-logo.webp",
      width: 442,
      height: 276,
      fit: "contain",
      alt: {
        tr: "SAU InWo takım logosu: kollarıyla birbirine bağlanan dört figür ve üstte \"SAU InWo\" yazılı fiyonk.",
        en: "SAU InWo team logo: four figures linked by their arms under a bow reading \"SAU InWo\".",
        de: "Logo des Teams SAU InWo: vier über die Arme verbundene Figuren unter einer Schleife mit der Aufschrift „SAU InWo“.",
      },
    },
  },
];

export const archive: ArchiveProject[] = [
  {
    title: {
      tr: "Pediatri Asistan Nöbet Yönetim Sistemi",
      en: "Pediatric Resident Duty Management System",
      de: "Dienstplansystem für pädiatrische Assistenzärzte",
    },
    summary: {
      tr: "Pediatri asistanlarının nöbet, randevu ve görüşme süreçlerinin yönetilmesine yönelik bir web uygulaması. İş kurallarına uygun ilişkisel veritabanı tasarımı, rol bazlı erişim kontrolü, yönetim paneli ve takvim tabanlı nöbet takibi geliştirildi.",
      en: "A web application for managing pediatric residents' duty shifts, appointments, and meetings. It includes a relational database designed around business rules, role-based access control, an admin panel, and calendar-based duty tracking.",
      de: "Eine Webanwendung zur Verwaltung von Diensten, Terminen und Gesprächen pädiatrischer Assistenzärzte. Entwickelt wurden eine relationale Datenbank nach Geschäftsregeln, rollenbasierte Zugriffskontrolle, ein Admin-Bereich und eine kalenderbasierte Dienstverfolgung.",
    },
    stack: ["ASP.NET MVC", "Entity Framework", "C#", "MSSQL"],
    image: {
      src: "/images/archive/pediatric-duty-er.webp",
      width: 1196,
      height: 776,
      alt: {
        tr: "Pediatri yönetim sisteminin veritabanı diyagramı: Asistan, Bölüm, Öğretim Üyesi, Nöbet, Randevu, Görüşme, Admin ve Acil Durum tabloları.",
        en: "Database diagram of the pediatric management system: Resident, Department, Faculty, Duty, Appointment, Meeting, Admin, and Emergency tables.",
        de: "Datenbankdiagramm des Pädiatrie-Systems: Tabellen für Assistenzärzte, Abteilungen, Lehrkräfte, Dienste, Termine, Gespräche, Admin und Notfälle.",
      },
    },
  },
  {
    title: {
      tr: "Otonom Araç Simülasyonu",
      en: "Autonomous Vehicle Simulation",
      de: "Simulation eines autonomen Fahrzeugs",
    },
    summary: {
      tr: "Unity ortamında, şehir içi trafik koşullarında otonom araçların rota planlamasına yönelik bir simülasyon geliştirdik. Greedy, Uniform Cost Search ve A* algoritmalarını karşılaştırarak trafik ışıkları, yayalar, araç sensörleri ve farklı yol koşullarını simülasyona entegre ettik.",
      en: "We built a Unity simulation for route planning of autonomous vehicles in city traffic. Comparing the Greedy, Uniform Cost Search, and A* algorithms, we integrated traffic lights, pedestrians, vehicle sensors, and different road conditions into the simulation.",
      de: "In Unity haben wir eine Simulation zur Routenplanung autonomer Fahrzeuge im Stadtverkehr entwickelt. Im Vergleich der Algorithmen Greedy, Uniform Cost Search und A* haben wir Ampeln, Fußgänger, Fahrzeugsensoren und unterschiedliche Straßenbedingungen in die Simulation integriert.",
    },
    role: { tr: "Veri ve Optimizasyon Yöneticisi", en: "Data and Optimization Manager", de: "Verantwortlich für Daten und Optimierung" },
    team: { tr: "20 kişi", en: "20 people", de: "20 Personen" },
    stack: ["Unity", "C#", "A*", "UCS", "Greedy"],
    image: {
      src: "/images/archive/unity-autonomous-vehicle.webp",
      width: 866,
      height: 420,
      alt: {
        tr: "Unity simülasyonunda düşük poligonlu bir şehirde, yaya geçidine yaklaşan kırmızı otonom araç.",
        en: "A red autonomous car approaching a crosswalk in a low-poly city in the Unity simulation.",
        de: "Ein rotes autonomes Auto nähert sich in der Unity-Simulation einem Zebrastreifen in einer Low-Poly-Stadt.",
      },
    },
  },
  {
    title: {
      tr: "İnternet Reklamları Veri Analizi",
      en: "Internet Advertisements Data Analysis",
      de: "Datenanalyse von Internetwerbung",
    },
    summary: {
      tr: "UCI Internet Advertisements veri seti üzerinde veri ön işleme, eksik değer analizi, korelasyon analizi ve istatistiksel hipotez testleri gerçekleştirdik. Veri dağılımlarını farklı görselleştirme yöntemleriyle değerlendirdik.",
      en: "On the UCI Internet Advertisements dataset we carried out data preprocessing, missing value analysis, correlation analysis, and statistical hypothesis tests, and examined the data distributions with different visualization methods.",
      de: "Am UCI-Datensatz Internet Advertisements haben wir Datenvorverarbeitung, Analyse fehlender Werte, Korrelationsanalyse und statistische Hypothesentests durchgeführt und die Datenverteilungen mit verschiedenen Visualisierungen untersucht.",
    },
    teammate: { tr: "Esma Kara", en: "Esma Kara", de: "Esma Kara" },
    stack: ["Python", "Pandas", "NumPy", "SciPy", "Statsmodels", "Seaborn"],
    image: {
      src: "/images/archive/internet-ads-correlation.webp",
      width: 776,
      height: 680,
      alt: {
        tr: "Yükseklik, genişlik, oran, local ve reklam durumu sütunları arasındaki korelasyon matrisi; en güçlü ilişki genişlik ile reklam durumu arasında (0,57).",
        en: "Correlation matrix of height, width, ratio, local, and ad status; the strongest relation is between width and ad status (0.57).",
        de: "Korrelationsmatrix von Höhe, Breite, Verhältnis, local und Werbestatus; der stärkste Zusammenhang besteht zwischen Breite und Werbestatus (0,57).",
      },
    },
  },
  {
    title: {
      tr: "Veri Madenciliği ile Gayrimenkul Analizi",
      en: "Real Estate Analysis with Data Mining",
      de: "Immobilienanalyse mit Data Mining",
    },
    summary: {
      tr: "Hepsiemlak üzerinden elde edilen 2.180 gayrimenkul ilanını veri temizleme, özellik mühendisliği ve keşifçi veri analizi yöntemleriyle işledik. Konut tipi sınıflandırması ve fiyat tahmini için farklı makine öğrenmesi modelleri geliştirdik ve karşılaştırdık.",
      en: "We processed 2,180 property listings from Hepsiemlak with data cleaning, feature engineering, and exploratory data analysis, then developed and compared different machine learning models for property type classification and price prediction.",
      de: "Wir haben 2.180 Immobilienanzeigen von Hepsiemlak mit Datenbereinigung, Feature Engineering und explorativer Datenanalyse aufbereitet und verschiedene Modelle des maschinellen Lernens für die Klassifikation des Immobilientyps und die Preisvorhersage entwickelt und verglichen.",
    },
    role: { tr: "Takım Lideri", en: "Team Lead", de: "Teamleitung" },
    team: { tr: "10 kişi", en: "10 people", de: "10 Personen" },
    stack: ["Python", "Pandas", "scikit-learn", "XGBoost", "LightGBM", "Matplotlib", "Seaborn"],
    image: {
      src: "/images/archive/real-estate-distance.webp",
      width: 580,
      height: 497,
      alt: {
        tr: "Sakarya merkezine uzaklığa göre fiyat kategorisi dağılımı: 0-5, 5-10, 10-20 ve 20+ km gruplarında düşük, orta ve yüksek fiyatlı ilan sayıları.",
        en: "Price category distribution by distance to Sakarya city center: low, medium, and high-priced listings in the 0-5, 5-10, 10-20, and 20+ km groups.",
        de: "Verteilung der Preiskategorien nach Entfernung zum Zentrum von Sakarya: niedrige, mittlere und hohe Preise in den Gruppen 0-5, 5-10, 10-20 und 20+ km.",
      },
    },
    link: {
      label: { tr: "GitHub deposu", en: "GitHub repository", de: "GitHub-Repository" },
      href: "https://github.com/diilaraa/MachineLearningAlgorithms_wOpenSourceData",
    },
  },
  {
    title: {
      tr: "Savorista — Restoran Yönetim Sistemi",
      en: "Savorista — Restaurant Management System",
      de: "Savorista — Restaurant-Verwaltungssystem",
    },
    summary: {
      tr: "Bir restoranın müşteri, rezervasyon, sipariş, menü, ödeme ve personel süreçlerine yönelik ilişkisel veritabanı ve masaüstü uygulaması. İş kurallarına dayalı veritabanı tasarımı, SQL sorguları, stored procedure ve trigger yapıları ile C# WinForms tabanlı kullanıcı arayüzü geliştirildi.",
      en: "A relational database and desktop application for a restaurant's customer, reservation, order, menu, payment, and staff processes. It includes a database designed around business rules, SQL queries, stored procedures and triggers, and a C# WinForms user interface.",
      de: "Eine relationale Datenbank und Desktop-Anwendung für Kunden, Reservierungen, Bestellungen, Menü, Zahlungen und Personal eines Restaurants. Entwickelt wurden ein Datenbankdesign nach Geschäftsregeln, SQL-Abfragen, Stored Procedures und Trigger sowie eine Benutzeroberfläche mit C# WinForms.",
    },
    stack: ["MSSQL", "T-SQL", "C#", ".NET", "WinForms", "ADO.NET"],
    link: {
      label: { tr: "GitHub deposu", en: "GitHub repository", de: "GitHub-Repository" },
      href: "https://github.com/diilaraa/Restaurant-Database",
    },
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
