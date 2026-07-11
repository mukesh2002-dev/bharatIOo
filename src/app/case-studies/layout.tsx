import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Real projects, real results. Browse BharatIO's case studies showcasing digital transformation, cloud migration, AI implementation, and mobile development for enterprise clients.",
  openGraph: {
    title: "Case Studies | BharatIO — Enterprise Digital Solutions",
    description:
      "Real projects, real results. Browse BharatIO's case studies showcasing digital transformation, cloud migration, AI implementation, and mobile development for enterprise clients.",
  },
  alternates: { canonical: "https://www.bharat-io.com/case-studies" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
