import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights, tutorials, and thought leadership from BharatIO's team of experts. Stay updated on web development, cloud computing, AI, and digital transformation.",
  openGraph: {
    title: "Blog | BharatIO — Enterprise Digital Solutions",
    description:
      "Insights, tutorials, and thought leadership from BharatIO's team of experts. Stay updated on web development, cloud computing, AI, and digital transformation.",
  },
  alternates: { canonical: "https://www.bharat-io.com/blog" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
