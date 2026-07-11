import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with BharatIO's team. Based in San Francisco, serving Fortune 500 companies and high-growth startups across America with enterprise IT solutions.",
  openGraph: {
    title: "Contact Us | BharatIO — Enterprise Digital Solutions",
    description:
      "Get in touch with BharatIO's team. Based in San Francisco, serving Fortune 500 companies and high-growth startups across America with enterprise IT solutions.",
  },
  alternates: { canonical: "https://www.bharat-io.com/contact" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
