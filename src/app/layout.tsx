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

export const metadata: Metadata = {
  title: "BharatIO | Enterprise Digital Solutions — Silicon Valley Innovation",
  description:
    "U.S.-based enterprise IT services and digital transformation partner. We help Fortune 500 companies and high-growth startups build powerful digital solutions from our San Francisco headquarters.",
  keywords: [
    "IT services USA",
    "digital transformation",
    "software development San Francisco",
    "enterprise technology",
    "Silicon Valley IT consulting",
    "American tech company",
  ],
  openGraph: {
    title: "BharatIO | Enterprise Digital Solutions — Silicon Valley",
    description:
      "America's trusted digital transformation partner. Premium IT services for enterprises from our SF headquarters.",
    type: "website",
    locale: "en_US",
  },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "BharatIO",
              url: "https://BharatIO.com",
              description:
                "Premium IT services and digital solutions for global enterprises.",
              foundingDate: "2015",
              founder: [
                {
                  "@type": "Person",
                  name: "Alex Chen",
                },
                {
                  "@type": "Person",
                  name: "Sarah Williams",
                },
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
              },
              sameAs: [
                "https://linkedin.com/company/BharatIO",
                "https://twitter.com/BharatIO",
                "https://github.com/BharatIO",
              ],
            }),
          }}
        />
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