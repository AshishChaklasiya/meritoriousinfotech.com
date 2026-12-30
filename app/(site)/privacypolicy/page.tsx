import { LegalPage, type LegalSection } from "@/components/layout/legal-page"
import { constructMetadata } from "@/lib/metadata"

export const metadata = constructMetadata({
  title: "Privacy Policy",
  description:
    "What personal information Meritorious Infotech collects through its website, how we use it, and how to ask us to correct or delete it.",
  canonicalUrl: "/privacypolicy",
})

const SECTIONS: LegalSection[] = [
  {
    title: "Information you give us",
    items: [
      "Project enquiries: your name, email, phone or WhatsApp number, company, budget, timeline and project details.",
      "Job applications: your name, email, phone number, bio, the role you apply for and your CV.",
      "Anything you choose to share when you call, email or message us.",
    ],
  },
  {
    title: "How we use it",
    items: [
      "To reply to your enquiry, prepare an estimate and deliver work you ask for.",
      "To review job applications and contact applicants.",
      "To keep records the law requires, and to protect the website from misuse.",
    ],
  },
  {
    title: "Browser storage and technical data",
    paragraphs: [
      "We store your light or dark theme choice in your browser, and a marker so the opening animation plays only once per visit. We do not use advertising or analytics cookies.",
      "Like most websites, our hosting provider may log technical data such as your IP address, browser type and the pages requested, for security and troubleshooting.",
    ],
  },
  {
    title: "Third-party services",
    paragraphs: [
      "Our contact page shows an embedded Google map. When it loads, Google may receive your IP address and set its own cookies under Google's privacy policy. If you message us on WhatsApp or follow a link to another website, that company's privacy policy applies.",
    ],
  },
  {
    title: "Sharing",
    paragraphs: [
      "We do not sell your personal information. We share it only with service providers who help us run our website and communications, or when the law requires it. Some of these providers may process data outside your country.",
    ],
  },
  {
    title: "Storage and security",
    paragraphs: [
      "We keep personal information only as long as we need it for the purposes above or as the law requires. We take reasonable steps to protect it, but no method of storage or transmission is completely secure.",
    ],
  },
  {
    title: "Your choices",
    paragraphs: [
      "You can ask to see, correct or delete the personal information we hold about you, withdraw your consent, or raise a complaint. Email us using the address below. We may need to confirm your identity first, and may have to keep some records where the law requires it.",
    ],
  },
  {
    title: "Children",
    paragraphs: [
      "This website is meant for businesses and job applicants. We do not knowingly collect personal information from anyone under 18.",
    ],
  },
  {
    title: "Changes to this policy",
    paragraphs: [
      "If we change this policy, we will publish the new version here and update the date at the top.",
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      href="/privacypolicy"
      description="What we collect when you use this website or contact us, why we collect it, and the choices you have."
      updated="30 December 2026"
      sections={SECTIONS}
    />
  )
}
