import type { Metadata } from "next";
import Image from "next/image";
import { getPages } from "@/lib/dictionary";
import { pageMetadata } from "@/lib/seo";
import { archive, projects } from "@/content/projects";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/work/ProjectCard";
import { TechList } from "@/components/ui/TechList";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, pages } = await getPages();
  return pageMetadata(locale, "/work", pages.work.title, pages.work.description);
}

export default async function WorkPage() {
  const { locale, dict, pages } = await getPages();

  return (
    <>
      <PageHeader title={pages.work.title} intro={pages.work.intro} wideIntro />

      <section aria-label={pages.work.title} className="bg-band-gray py-[clamp(3.5rem,8vw,6rem)]">
        <div className="mx-auto grid w-full max-w-[77.5rem] gap-8 px-5 md:gap-10 md:px-10">
          {projects.map((project, i) => (
            <Reveal as="article" key={project.slug} delay={Math.min(i, 3) * 60}>
              <ProjectCard
                project={project}
                locale={locale}
                statusLabel={dict.status[project.status]}
                readLabel={dict.work.readCase}
                headingLevel="h2"
              />
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="archive-title" className="py-[clamp(4rem,9vw,7rem)]">
        <div className="mx-auto w-full max-w-[77.5rem] px-5 md:px-10">
          <h2 id="archive-title" className="font-display text-h1 text-ink">
            {pages.work.archiveTitle}
          </h2>
          <p className="mt-3 max-w-[60ch] text-ink-muted">{pages.work.archiveIntro}</p>

          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {archive.map((item) => (
              <li key={item.title.en} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-paper">
                {item.image && (
                  <div className="border-b border-line bg-band-gray">
                    <Image
                      src={item.image.src}
                      width={item.image.width}
                      height={item.image.height}
                      alt={item.image.alt[locale]}
                      sizes="(min-width: 768px) 38rem, 100vw"
                      className="aspect-[16/9] h-auto w-full object-contain"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-h3 text-ink">{item.title[locale]}</h3>
                  <p className="mt-2 leading-relaxed text-ink-muted">{item.summary[locale]}</p>
                  {(item.role || item.team || item.teammate) && (
                    <dl className="mt-4 grid gap-1 text-sm">
                      {[
                        [pages.caseStudy.role, item.role],
                        [pages.caseStudy.team, item.team],
                        [pages.work.teammate, item.teammate],
                      ]
                        .filter((row): row is [string, NonNullable<typeof item.role>] => Boolean(row[1]))
                        .map(([label, value]) => (
                          <div key={label} className="flex gap-1.5">
                            <dt className="font-semibold text-ink">{label}:</dt>
                            <dd className="text-ink-muted">{value[locale]}</dd>
                          </div>
                        ))}
                    </dl>
                  )}
                  <div className="mt-auto pt-5">
                    <p className="text-label font-semibold text-ink-muted">{pages.caseStudy.stack}</p>
                    <TechList items={item.stack} className="mt-2" />
                  </div>
                  {item.link && (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 w-fit font-medium text-blue underline decoration-1 underline-offset-4 hover:decoration-2"
                    >
                      {item.link.label[locale]} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
