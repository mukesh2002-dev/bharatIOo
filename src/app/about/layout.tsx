import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about BharatIO, a U.S.-based enterprise IT services and digital transformation partner headquartered in San Francisco. Meet our leadership team and discover our mission.",
  openGraph: {
    title: "About Us | BharatIO — Enterprise Digital Solutions",
    description:
      "Learn about BharatIO, a U.S.-based enterprise IT services and digital transformation partner headquartered in San Francisco. Meet our leadership team and discover our mission.",
  },
  alternates: { canonical: "https://www.bharat-io.com/about" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
