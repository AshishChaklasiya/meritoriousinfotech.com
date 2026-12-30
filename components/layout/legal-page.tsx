import { PageHero } from "@/components/layout/page-hero"
import { BreadcrumbSchema } from "@/components/seo/schema"
import { CONTACT, FULL_ADDRESS } from "@/lib/content/company"

export type LegalSection = {
  title: string
  paragraphs?: string[]
  items?: string[]
}

type LegalPageProps = {
  title: string
  href: string
  description: string
  updated: string
  sections: LegalSection[]
}

/** Hero plus plain-text sections, shared by the privacy policy and terms. */
export function LegalPage({
  title,
  href,
  description,
  updated,
  sections,
}: LegalPageProps) {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: title, href },
  ]

  return (
    <>
      <BreadcrumbSchema
        steps={breadcrumbs.map((c) => ({ name: c.label, url: c.href }))}
      />
      <PageHero
        breadcrumbs={breadcrumbs}
        title={title}
        description={description}
        meta={
          <p className="text-body-sm text-grey-1">Last updated: {updated}</p>
        }
      />

      <div className="border-b border-divider bg-surface py-16 md:py-24">
        <div className="container-content">
          <div className="mx-auto flex max-w-[824px] flex-col gap-10">
            {sections.map((section) => (
              <section key={section.title} className="flex flex-col gap-3">
                <h2 className="text-h4 font-semibold text-ink">
                  {section.title}
                </h2>
                {section.paragraphs?.map((text) => (
                  <p key={text} className="text-body text-grey-1">
                    {text}
                  </p>
                ))}
                {section.items && (
                  <ul className="flex list-disc flex-col gap-2 pl-5 text-body text-grey-1">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <section className="flex flex-col gap-3">
              <h2 className="text-h4 font-semibold text-ink">Contact us</h2>
              <address className="text-body text-grey-1 not-italic">
                Meritorious Infotech, {FULL_ADDRESS}
                <br />
                Email:{" "}
                <a
                  href={`mailto:${CONTACT.emails.business}`}
                  className="text-ink underline underline-offset-4 hover:text-brand"
                >
                  {CONTACT.emails.business}
                </a>
              </address>
            </section>
          </div>
        </div>
      </div>
    </>
  )
}
