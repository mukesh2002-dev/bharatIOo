import type { Metadata } from "next";
import { Inter, Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import CookieConsent from "@/components/CookieConsent";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollProgress from "@/components/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = "https://bharatio.com"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BharatIO | Enterprise Digital Solutions — Silicon Valley Innovation",
    template: "%s | BharatIO — Enterprise Digital Solutions",
  },
  description:
    "U.S.-based enterprise IT services and digital transformation partner. We help Fortune 500 companies and high-growth startups build powerful digital solutions from our San Francisco headquarters.",
  keywords: [
    "IT services USA",
    "digital transformation",
    "software development San Francisco",
    "enterprise technology",
    "Silicon Valley IT consulting",
    "American tech company",
    "cloud computing services",
    "AI development company",
    "mobile app development",
    "web development agency",
  ],
  authors: [{ name: "BharatIO" }],
  creator: "BharatIO",
  publisher: "BharatIO",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "BharatIO",
    title: "BharatIO | Enterprise Digital Solutions — Silicon Valley Innovation",
    description:
      "America's trusted digital transformation partner. Premium IT services for enterprises from our SF headquarters.",
    url: siteUrl,
    images: [{ url: `${siteUrl}/logo.webp`, width: 1200, height: 630, alt: "BharatIO — Enterprise Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BharatIO | Enterprise Digital Solutions",
    description:
      "U.S.-based enterprise IT services and digital transformation partner serving Fortune 500 companies.",
    images: [`${siteUrl}/logo.webp`],
    creator: "@bharatio",
  },
  alternates: { canonical: siteUrl },
  icons: { icon: "/favicon.ico", apple: "/logo.webp" },
  manifest: "/site.webmanifest",
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${plusJakartaSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": `${siteUrl}/#organization`,
              name: "BharatIO",
              url: siteUrl,
              logo: `${siteUrl}/logo.webp`,
              description:
                "Premium IT services and digital solutions for global enterprises.",
              foundingDate: "2015",
              founder: [
                { "@type": "Person", name: "Alex Chen" },
                { "@type": "Person", name: "Sarah Williams" },
              ],
              address: {
                "@type": "PostalAddress",
                streetAddress: "200 Innovation Drive, Suite 400",
                addressLocality: "San Francisco",
                addressRegion: "CA",
                postalCode: "94105",
                addressCountry: "US",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+1-888-555-NEXT",
                contactType: "sales",
                email: "hello@BharatIO.com",
                availableLanguage: "English",
              },
              sameAs: [
                "https://linkedin.com/company/BharatIO",
                "https://twitter.com/BharatIO",
                "https://github.com/BharatIO",
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${siteUrl}/#website`,
              url: siteUrl,
              name: "BharatIO",
              description:
                "U.S.-based enterprise IT services and digital transformation partner.",
              publisher: { "@id": `${siteUrl}/#organization` },
            },
            {
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": `${siteUrl}/#localbusiness`,
              name: "BharatIO",
              image: `${siteUrl}/logo.webp`,
              telephone: "+1-888-555-NEXT",
              email: "hello@BharatIO.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "200 Innovation Drive, Suite 400",
                addressLocality: "San Francisco",
                addressRegion: "CA",
                postalCode: "94105",
                addressCountry: "US",
              },
              openingHoursSpecification: [
                { "@type": "OpeningHoursSpecification", dayOfWeek: "Monday", opens: "09:00", closes: "18:00" },
                { "@type": "OpeningHoursSpecification", dayOfWeek: "Tuesday", opens: "09:00", closes: "18:00" },
                { "@type": "OpeningHoursSpecification", dayOfWeek: "Wednesday", opens: "09:00", closes: "18:00" },
                { "@type": "OpeningHoursSpecification", dayOfWeek: "Thursday", opens: "09:00", closes: "18:00" },
                { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "09:00", closes: "18:00" },
              ],
              priceRange: "$$$",
              areaServed: "US",
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "@id": `${siteUrl}/#breadcrumb`,
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
                { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
                { "@type": "ListItem", position: 3, name: "Portfolio", item: `${siteUrl}/portfolio` },
                { "@type": "ListItem", position: 4, name: "Blog", item: `${siteUrl}/blog` },
                { "@type": "ListItem", position: 5, name: "Contact", item: `${siteUrl}/contact` },
              ],
            },
          ]),
        }} />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <ScrollProgress />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
        <CookieConsent />
        <WhatsAppButton />
      </body>
    </html>
  );
}