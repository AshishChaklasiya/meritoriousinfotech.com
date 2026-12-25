import projects from "@/lib/content/portfolio-projects.json"

export const PORTFOLIO_CATEGORIES = [
  "Mobile App Development",
  "React Native",
  "Website",
] as const

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number]

export type PortfolioStat = {
  value: string
  label: string
  /** Renders a star after the value (app-store rating) */
  rating?: boolean
}

export type PortfolioBlock = {
  heading: string
  paragraph?: string
  items?: { label?: string; text: string }[]
  /** Text that follows the list */
  after?: string
}

export type PortfolioProject = {
  slug: string
  title: string
  category: PortfolioCategory
  /** Card copy */
  summary: string
  image: string
  /** Detail hero: title with the highlighted last word, stats and device screenshot */
  heroTitle: { before: string; highlight: string }
  stats: PortfolioStat[]
  screenshot: string
  /** "contain" for square app icons and logos */
  imageFit?: "cover" | "contain"
  /** Store page or live website */
  link?: string
  intro: string
  blocks: PortfolioBlock[]
}

const SCREENSHOT = "/images/portfolio/messages-app.png"
const DEFAULT_STATS: PortfolioStat[] = [
  { value: "4", label: "397 Reviews", rating: true },
  { value: "50K", label: "Downloads" },
  { value: "12+", label: "Rated for 12+" },
]

const MESSAGES_APP: PortfolioProject = {
  slug: "messages-app",
  title: "Messages App",
  category: "Mobile App Development",
  summary:
    "A messaging app for texts, voice calls and sharing photos, videos and files.",
  image: SCREENSHOT,
  heroTitle: { before: "Messages App – Texting ", highlight: "App" },
  stats: DEFAULT_STATS,
  screenshot: SCREENSHOT,
  intro:
    "Take your conversations to the next level with Message App! This versatile messaging platform allows you to send text messages, make voice calls, and share photos, videos, and other files instantly. Enhance your messaging experience with advanced features like message search, ensuring convenience and control over your communications.",
  blocks: [
    {
      heading: "Key Features:",
      items: [
        {
          label: "Instant Messaging",
          text: "Send text messages to friends, family, and colleagues quickly and effortlessly.",
        },
        {
          label: "Voice Calls",
          text: "Make clear and reliable voice calls directly from the app.",
        },
        {
          label: "Media Sharing",
          text: "Share photos, videos, and other files instantly with your contacts.",
        },
        {
          label: "Message Search",
          text: "Easily find past conversations and specific messages with the powerful search feature.",
        },
        {
          label: "User-Friendly Interface",
          text: "Enjoy a clean, intuitive interface that makes communication seamless and enjoyable.",
        },
        {
          label: "Enhanced Privacy",
          text: "Experience peace of mind with robust security features to keep your conversations private and secure.",
        },
        {
          label: "Cross-Platform Support",
          text: "Use Message App across various devices and platforms, ensuring you stay connected no matter where you are.",
        },
      ],
    },
    {
      heading: "Why Choose Message App?",
      items: [
        {
          label: "Convenience",
          text: "Streamline your communications with a single app that handles text, voice, and media sharing.",
        },
        {
          label: "Control",
          text: "Stay organized and in control of your conversations with advanced search and privacy features.",
        },
        {
          label: "Versatility",
          text: "Whether you're chatting, calling, or sharing files, Message App provides all the tools you need for effective communication.",
        },
      ],
    },
    {
      heading: "Stay Connected:",
      paragraph:
        "With Message App, you get the best of both worlds – convenience and control. Elevate your messaging experience by downloading Message App today and enjoy seamless communication like never before!",
    },
  ],
}

/** Real projects carried over from the previous website. */
export const PORTFOLIO: PortfolioProject[] = [
  MESSAGES_APP,
  ...(projects as PortfolioProject[]),
]

/** Home and detail pages feature up to three projects. */
export const FEATURED_SLUGS = [
  "messages-app",
  "ai-drawing-trace-and-draw",
  "ark-packaging-enterprises-e-commerce-website",
]

export function getProject(slug: string) {
  return PORTFOLIO.find((project) => project.slug === slug)
}
