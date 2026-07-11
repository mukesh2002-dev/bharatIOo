import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "BharatIO's privacy policy. Learn how we collect, use, and protect your personal information.",
  openGraph: {
    title: "Privacy Policy | BharatIO — Enterprise Digital Solutions",
    description:
      "BharatIO's privacy policy. Learn how we collect, use, and protect your personal information.",
  },
  alternates: { canonical: "https://www.bharat-io.com/privacy-policy" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
