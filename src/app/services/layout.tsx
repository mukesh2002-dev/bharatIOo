import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Enterprise IT services including web development, mobile apps, cloud solutions, UI/UX design, AI & ML, and cybersecurity. Based in San Francisco, serving Fortune 500 companies.",
  openGraph: {
    title: "Services | BharatIO — Enterprise Digital Solutions",
    description:
      "Enterprise IT services including web development, mobile apps, cloud solutions, UI/UX design, AI & ML, and cybersecurity. Based in San Francisco, serving Fortune 500 companies.",
  },
  alternates: { canonical: "https://www.bharat-io.com/services" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
