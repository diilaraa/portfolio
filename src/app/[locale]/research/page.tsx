import type { Metadata } from "next";
import { getPages } from "@/lib/dictionary";
import { pageMetadata } from "@/lib/seo";
import { publications } from "@/content/publications";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, pages } = await getPages();
  return pageMetadata(locale, "/research", pages.research.title, pages.research.description);
}

export default async function ResearchPage() {
  const { locale, pages } = await getPages();
  const copy = pages.research;

  return (
    <>
      <PageHeader title={copy.title} intro={copy.intro} wideIntro />

      <section aria-label={copy.title} className="bg-band-blue py-[clamp(3.5rem,8vw,6rem)]">
        <div className="mx-auto grid w-full max-w-[77.5rem] gap-8 px-5 md:px-10">
          {publications.map((pub) => (
            <Reveal as="article" key={pub.id} className="rounded-2xl border border-line bg-paper p-6 md:p-10 transition-colors duration-300 hover:border-pink/40">
              <p className="text-label font-medium text-ink-muted">
                <span className="font-semibold text-ink">{pub.journal}</span> · {pub.details} · {pub.date[locale]}
              </p>
              <h2 className="mt-4 font-display text-h2 leading-tight text-ink">{pub.title}</h2>
              <p className="mt-3 text-ink-muted">
                <span className="font-semibold text-ink">{copy.authors}:</span>{" "}
                {pub.authors.map((author, i) => (
                  <span key={author}>
                    {i > 0 && ", "}
                    {author === "Dilara Top" ? <strong className="font-semibold text-ink">{author}</strong> : author}
                  </span>
                ))}
              </p>

              <p className="mt-6 border-t border-line pt-6 leading-relaxed text-ink">{pub.summary[locale]}</p>

              <a
                href={`https://doi.org/${pub.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-blue px-5 text-sm font-medium text-paper transition-colors duration-200 hover:bg-ink"
              >
                {copy.readPaper} · DOI: {pub.doi} <span aria-hidden="true">↗</span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
