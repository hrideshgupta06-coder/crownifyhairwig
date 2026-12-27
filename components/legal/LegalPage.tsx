import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { RichText } from "@/components/ui/RichText";
import { legalCommon } from "@/data/legal";
import type { LegalDocument } from "@/data/types";

export function LegalPage({ document }: { document: LegalDocument }) {
  return (
    <div className="royal-bg section-space">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb page={document.seo} />
        <h1 className="font-cinzel text-3xl font-bold leading-tight text-gold-gradient sm:text-5xl">
          {document.title}
        </h1>
        <p className="mt-3 text-xs text-gray-400">
          {legalCommon.updatedLabel}: {legalCommon.updated}
        </p>
        {legalCommon.isDraft && (
          <div role="note" className="mt-6 rounded-2xl border border-jaipur-text bg-charcoal p-4 text-sm">
            <p className="font-bold text-jaipur-text">{legalCommon.draftLabel}</p>
            <p className="mt-1 text-gray-300">{legalCommon.draftText}</p>
          </div>
        )}
        <div className="legal-content mt-8 break-words text-sm leading-relaxed text-gray-300 sm:text-base">
          <p>
            <RichText text={document.intro} />
          </p>
          {document.sections.map((section) => (
            <section key={section.heading} className="mt-8">
              <h2 className="font-cinzel text-xl font-bold text-gold-light">{section.heading}</h2>
              {section.blocks.map((block, index) =>
                typeof block === "string" ? (
                  <p key={index} className="mt-3">
                    <RichText text={block} />
                  </p>
                ) : (
                  <ul key={index} className="mt-3 list-disc space-y-2 pl-6 marker:text-gold">
                    {block.list.map((item) => (
                      <li key={item}>
                        <RichText text={item} />
                      </li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
