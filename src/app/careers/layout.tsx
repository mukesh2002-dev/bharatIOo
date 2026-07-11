import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join BharatIO's team in San Francisco. We're hiring senior software engineers, cloud architects, AI/ML engineers, UX designers, and more. Build the future of enterprise technology.",
  openGraph: {
    title: "Careers | BharatIO — Enterprise Digital Solutions",
    description:
      "Join BharatIO's team in San Francisco. We're hiring senior software engineers, cloud architects, AI/ML engineers, UX designers, and more. Build the future of enterprise technology.",
  },
  alternates: { canonical: "https://www.bharat-io.com/careers" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
