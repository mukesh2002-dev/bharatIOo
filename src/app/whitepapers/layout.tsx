import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Whitepapers",
  description:
    "In-depth research and analysis from BharatIO's experts. Download whitepapers on cloud computing, AI, digital transformation, and cybersecurity.",
  openGraph: {
    title: "Whitepapers | BharatIO — Enterprise Digital Solutions",
    description:
      "In-depth research and analysis from BharatIO's experts. Download whitepapers on cloud computing, AI, digital transformation, and cybersecurity.",
  },
  alternates: { canonical: "https://www.bharat-io.com/whitepapers" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
