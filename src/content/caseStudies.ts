import type { Localized } from "./types";

/**
 * Long-form case studies. Every number is taken from its source (thesis tables, the Symmetry
 * paper, or Dilara's confirmation) — see docs/PLAN.md §6 before editing any metric.
 */

type Img = { src: string; width: number; height: number; alt: Localized; caption?: Localized };

export type Block =
  | { type: "p"; text: Localized }
  | { type: "list"; items: Localized<string[]> }
  | { type: "metrics"; items: { value: string | Localized; label: Localized }[]; note?: Localized }
  | { type: "table"; caption: Localized; head: Localized<string[]>; rows: { label: Localized; values: string[]; highlight?: boolean }[] }
  | { type: "image"; image: Img }
  | { type: "steps"; title?: Localized; items: { src: string; width: number; height: number; label: Localized }[]; caption?: Localized }
  | { type: "callout"; text: Localized }
  /** Cards for the published papers (from publications.ts). */
  | { type: "publications" };

export type CaseSection = { id: string; title: Localized; blocks: Block[] };

export type CaseStudy = {
  slug: string;
  /** Shown as "last updated" for work that is still in progress. */
  updated?: Localized;
  sections: CaseSection[];
};

const L = (tr: string, en: string, de: string): Localized => ({ tr, en, de });
const LL = (tr: string[], en: string[], de: string[]): Localized<string[]> => ({ tr, en, de });

const mpoxImg = (file: string, width: number, height: number, alt: Localized, caption?: Localized): Img => ({
  src: `/images/work/mpox-decision-support/${file}`,
  width,
  height,
  alt,
  caption,
});

const plate = (file: string, width: number, height: number, label: Localized) => ({
  src: `/images/work/cvd-image-filters/${file}.webp`,
  width,
  height,
  label,
});

export const caseStudies: CaseStudy[] = [
  /* ───────────────────────────── Mpox ───────────────────────────── */
  {
    slug: "mpox-decision-support",
    sections: [
      {
        id: "problem",
        title: L("Problem", "Problem", "Problem"),
        blocks: [
          {
            type: "p",
            text: L(
              "Maymun çiçeği (mpox) lezyonları; su çiçeği, kızamık ve inek çiçeği gibi hastalıklarla yüksek morfolojik benzerlik gösterir. Bu nedenle yalnızca görsel değerlendirmeye dayalı ön tanı zordur; PCR testine erişimin sınırlı olduğu bölgelerde bu daha da önemli hale gelir.",
              "Mpox lesions look very similar to those of chickenpox, measles, and cowpox, which makes a preliminary assessment based on visual inspection alone difficult, especially where access to PCR testing is limited.",
              "Mpox-Läsionen ähneln morphologisch stark denen von Windpocken, Masern und Kuhpocken. Eine Ersteinschätzung allein nach Augenschein ist daher schwierig – besonders dort, wo PCR-Tests nur begrenzt verfügbar sind.",
            ),
          },
          {
            type: "p",
            text: L(
              "Literatürdeki çalışmaların çoğu ya yalnızca görüntüye ya da yalnızca klinik semptomlara dayanıyor. Gerçek klinik kararlar ise birden fazla bilgi kaynağını birlikte değerlendirmeyi gerektirir.",
              "Most studies in the literature rely on images only or on clinical symptoms only, while real clinical decisions combine several sources of information.",
              "Die meisten Studien stützen sich entweder nur auf Bilder oder nur auf klinische Symptome, während echte klinische Entscheidungen mehrere Informationsquellen verbinden.",
            ),
          },
        ],
      },
      {
        id: "approach",
        title: L("Yaklaşım", "Approach", "Ansatz"),
        blocks: [
          {
            type: "p",
            text: L(
              "Klinik veriyi, deri lezyonu görüntülerini ve epidemiyolojik veriyi tek bir web platformunda birleştiren, üç modüllü bir karar destek sistemi tasarladık:",
              "We designed a three-module decision support system that brings clinical data, skin-lesion images, and epidemiological data into one web platform:",
              "Wir haben ein Entscheidungsunterstützungssystem mit drei Modulen entworfen, das klinische Daten, Hautläsionsbilder und epidemiologische Daten in einer Webplattform zusammenführt:",
            ),
          },
          {
            type: "list",
            items: LL(
              [
                "Klinik veri tahmin modülü: semptomlardan risk değerlendirmesi yapan topluluk (ensemble) makine öğrenmesi modelleri.",
                "Görüntü analizi modülü: özgün bir görüntü işleme filtresi ve 5 katlı YOLOv9 modeli ile altı sınıflı lezyon sınıflandırması.",
                "Epidemiyoloji paneli: 65.000'i aşkın kayıt içeren zaman serisi verisini ülke ve zaman bazında gösteren interaktif grafikler.",
              ],
              [
                "Clinical prediction module: ensemble machine learning models that assess risk from symptoms.",
                "Image analysis module: an original image processing filter and a 5-fold YOLOv9 model for six-class lesion classification.",
                "Epidemiology dashboard: interactive charts over time-series data with more than 65,000 records, by country and over time.",
              ],
              [
                "Klinisches Vorhersagemodul: Ensemble-Modelle des maschinellen Lernens, die das Risiko anhand von Symptomen einschätzen.",
                "Bildanalysemodul: ein eigener Bildverarbeitungsfilter und ein 5-fach YOLOv9-Modell für die Klassifikation in sechs Klassen.",
                "Epidemiologie-Dashboard: interaktive Diagramme über Zeitreihendaten mit mehr als 65.000 Einträgen, nach Land und Zeit.",
              ],
            ),
          },
        ],
      },
      {
        id: "clinical",
        title: L("Klinik veri tahmin modülü", "Clinical prediction module", "Klinisches Vorhersagemodul"),
        blocks: [
          {
            type: "p",
            text: L(
              "Klinik analiz modülünde, farklı kaynaklardan elde edilen iki veri seti üzerinde çalıştık. Veri setleri üzerinde keşifçi veri analizi (EDA) yapıldı ve veriler temizlendi.",
              "In the clinical analysis module we worked with two datasets from different sources. We ran exploratory data analysis (EDA) on the datasets and cleaned the data.",
              "Im klinischen Analysemodul haben wir mit zwei Datensätzen aus verschiedenen Quellen gearbeitet. Auf den Datensätzen haben wir eine explorative Datenanalyse (EDA) durchgeführt und die Daten bereinigt.",
            ),
          },
          {
            type: "p",
            text: L(
              "İki veri seti için farklı topluluk öğrenmesi yaklaşımları geliştirdik:",
              "We developed a different ensemble learning approach for each dataset:",
              "Für die beiden Datensätze haben wir unterschiedliche Ensemble-Ansätze entwickelt:",
            ),
          },
          {
            type: "list",
            items: LL(
              [
                "Stacking Ensemble: SVM ve Random Forest modellerinin çıktıları, Gradient Boosting meta-öğrenicisiyle birleştirildi. Stacking modeli 0,79 F1 skoruna ulaştı.",
                "Weighted Voting Classifier: SVM, Lojistik Regresyon, CatBoost, XGBoost, Naive Bayes ve Random Forest modelleri ağırlıklı oylama yöntemiyle bir araya getirildi. Weighted Voting modeli 0,64 karar eşiğiyle 0,91 F1 skoruna ulaştı. Voting modeli hasta sınıfında 0,90 recall değeri elde etti.",
              ],
              [
                "Stacking Ensemble: the outputs of SVM and Random Forest models were combined by a Gradient Boosting meta-learner. The stacking model reached an F1 score of 0.79.",
                "Weighted Voting Classifier: SVM, Logistic Regression, CatBoost, XGBoost, Naive Bayes, and Random Forest models were combined by weighted voting. With a 0.64 decision threshold, the weighted voting model reached an F1 score of 0.91. The voting model achieved a recall of 0.90 for the patient class.",
              ],
              [
                "Stacking Ensemble: Die Ausgaben von SVM- und Random-Forest-Modellen wurden durch einen Gradient-Boosting-Meta-Learner kombiniert. Das Stacking-Modell erreichte einen F1-Wert von 0,79.",
                "Weighted Voting Classifier: SVM, logistische Regression, CatBoost, XGBoost, Naive Bayes und Random Forest wurden per gewichteter Abstimmung zusammengeführt. Das Weighted-Voting-Modell erreichte mit einem Entscheidungsschwellenwert von 0,64 einen F1-Wert von 0,91. Das Voting-Modell erzielte für die Klasse „erkrankt“ einen Recall von 0,90.",
              ],
            ),
          },
          {
            type: "image",
            image: mpoxImg(
              "clinical-module.webp",
              1141,
              605,
              L(
                "Klinik analiz modülü: lezyon odaklı ve sistemik risk odaklı iki modül, semptom seçim listeleri.",
                "Clinical analysis module with a lesion-focused and a systemic-risk module and symptom checklists.",
                "Klinisches Analysemodul mit einem läsionsbezogenen und einem systemischen Risikomodul sowie Symptomlisten.",
              ),
              L("Klinik analiz modülü", "Clinical analysis module", "Klinisches Analysemodul"),
            ),
          },
        ],
      },
      {
        id: "image-analysis",
        title: L("Görüntü analizi modülü", "Image analysis module", "Bildanalysemodul"),
        blocks: [
          {
            type: "list",
            items: LL(
              [
                "İki farklı kaynaktan elde edilen deri lezyonu görüntülerini bir araya getirerek altı sınıflı bir veri seti oluşturduk: Monkeypox, Healthy, Cowpox, Chickenpox, HFMD ve Measles.",
                "Veri setini beş katlı çapraz doğrulama yaklaşımına göre düzenledik.",
                "Görüntülerde önceden tanımlanmış lezyon sınırları bulunmadığından, her görüntüyü bütünüyle kapsayan bir sınırlayıcı kutuyla etiketledik.",
                "Böylece modelin performansını görüntü düzeyinde precision, recall ve F1 metrikleriyle değerlendirdik.",
              ],
              [
                "We combined skin-lesion images from two different sources into a six-class dataset: Monkeypox, Healthy, Cowpox, Chickenpox, HFMD, and Measles.",
                "We organized the dataset for five-fold cross-validation.",
                "Since the images had no predefined lesion boundaries, we labeled each image with a bounding box covering the whole image.",
                "This let us evaluate the model at image level with precision, recall, and F1.",
              ],
              [
                "Wir haben Hautläsionsbilder aus zwei Quellen zu einem Datensatz mit sechs Klassen zusammengeführt: Monkeypox, Healthy, Cowpox, Chickenpox, HFMD und Measles.",
                "Den Datensatz haben wir für eine fünffache Kreuzvalidierung aufbereitet.",
                "Da die Bilder keine vordefinierten Läsionsgrenzen hatten, haben wir jedes Bild mit einer Bounding Box über das gesamte Bild annotiert.",
                "So haben wir das Modell auf Bildebene mit Precision, Recall und F1 bewertet.",
              ],
            ),
          },
        ],
      },
      {
        id: "filter",
        title: L("Görüntü işleme filtresi", "Image processing filter", "Bildverarbeitungsfilter"),
        blocks: [
          {
            type: "list",
            items: LL(
              [
                "Lezyon görüntülerindeki ayırt edici özellikleri belirginleştirmek amacıyla özgün bir görüntü işleme filtresi geliştirdik.",
                "Model eğitiminden ve tahmin aşamasından önce görüntülere uygulanan bu filtreyi farklı model yapılandırmalarıyla karşılaştırarak katkısını değerlendirdik.",
              ],
              [
                "We developed an original image processing filter to bring out the distinguishing features in lesion images.",
                "The filter is applied before training and before prediction; we assessed its contribution by comparing different model configurations.",
              ],
              [
                "Wir haben einen eigenen Bildverarbeitungsfilter entwickelt, der die unterscheidenden Merkmale in Läsionsbildern hervorhebt.",
                "Der Filter wird vor dem Training und vor der Vorhersage angewendet; seinen Beitrag haben wir durch den Vergleich verschiedener Modellkonfigurationen bewertet.",
              ],
            ),
          },
          {
            type: "image",
            image: mpoxImg(
              "filter-pipeline.webp",
              1851,
              679,
              L(
                "Özgün filtrenin adımları: orijinal görüntü, BGR'den Lab renk uzayına dönüşüm ve L kanalının ayrılması, db1 dalgacığıyla 2B ayrık dalgacık dönüşümü (LL, LH, HL, HH), LH, HL ve HH bileşenlerinin IDWT ile sentezlenerek keskinleştirilmesi, adaptif histogram eşitleme ve L kanalının renk kanallarıyla birleştirilmesiyle iyileştirilmiş görüntü.",
                "Steps of the original filter: original image, BGR to Lab conversion and isolation of the L channel, a 2D discrete wavelet transform with db1 (LL, LH, HL, HH), sharpening by synthesizing the LH, HL, and HH components with IDWT, adaptive histogram equalization, and the enhanced image after merging the L channel with the color channels.",
                "Schritte des eigenen Filters: Originalbild, Umwandlung von BGR nach Lab und Isolierung des L-Kanals, 2D-Wavelet-Transformation mit db1 (LL, LH, HL, HH), Schärfung durch Synthese der Komponenten LH, HL und HH per IDWT, adaptiver Histogrammausgleich und das verbesserte Bild nach Zusammenführung des L-Kanals mit den Farbkanälen.",
              ),
              L("Özgün görüntü işleme filtresinin adımları", "Steps of the original image processing filter", "Schritte des eigenen Bildverarbeitungsfilters"),
            ),
          },
        ],
      },
      {
        id: "training",
        title: L("Model eğitimi ve optimizasyon", "Model training and optimization", "Modelltraining und Optimierung"),
        blocks: [
          {
            type: "list",
            items: LL(
              [
                "YOLOv9 modelini beş katlı çapraz doğrulama kapsamında beş ayrı model olarak eğittik.",
                "Eğitim sürecinde AdamW ve MuSGD optimizasyon algoritmalarını karşılaştırdık.",
                "En iyi sonucu MuSGD ile gerçekleştirilen eğitim ve ardından uygulanan ince ayar aşamasında elde ettik.",
              ],
              [
                "We trained YOLOv9 as five separate models within five-fold cross-validation.",
                "During training we compared the AdamW and MuSGD optimizers.",
                "The best result came from training with MuSGD followed by a fine-tuning stage.",
              ],
              [
                "Wir haben YOLOv9 im Rahmen der fünffachen Kreuzvalidierung als fünf separate Modelle trainiert.",
                "Beim Training haben wir die Optimierer AdamW und MuSGD verglichen.",
                "Das beste Ergebnis lieferte das Training mit MuSGD und die anschließende Feinabstimmung.",
              ],
            ),
          },
        ],
      },
      {
        id: "evaluation",
        title: L("Model değerlendirmesi", "Model evaluation", "Modellbewertung"),
        blocks: [
          {
            type: "table",
            caption: L(
              "Görüntü modülü: altı sınıf, 5 katlı çapraz doğrulama ortalamaları",
              "Image module: six classes, 5-fold cross-validation averages",
              "Bildmodul: sechs Klassen, Mittelwerte der 5-fachen Kreuzvalidierung",
            ),
            head: LL(["Yapılandırma", "Precision", "Recall", "F1"], ["Configuration", "Precision", "Recall", "F1"], ["Konfiguration", "Precision", "Recall", "F1"]),
            rows: [
              { label: L("Orijinal veri (AdamW)", "Original data (AdamW)", "Originaldaten (AdamW)"), values: ["0.7914", "0.7445", "0.7666"] },
              { label: L("Özgün filtre (AdamW)", "Original filter (AdamW)", "Eigener Filter (AdamW)"), values: ["0.8523", "0.8636", "0.8548"] },
              { label: L("Özgün filtre (MuSGD)", "Original filter (MuSGD)", "Eigener Filter (MuSGD)"), values: ["0.8611", "0.8916", "0.8753"] },
              { label: L("Özgün filtre + MuSGD + ince ayar", "Original filter + MuSGD + fine-tuning", "Eigener Filter + MuSGD + Feinabstimmung"), values: ["0.9195", "0.8823", "0.8999"], highlight: true },
            ],
          },
          {
            type: "metrics",
            items: [
              { value: "0.9086", label: L("Monkeypox sınıfı F1", "Monkeypox class F1", "F1 Klasse Monkeypox") },
              { value: "0.9564", label: L("Healthy sınıfı F1", "Healthy class F1", "F1 Klasse Healthy") },
              { value: "0.8106", label: L("En düşük: Cowpox F1", "Lowest: Cowpox F1", "Niedrigster: Cowpox F1") },
            ],
            note: L(
              "Sınıf bazlı değerler 5 katlı ortalamadır. Cowpox, Monkeypox ve Chickenpox ile benzerliği nedeniyle en zor ayrışan sınıf oldu.",
              "Per-class values are 5-fold averages. Cowpox was the hardest class to separate because of its similarity to Monkeypox and Chickenpox.",
              "Klassenwerte sind Mittelwerte über 5 Folds. Cowpox war wegen der Ähnlichkeit zu Monkeypox und Chickenpox am schwersten zu trennen.",
            ),
          },
          {
            type: "image",
            image: mpoxImg(
              "confusion-matrix.webp",
              1255,
              1193,
              L(
                "İnce ayar yapılmış modelin 5 katlı genel karmaşıklık matrisi; köşegende Monkeypox %90,6, Healthy %95,4, Chickenpox %93,7, Cowpox %80,3, HFMD %86,5, Measles %89,1.",
                "Overall 5-fold confusion matrix of the fine-tuned model; diagonal: Monkeypox 90.6%, Healthy 95.4%, Chickenpox 93.7%, Cowpox 80.3%, HFMD 86.5%, Measles 89.1%.",
                "Gesamte 5-Fold-Konfusionsmatrix des feinabgestimmten Modells; Diagonale: Monkeypox 90,6 %, Healthy 95,4 %, Chickenpox 93,7 %, Cowpox 80,3 %, HFMD 86,5 %, Measles 89,1 %.",
              ),
              L("Genel karmaşıklık matrisi (%)", "Overall confusion matrix (%)", "Gesamt-Konfusionsmatrix (%)"),
            ),
          },
        ],
      },
      {
        id: "dashboard",
        title: L("Epidemiyoloji paneli", "Epidemiology dashboard", "Epidemiologie-Dashboard"),
        blocks: [
          {
            type: "image",
            image: mpoxImg(
              "epidemiology-dashboard.webp",
              840,
              881,
              L(
                "Küresel Mpox epidemiyoloji paneli: doğrulanmış ve şüpheli vakaları gösteren interaktif dünya haritası, en çok vaka görülen ülkeler ve günlük vaka zaman serisi.",
                "Global mpox epidemiology dashboard: interactive world map of confirmed and suspected cases, top countries by cases, and a daily case time series.",
                "Globales Mpox-Epidemiologie-Dashboard: interaktive Weltkarte bestätigter und Verdachtsfälle, Länder mit den meisten Fällen und tägliche Fallzeitreihe.",
              ),
              L("Küresel epidemiyoloji paneli", "Global epidemiology dashboard", "Globales Epidemiologie-Dashboard"),
            ),
          },
          {
            type: "image",
            image: mpoxImg(
              "epidemiology-charts-v2.webp",
              1878,
              991,
              L(
                "Epidemiyoloji panelindeki altı grafik: doğrulanmış ve şüpheli vakaların koroplet haritası, en çok vaka görülen 10 ülkenin pasta grafiği, küresel günlük vaka eğilimi, ilk 10 ülkenin günlük vaka karşılaştırması, ithal ve yerel vakaları gösteren bulaş dinamikleri ve hastaneye yatış oranına göre hastalık şiddeti dağılımı.",
                "Six charts from the epidemiology dashboard: a choropleth map of confirmed and suspected cases, a pie chart of the 10 countries with the most cases, the global daily case trend, a daily case comparison of the top 10 countries, transmission dynamics of imported versus local cases, and disease severity by hospitalization rate.",
                "Sechs Diagramme des Epidemiologie-Dashboards: Choroplethenkarte bestätigter und Verdachtsfälle, Kreisdiagramm der 10 Länder mit den meisten Fällen, globaler täglicher Fallverlauf, Vergleich der täglichen Fälle der Top-10-Länder, Übertragungsdynamik importierter und lokaler Fälle sowie Krankheitsschwere nach Hospitalisierungsrate.",
              ),
              L("Epidemiyoloji grafikleri", "Epidemiology charts", "Epidemiologie-Diagramme"),
            ),
          },
        ],
      },
    ],
  },

  /* ───────────────────────────── CVD filters ───────────────────────────── */
  {
    slug: "cvd-image-filters",
    sections: [
      {
        id: "problem",
        title: L("Problem", "Problem", "Problem"),
        blocks: [
          {
            type: "p",
            text: L(
              "Renk görme farklılıkları yaşayan bireyler, dijital görüntülerdeki bazı renkleri ve renk kombinasyonlarını ayırt etmekte zorlanabilir. Özellikle birbirine yakın renk tonları, görüntü içerisindeki bazı detayların algılanmasını güçleştirebilir.",
              "People with color vision deficiency can find it hard to tell some colors and color combinations apart in digital images. Similar shades in particular can make certain details in an image harder to perceive.",
              "Menschen mit Farbsehschwächen fällt es oft schwer, bestimmte Farben und Farbkombinationen in digitalen Bildern zu unterscheiden. Vor allem ähnliche Farbtöne können die Wahrnehmung einzelner Bilddetails erschweren.",
            ),
          },
          {
            type: "p",
            text: L(
              "Bu çalışmalarda, farklı renk görme tipleri için dijital görüntülerin daha ayırt edilebilir hâle getirilmesini amaçlayan görüntü işleme filtreleri geliştirmeye odaklandık.",
              "In these studies we focused on developing image processing filters that aim to make digital images easier to distinguish for different types of color vision.",
              "In diesen Studien haben wir uns auf Bildverarbeitungsfilter konzentriert, die digitale Bilder für verschiedene Formen des Farbsehens besser unterscheidbar machen sollen.",
            ),
          },
        ],
      },
      {
        id: "approach",
        title: L("Yaklaşım", "Approach", "Ansatz"),
        blocks: [
          {
            type: "p",
            text: L(
              "İki ayrı araştırma kapsamında, Ishihara test görüntülerini yedi farklı renk görme tipine yönelik olarak işleyen özgün hibrit filtreler tasarladık.",
              "In two separate studies we designed original hybrid filters that process Ishihara test images for seven types of color vision deficiency.",
              "In zwei separaten Studien haben wir eigene hybride Filter entworfen, die Ishihara-Testbilder für sieben Arten von Farbsehschwäche verarbeiten.",
            ),
          },
          {
            type: "p",
            text: L(
              "Filtrelerde Daltonization algoritmasını farklı görüntü işleme teknikleriyle birleştirdik. Geliştirilen yöntemleri, renk görme farklılıklarını simüle eden görüntüler üzerinde MobileNetV1 ve MobileNetV2 transfer öğrenme modelleriyle değerlendirdik.",
              "The filters combine the daltonization algorithm with other image processing techniques. We evaluated the methods with MobileNetV1 and MobileNetV2 transfer learning models on images that simulate color vision deficiency.",
              "Die Filter kombinieren den Daltonisierungsalgorithmus mit weiteren Bildverarbeitungstechniken. Bewertet haben wir die Methoden mit den Transfer-Learning-Modellen MobileNetV1 und MobileNetV2 an Bildern, die Farbsehschwächen simulieren.",
            ),
          },
          {
            type: "list",
            items: LL(
              [
                "Veri seti: Kaggle Ishihara Blind Test Cards",
                "Symmetry çalışması: Daltonization, normalizasyon, renk düzenleme ve frekans uzayında kenar belirginleştirme tekniklerini birleştiren beş aşamalı filtre yaklaşımı. MobileNetV1 ile değerlendirildi.",
                "Concurrency and Computation çalışması: Daltonization ve renk kaydırma yöntemlerini birleştiren üç aşamalı hibrit filtre yaklaşımı. MobileNetV2 ile değerlendirildi.",
              ],
              [
                "Dataset: Kaggle Ishihara Blind Test Cards",
                "Symmetry study: a five-stage filter approach combining daltonization, normalization, color adjustment, and edge enhancement in the frequency domain. Evaluated with MobileNetV1.",
                "Concurrency and Computation study: a three-stage hybrid filter approach combining daltonization and color shifting. Evaluated with MobileNetV2.",
              ],
              [
                "Datensatz: Kaggle Ishihara Blind Test Cards",
                "Symmetry-Studie: ein fünfstufiger Filteransatz aus Daltonisierung, Normalisierung, Farbanpassung und Kantenverstärkung im Frequenzraum. Bewertet mit MobileNetV1.",
                "Studie in Concurrency and Computation: ein dreistufiger hybrider Filteransatz aus Daltonisierung und Farbverschiebung. Bewertet mit MobileNetV2.",
              ],
            ),
          },
        ],
      },
      {
        id: "filters",
        title: L("Filtreler", "The filters", "Die Filter"),
        blocks: [
          {
            type: "p",
            text: L(
              "Makalelerde filtreler aşama aşama geliştirilerek sunuldu. Aşağıdaki görseller, bu aşamalardan örnek çıktıları gösteriyor.",
              "In the papers, the filters are presented stage by stage. The images below show example outputs from these stages.",
              "In den Artikeln werden die Filter Stufe für Stufe vorgestellt. Die folgenden Bilder zeigen Beispielergebnisse aus diesen Stufen.",
            ),
          },
          {
            type: "steps",
            title: L("Beş aşamalı hibrit filtre — Symmetry (2025)", "Five-stage hybrid filter — Symmetry (2025)", "Fünfstufiger hybrider Filter — Symmetry (2025)"),
            items: [
              plate("sym-step-0", 148, 148, L("Orijinal", "Original", "Original")),
              plate("sym-step-1", 155, 154, L("Daltonizasyon ve normalizasyon", "Daltonization and normalization", "Daltonisierung und Normalisierung")),
              plate("sym-step-2", 152, 154, L("BGR → RGB", "BGR → RGB", "BGR → RGB")),
              plate("sym-step-3", 155, 154, L("Doygunluk ve parlaklık", "Saturation and brightness", "Sättigung und Helligkeit")),
              plate("sym-step-4", 155, 154, L("Renk tonu kaydırma (HSV)", "Hue shift (HSV)", "Farbtonverschiebung (HSV)")),
              plate("sym-step-5", 148, 147, L("Fourier uzayında Prewitt", "Prewitt in the Fourier domain", "Prewitt im Fourier-Raum")),
              plate("sym-step-6", 147, 145, L("Kontrast ve parlaklık", "Contrast and brightness", "Kontrast und Helligkeit")),
            ],
            caption: L(
              "Symmetry makalesindeki filtre aşamalarından örnek çıktılar.",
              "Example outputs from the filter stages in the Symmetry paper.",
              "Beispielergebnisse aus den Filterstufen im Symmetry-Artikel.",
            ),
          },
          {
            type: "steps",
            title: L(
              "Üç aşamalı hibrit filtre — Concurrency and Computation (2025)",
              "Three-stage hybrid filter — Concurrency and Computation (2025)",
              "Dreistufiger hybrider Filter — Concurrency and Computation (2025)",
            ),
            items: [
              plate("cpe-step-0", 161, 162, L("Orijinal", "Original", "Original")),
              plate("cpe-step-1", 162, 162, L("Normalizasyon ve daltonizasyon", "Normalization and daltonization", "Normalisierung und Daltonisierung")),
              plate("cpe-step-2", 169, 168, L("Kaydırma filtresi ve doygunluk", "Shifting filter and saturation", "Verschiebungsfilter und Sättigung")),
            ],
            caption: L(
              "Concurrency and Computation makalesindeki filtre aşamalarından örnek çıktılar.",
              "Example outputs from the filter stages in the Concurrency and Computation paper.",
              "Beispielergebnisse aus den Filterstufen im Artikel in Concurrency and Computation.",
            ),
          },
        ],
      },
      {
        id: "results",
        title: L("Sonuçlar", "Results", "Ergebnisse"),
        blocks: [
          {
            type: "p",
            text: L(
              "Geliştirdiğimiz filtreler, iki uluslararası hakemli dergide yayımlanan makalelere dönüştü.",
              "The filters we developed resulted in two papers published in international peer-reviewed journals.",
              "Aus den entwickelten Filtern entstanden zwei Artikel in internationalen begutachteten Fachzeitschriften.",
            ),
          },
          { type: "publications" },
        ],
      },
    ],
  },

  /* ───────────────────────────── ElectricMotor ───────────────────────────── */
  {
    slug: "electricmotor",
    sections: [
      {
        id: "about",
        title: L("Proje hakkında", "About the project", "Über das Projekt"),
        blocks: [
          {
            type: "p",
            text: L(
              "Markanın kurumsal kimliğine uygun, modern ve mobil uyumlu bir tasarım hazırladım. Tesla modellerine göre hizmet içeriklerini düzenleyerek bakım, fren ve süspansiyon, batarya, klima ve soğutma gibi servis kategorilerini ayrı bölümlerde sundum.",
              "I created a modern, mobile-friendly design that fits the brand's corporate identity. I organized the service content by Tesla model and presented service categories such as maintenance, brakes and suspension, battery, and air conditioning and cooling in separate sections.",
              "Ich habe ein modernes, mobilfreundliches Design entworfen, das zur Corporate Identity der Marke passt. Die Serviceinhalte habe ich nach Tesla-Modellen geordnet und Kategorien wie Wartung, Bremsen und Fahrwerk, Batterie sowie Klima und Kühlung in eigenen Bereichen dargestellt.",
            ),
          },
          {
            type: "p",
            text: L(
              "Randevu talep formu, iletişim bilgileri ve konum yönlendirmeleriyle müşterilerin servise ulaşmasını kolaylaştırdım. Ayrıca sayfa bazlı meta veriler, site haritası ve diğer SEO düzenlemelerini gerçekleştirdim. Gizlilik politikası ve çerez tercihlerini de projeye dâhil ettim. Tasarımdan geliştirmeye, SEO çalışmalarından teknik yayına almaya kadar tüm süreci bağımsız olarak yürüttüm.",
              "With an appointment request form, contact details, and directions, I made it easy for customers to reach the service center. I also added per-page metadata, a sitemap, and other SEO work, and included a privacy policy and cookie preferences. I ran the whole process independently, from design and development to SEO and the technical launch. The website went live on Vercel in August 2026.",
              "Mit einem Formular für Terminanfragen, Kontaktdaten und einer Wegbeschreibung habe ich Kunden den Weg zum Servicezentrum erleichtert. Außerdem habe ich seitenweise Metadaten, eine Sitemap und weitere SEO-Maßnahmen umgesetzt sowie eine Datenschutzerklärung und Cookie-Einstellungen eingebunden. Den gesamten Prozess von Design und Entwicklung bis zu SEO und dem technischen Launch habe ich selbstständig umgesetzt. Die Website ging im August 2026 auf Vercel online.",
            ),
          },
        ],
      },
    ],
  },

  /* ───────────────────────────── Dokar Zemin ───────────────────────────── */
  {
    slug: "dokar-zemin",
    sections: [
      {
        id: "about",
        title: L("Proje hakkında", "About the project", "Über das Projekt"),
        blocks: [
          {
            type: "p",
            text: L(
              "Markanın kurumsal kimliğine uygun, modern ve mobil uyumlu bir web sitesi hazırladım. Kurumsal bilgiler, faaliyet alanları, projeler, makine parkı, referanslar, kalite belgeleri ve galeri içeriklerini kullanıcıların kolayca erişebileceği bir yapıda düzenledim.",
              "I built a modern, mobile-friendly website that fits the brand's corporate identity. I organized the company information, fields of activity, projects, machine park, references, quality certificates, and gallery so that visitors can find them easily.",
              "Ich habe eine moderne, mobilfreundliche Website erstellt, die zur Corporate Identity der Marke passt. Unternehmensinformationen, Tätigkeitsbereiche, Projekte, Maschinenpark, Referenzen, Qualitätszertifikate und Galerie habe ich so strukturiert, dass Besucher sie leicht finden.",
            ),
          },
          {
            type: "p",
            text: L(
              "Türkçe ve İngilizce dil desteğini entegre ederek firmanın farklı pazarlardaki ziyaretçilere ulaşmasını hedefledim. Ayrıca sayfa bazlı SEO düzenlemeleri, Gizlilik politikası ve çerez tercihlerini projeye dâhil ettim. Tasarımdan geliştirmeye, optimizasyondan yayına almaya kadar tüm süreci bağımsız olarak yürüttüm.",
              "By adding Turkish and English language support, I aimed to help the company reach visitors in different markets. I also included per-page SEO work, a privacy policy, and cookie preferences. I ran the whole process independently, from design and development to optimization and launch. The website went live in 2026.",
              "Mit türkischer und englischer Sprachunterstützung sollte das Unternehmen Besucher in verschiedenen Märkten erreichen. Außerdem habe ich seitenweise SEO-Maßnahmen, eine Datenschutzerklärung und Cookie-Einstellungen eingebunden. Den gesamten Prozess von Design und Entwicklung bis zu Optimierung und Launch habe ich selbstständig umgesetzt. Die Website ging 2026 online.",
            ),
          },
        ],
      },
    ],
  },

  /* ───────────────────────────── TEKNOFEST ───────────────────────────── */
  {
    slug: "teknofest-blood-cell",
    sections: [
      {
        id: "about",
        title: L("Proje hakkında", "About the project", "Über das Projekt"),
        blocks: [
          {
            type: "p",
            text: L(
              "Periferik kan yayması görüntülerinin analizini desteklemek ve lösemi tespitinde sağlık çalışanlarına yardımcı olmak amacıyla yapay zekâ ve görüntü işleme tabanlı bir karar destek sistemi tasarladık.",
              "We designed an AI and image processing based decision support system to support the analysis of peripheral blood smear images and to help healthcare professionals detect leukemia.",
              "Wir haben ein KI- und bildverarbeitungsbasiertes Entscheidungsunterstützungssystem entworfen, das die Analyse peripherer Blutausstriche unterstützt und Gesundheitsfachkräften bei der Leukämieerkennung hilft.",
            ),
          },
          {
            type: "p",
            text: L(
              "ALL-IDB veri setini kullanarak kan hücrelerinin ayırt edici özelliklerini belirginleştirmeye yönelik görüntü işleme, segmentasyon ve özellik çıkarımı yöntemleri üzerinde çalıştık. Proje kapsamında YOLOv9 ve transfer öğrenme tabanlı modellerden yararlanmayı hedefledik.",
              "Using the ALL-IDB dataset, we worked on image processing, segmentation, and feature extraction methods to bring out the distinguishing features of blood cells. We aimed to use YOLOv9 and transfer learning based models in the project.",
              "Mit dem ALL-IDB-Datensatz haben wir an Methoden der Bildverarbeitung, Segmentierung und Merkmalsextraktion gearbeitet, um die unterscheidenden Merkmale von Blutzellen hervorzuheben. Im Projekt wollten wir YOLOv9 und Transfer-Learning-basierte Modelle einsetzen.",
            ),
          },
          {
            type: "p",
            text: L(
              "Takım kaptanı olarak proje koordinasyonunu üstlendim ve özellikle görüntülerin model analizine hazırlanması için özgün görüntü işleme filtresinin geliştirilmesine odaklandım.",
              "As team captain I coordinated the project and focused in particular on developing the original image processing filter that prepares the images for model analysis.",
              "Als Teamkapitänin habe ich das Projekt koordiniert und mich besonders auf die Entwicklung des eigenen Bildverarbeitungsfilters konzentriert, der die Bilder für die Modellanalyse vorbereitet.",
            ),
          },
          {
            type: "image",
            image: {
              src: "/images/work/teknofest-blood-cell/filter-pipeline.webp",
              width: 681,
              height: 326,
              alt: L(
                "Kan yayması görüntüsünün adım adım işlenmesi: orijinal görüntü, LAB uzayında CLAHE, HSV uzayında Gabor filtresi, bilateral filtre ve Watershed segmentasyonuyla çizilmiş hücre sınırları.",
                "Step-by-step processing of a blood smear image: original, CLAHE in LAB space, Gabor filter in HSV space, bilateral filter, and cell outlines from Watershed segmentation.",
                "Schrittweise Verarbeitung eines Blutausstrichs: Original, CLAHE im LAB-Raum, Gabor-Filter im HSV-Raum, bilateraler Filter und Zellkonturen aus der Watershed-Segmentierung.",
              ),
              caption: L("Özgün görüntü işleme filtresinin adımları", "Steps of the original image processing filter", "Schritte des eigenen Bildverarbeitungsfilters"),
            },
          },
          {
            type: "p",
            text: L(
              "Yarı final aşamasında, sağlık çalışanlarının kan hücresi görüntülerini yükleyerek analiz sonuçlarını inceleyebileceği web tabanlı bir arayüz taslağı hazırladık.",
              "For the semi-final stage we prepared a web-based interface draft where healthcare professionals can upload blood cell images and review the analysis results.",
              "Für das Halbfinale haben wir einen webbasierten Oberflächenentwurf erstellt, in dem Gesundheitsfachkräfte Blutzellbilder hochladen und die Analyseergebnisse ansehen können.",
            ),
          },
          {
            type: "image",
            image: {
              src: "/images/work/teknofest-blood-cell/ui-mockup.webp",
              width: 1160,
              height: 1093,
              alt: L(
                "Akut Lenfoblastik Lösemi görüntü analizi karar destek sistemi arayüz taslağı: görüntü yükleme, işlenmiş hücre görüntüleri, analiz butonu ve sonuç kutusu.",
                "Interface draft of the acute lymphoblastic leukemia image analysis tool: image upload, processed cell images, an analyze button, and a result box.",
                "Oberflächenentwurf des ALL-Bildanalysewerkzeugs: Bild-Upload, verarbeitete Zellbilder, Analyse-Button und Ergebnisfeld.",
              ),
              caption: L("Web tabanlı arayüz taslağı", "Web-based interface draft", "Webbasierter Oberflächenentwurf"),
            },
          },
        ],
      },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
