import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore BharatIO's portfolio of enterprise projects. See our work in fintech, healthcare, cloud computing, AI, and e-commerce for Fortune 500 clients.",
  openGraph: {
    title: "Portfolio | BharatIO — Enterprise Digital Solutions",
    description:
      "Explore BharatIO's portfolio of enterprise projects. See our work in fintech, healthcare, cloud computing, AI, and e-commerce for Fortune 500 clients.",
  },
  alternates: { canonical: "https://www.bharat-io.com/portfolio" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
