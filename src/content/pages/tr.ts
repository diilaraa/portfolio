/** Copy for the inner pages, Turkish (default). en.ts and de.ts must match this shape. */
export const trPages = {
  work: {
    title: "Çalışmalar",
    description: "Araştırma projeleri ve gerçek işletmeler için yayına alınmış web siteleri.",
    intro:
      "Aşağıda araştırma, ürün geliştirme ve web projelerinde yer aldığım çalışmaları ve bu süreçlerdeki katkılarımı inceleyebilirsiniz.",
    archiveTitle: "Arşiv",
    archiveIntro: "Üniversite eğitimim boyunca yazılım geliştirme, veri analizi, veritabanı tasarımı ve yapay zekâ alanlarında gerçekleştirdiğim bireysel ve ekip çalışmaları.",
    teammate: "Ekip arkadaşı",
  },
  caseStudy: {
    back: "Tüm çalışmalar",
    contents: "İçindekiler",
    role: "Rol",
    team: "Ekip",
    advisor: "Akademik Danışman",
    period: "Dönem",
    stack: "Teknolojiler",
    status: "Durum",
    links: "Bağlantılar",
    researchNotice:
      "Bu bir araştırma prototipidir; klinik olarak doğrulanmış bir teşhis aracı değildir ve tıbbi karar yerine geçmez.",
    inProgressNotice: "Bu proje devam ediyor; sayfa tasarım ve geliştirme ilerledikçe güncellenecek.",
    lastUpdated: "Son güncelleme",
  },
  research: {
    title: "Araştırma ve yayınlar",
    description: "Renk görme farklılıkları için görüntü işleme filtreleri üzerine iki uluslararası hakemli dergi yayını.",
    intro:
      "Görüntü işleme, yapay zekâ ve makine öğrenmesi alanlarında yürüttüğüm araştırmalar ve uluslararası hakemli dergilerde yayımlanan akademik çalışmalarım.",
    readPaper: "Makaleyi oku",
    authors: "Yazarlar",
  },
  experience: {
    title: "Deneyim",
    description: "Logo Yazılım, Mikro Yazılım ve Münih'teki muhasebe ofisi deneyimleri.",
    toolsTech: "Teknolojiler ve araçlar",
    toolsMethods: "Yöntemler ve çalışma alanları",
  },
  about: {
    title: "Hakkımda",
    description: "Dilara Top: eğitim, deneyim, yetkinlikler ve diller.",
    lead: "İş ihtiyaçlarını analiz etmeye ve teknolojiyle çözüme dönüştürmeye odaklanan bir Bilişim Sistemleri Mühendisiyim.",
    story: [
      "Lise eğitimimi Almanya'da tamamladım. Bu dönemde Münih'te bir muhasebe ofisinde çalışarak finansal veriler ve işletmelerin iş süreçleri konusunda deneyim kazandım.",
      "Sakarya Üniversitesi Bilişim Sistemleri Mühendisliği bölümünden 3,56/4,00 genel not ortalamasıyla mezun oldum. Üniversite eğitimim boyunca yazılım geliştirme, veri analizi, görüntü işleme ve yapay zekâ alanlarında çeşitli projeler gerçekleştirdim. Akademik çalışmalarım kapsamında iki uluslararası hakemli makalenin ortak yazarı oldum ve TÜBİTAK 2209-A destekli bir araştırma projesinin yürütücülüğünü üstlendim.",
      "Logo Yazılım ve Mikro Yazılım'daki stajlarımda yazılım geliştirme, iş analizi ve ürün yönetimi alanlarında deneyim kazandım. Bunun yanı sıra farklı sektörlerde faaliyet gösteren firmalar için kurumsal web projelerinin tasarım, geliştirme ve yayına alma süreçlerini yürüttüm.",
      "Kariyerimi iş analizi ve ürün yönetimi alanlarında geliştirmeyi hedefliyorum. Teknik bilgi birikimimi analitik düşünme, problem çözme ve kullanıcı ihtiyaçlarını anlama becerilerimle birleştirerek iş süreçlerine değer katan teknolojik çözümler geliştirmeye odaklanıyorum.",
    ],
    educationTitle: "Eğitim",
    languagesTitle: "Diller",
    skillsTitle: "Yetkinlikler",
  },
  contact: {
    title: "İletişim",
    description: "Dilara Top ile iletişime geçin: e-posta, LinkedIn, GitHub ve CV.",
    lead: "İş analizi, ürün ve yazılım rolleri ya da freelance web projeleri için yazabilirsiniz.",
    email: "E-posta",
    location: "Konum",
    cv: "CV",
  },
  notFound: {
    title: "Sayfa bulunamadı",
    body: "Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir.",
    home: "Ana sayfaya dön",
  },
};

export type PagesCopy = typeof trPages;
