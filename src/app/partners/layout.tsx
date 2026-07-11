import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Partners",
  description:
    "Join BharatIO's partner ecosystem. Technology partners, solution partners, and channel partners — grow your business with us.",
  openGraph: {
    title: "Partners | BharatIO — Enterprise Digital Solutions",
    description:
      "Join BharatIO's partner ecosystem. Technology partners, solution partners, and channel partners — grow your business with us.",
  },
  alternates: { canonical: "https://www.bharat-io.com/partners" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
