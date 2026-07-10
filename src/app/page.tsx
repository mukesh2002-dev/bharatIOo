import type { Metadata } from "next"
import HeroSection from "@/components/HeroSection"
import TrustedBy from "@/components/TrustedBy"
import AboutSection from "@/components/AboutSection"
import ServicesSection from "@/components/ServicesSection"
import WhyChooseUs from "@/components/WhyChooseUs"
import ProcessSection from "@/components/ProcessSection"
import TechStack from "@/components/TechStack"
import PortfolioSection from "@/components/PortfolioSection"
import Testimonials from "@/components/Testimonials"
import CaseStudies from "@/components/CaseStudies"
import IndustriesSection from "@/components/IndustriesSection"

import FAQSection from "@/components/FAQSection"
import BlogSection from "@/components/BlogSection"
import CTASection from "@/components/CTASection"
import ContactSection from "@/components/ContactSection"

export const metadata: Metadata = {
  title: "Enterprise Digital Solutions & IT Services | Silicon Valley Innovation",
  description:
    "BharatIO delivers enterprise-grade digital solutions from San Francisco. We help Fortune 500 companies with cloud computing, AI/ML, web & mobile development, and digital transformation.",
  openGraph: {
    title: "BharatIO | Enterprise Digital Solutions — Silicon Valley Innovation",
    description:
      "U.S.-based enterprise IT services and digital transformation partner serving Fortune 500 companies.",
    url: "https://bharatio.com",
  },
  alternates: { canonical: "https://bharatio.com" },
}

export default function Home() {
  return (
    <main>
      <HeroSection />
      <TrustedBy />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUs />
      <ProcessSection />
      <TechStack />
      <PortfolioSection />
      <Testimonials />
      <CaseStudies />
      <IndustriesSection />
      <FAQSection />
      <BlogSection />
      <CTASection />
      <ContactSection />
    </main>
  )
}
