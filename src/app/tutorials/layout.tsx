import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Tutorials",
  description:
    "Expert-led tutorials covering web development, cloud architecture, AI/ML, and more. Learn at your own pace with BharatIO.",
  openGraph: {
    title: "Tutorials | BharatIO — Enterprise Digital Solutions",
    description:
      "Expert-led tutorials covering web development, cloud architecture, AI/ML, and more. Learn at your own pace with BharatIO.",
  },
  alternates: { canonical: "https://www.bharat-io.com/tutorials" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
