import type { Metadata } from "next"

type Props = { params: Promise<{ slug: string }> }

const projects: Record<
  string,
  { title: string; desc: string }
> = {
  "1": {
    title: "FinFlow Banking Platform | BharatIO Portfolio",
    desc: "A next-generation digital banking platform serving 2M+ users with 99.99% uptime.",
  },
  "2": {
    title: "HealthTrack Mobile App | BharatIO Portfolio",
    desc: "A mobile health tracking app connecting 500K+ patients with healthcare providers.",
  },
  "3": {
    title: "CloudSync Enterprise | BharatIO Portfolio",
    desc: "Multi-cloud data sync platform processing 50TB+ daily with zero data loss.",
  },
  "4": {
    title: "AI Retail Analytics | BharatIO Portfolio",
    desc: "AI-powered retail analytics platform achieving 95% demand forecast accuracy.",
  },
  "5": {
    title: "EcoMarket Marketplace | BharatIO Portfolio",
    desc: "Sustainable e-commerce marketplace connecting eco-conscious consumers with verified brands.",
  },
  "6": {
    title: "FitLife Wellness App | BharatIO Portfolio",
    desc: "Holistic wellness app with AI-personalized plans, 1M+ downloads, 4.9 rating.",
  },
  "7": {
    title: "DataVault Security Suite | BharatIO Portfolio",
    desc: "Enterprise cloud security platform protecting 100K+ endpoints.",
  },
  "8": {
    title: "SmartVision AI Platform | BharatIO Portfolio",
    desc: "Computer vision platform for industrial quality inspection with 99.7% accuracy.",
  },
  "9": {
    title: "TravelPlus Booking System | BharatIO Portfolio",
    desc: "Modern travel booking platform aggregating 500+ providers with AI price prediction.",
  },
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects[slug]
  return {
    title: project?.title ?? "Project",
    description: project?.desc ?? "",
    openGraph: {
      title: project?.title ?? "Project | BharatIO Portfolio",
      description: project?.desc ?? "",
    },
    alternates: {
      canonical: `https://www.bharat-io.com/portfolio/${slug}`,
    },
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
