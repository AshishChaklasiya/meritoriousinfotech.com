import { LegalPage, type LegalSection } from "@/components/layout/legal-page"
import { COMMITMENTS } from "@/lib/content/company"
import { constructMetadata } from "@/lib/metadata"

export const metadata = constructMetadata({
  title: "Terms & Conditions",
  description:
    "The terms for using the Meritorious Infotech website and how estimates, payments, ownership and support work on our projects.",
  canonicalUrl: "/terms",
})

const SECTIONS: LegalSection[] = [
  {
    title: "Accepting these terms",
    paragraphs: [
      "By using this website you agree to these terms. If you do not agree, please do not use it. Client projects are also covered by a separate written agreement; if that agreement and these terms differ, the agreement applies.",
    ],
  },
  {
    title: "Using this website",
    items: [
      "Give accurate information when you send an enquiry or job application.",
      "Do not try to disrupt the website, access it without permission or upload harmful files.",
      "Do not use the website for anything unlawful.",
    ],
  },
  {
    title: "Estimates and project work",
    paragraphs: [
      "Price ranges and timelines on this website or in an early estimate are guidance, not a binding offer. The final scope, price, timeline and payment schedule are set in the written agreement for your project.",
    ],
  },
  {
    title: "Ownership of project work",
    paragraphs: [
      "Once a project is fully paid for, the source code, design files and accounts we created for you are yours, as set out in your project agreement. Third-party and open-source components remain under their own licences.",
    ],
  },
  {
    title: "Support after launch",
    paragraphs: [
      `Every project includes ${COMMITMENTS.freeSupportDays} days of free bug fixes after launch. New features, changes in scope and later support are quoted separately or covered by a support plan.`,
    ],
  },
  {
    title: "Website content",
    paragraphs: [
      "The text, design, graphics and logos on this website belong to Meritorious Infotech or their respective owners. Please do not copy or reuse them without written permission.",
    ],
  },
  {
    title: "Links to other websites",
    paragraphs: [
      "We are not responsible for the content or practices of other websites we link to.",
    ],
  },
  {
    title: "Liability",
    paragraphs: [
      "We try to keep this website accurate and available, but provide it as is, without a guarantee that it will be error-free or uninterrupted. To the extent the law allows, we are not liable for indirect loss arising from your use of this website.",
    ],
  },
  {
    title: "Governing law",
    paragraphs: [
      "These terms are governed by the laws of India. The courts in Surat, Gujarat have jurisdiction over any dispute about them.",
    ],
  },
  {
    title: "Changes to these terms",
    paragraphs: [
      "We may update these terms. The current version is always on this page, with the date at the top.",
    ],
  },
]

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      href="/terms"
      description="The rules for using this website, and the basics of how we work with clients."
      updated="30 December 2026"
      sections={SECTIONS}
    />
  )
}
