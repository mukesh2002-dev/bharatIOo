import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Comprehensive documentation, API references, and guides for building with BharatIO's platform.",
  openGraph: {
    title: "Documentation | BharatIO — Enterprise Digital Solutions",
    description:
      "Comprehensive documentation, API references, and guides for building with BharatIO's platform.",
  },
  alternates: { canonical: "https://www.bharat-io.com/documentation" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
