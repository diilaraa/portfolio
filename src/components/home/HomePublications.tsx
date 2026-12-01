import type { Dictionary } from "@/content/dictionaries/tr";
import type { Publication } from "@/content/types";
import { href, type Locale } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PublicationCard } from "@/components/research/PublicationCard";

type Props = { locale: Locale; copy: Dictionary["research"]; publications: Publication[] };

/** The two published papers, side by side, linking on to the Publications page. */
export function HomePublications({ locale, copy, publications }: Props) {
  return (
    <Section id="publications" tone="blue" title={copy.title} action={{ href: href(locale, "/research"), label: copy.all }}>
      <ol className="grid gap-6 lg:grid-cols-2">
        {publications.map((pub, i) => (
          <Reveal as="li" key={pub.id} delay={i * 80} className="flex">
            <PublicationCard pub={pub} locale={locale} className="w-full" />
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
