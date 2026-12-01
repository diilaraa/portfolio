import type { Publication } from "./types";

/** Verified against Crossref and the publisher pages (October 2026). Summaries are Dilara's own wording. */
export const publications: Publication[] = [
  {
    id: "symmetry-2025",
    title: "Improved Filter Designs Using Image Processing Techniques for Color Vision Deficiency (CVD) Types",
    authors: ["Fatma Akalın", "Nilgün Özkan Aksoy", "Dilara Top", "Esma Kara"],
    journal: "Symmetry",
    details: "17(7), 1046",
    date: { tr: "2 Temmuz 2025", en: "2 July 2025", de: "2. Juli 2025" },
    doi: "10.3390/sym17071046",
    summary: {
      tr: "Bu çalışmada, renk görme farklılıkları yaşayan bireylerin dijital görüntüleri daha kolay algılayabilmesi amacıyla birbirini tamamlayan beş aşamalı özgün bir görüntü işleme filtresi geliştirdik. Orijinal ve filtrelenmiş görüntülerin simülasyon çıktılarını MobileNetV1 mimarisiyle değerlendirdik. Elde edilen sonuçlar, geliştirilen hibrit filtrenin sınıflandırma performansını önemli ölçüde artırdığını gösterdi.",
      en: "In this study we developed an original five-stage image processing filter, with stages that complement each other, to help people with color vision deficiency perceive digital images more easily. We evaluated the simulation outputs of the original and filtered images with the MobileNetV1 architecture. The results showed that the hybrid filter significantly improved classification performance.",
      de: "In dieser Studie haben wir einen eigenen fünfstufigen Bildverarbeitungsfilter mit aufeinander aufbauenden Stufen entwickelt, damit Menschen mit Farbsehschwächen digitale Bilder leichter wahrnehmen können. Die Simulationsergebnisse der Original- und gefilterten Bilder haben wir mit der MobileNetV1-Architektur bewertet. Die Ergebnisse zeigten, dass der hybride Filter die Klassifikationsleistung deutlich steigerte.",
    },
  },
  {
    id: "cpe-2025",
    title: "Proposed Image Processing Filters to Improve Digital Image Perception for Color Blindness Types",
    authors: ["Fatma Akalın", "Dilara Top"],
    journal: "Concurrency and Computation: Practice and Experience",
    details: "37(18–20), e70194",
    date: { tr: "9 Temmuz 2025", en: "9 July 2025", de: "9. Juli 2025" },
    doi: "10.1002/cpe.70194",
    summary: {
      tr: "Bu çalışmada, renk görme farklılıkları yaşayan bireylerin dijital görüntüleri algılamasını kolaylaştırmak amacıyla üç aşamalı özgün bir görüntü işleme filtresi geliştirdik. Ishihara test plakalarına uygulanan filtrelerin etkinliğini, orijinal ve filtrelenmiş görüntülerin simülasyon çıktıları üzerinde MobileNetV2 mimarisiyle değerlendirdik. Geliştirilen yöntem, yedi farklı renk görme tipinin tamamında sınıflandırma performansında iyileşme sağladı.",
      en: "In this study we developed an original three-stage image processing filter to make digital images easier to perceive for people with color vision deficiency. We applied the filters to Ishihara test plates and evaluated their effectiveness with the MobileNetV2 architecture on the simulation outputs of the original and filtered images. The method improved classification performance for all seven types of color vision deficiency.",
      de: "In dieser Studie haben wir einen eigenen dreistufigen Bildverarbeitungsfilter entwickelt, der Menschen mit Farbsehschwächen die Wahrnehmung digitaler Bilder erleichtert. Die Wirksamkeit der auf Ishihara-Tafeln angewendeten Filter haben wir mit der MobileNetV2-Architektur an den Simulationsergebnissen der Original- und gefilterten Bilder bewertet. Die Methode verbesserte die Klassifikationsleistung bei allen sieben Arten von Farbsehschwäche.",
    },
  },
];
