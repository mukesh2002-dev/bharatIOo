import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Press Kit",
  description:
    "Media resources and brand assets for BharatIO. Download logos, screenshots, press releases, and brand guidelines.",
  openGraph: {
    title: "Press Kit | BharatIO — Enterprise Digital Solutions",
    description:
      "Media resources and brand assets for BharatIO. Download logos, screenshots, press releases, and brand guidelines.",
  },
  alternates: { canonical: "https://www.bharat-io.com/press-kit" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
