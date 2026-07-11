import type { Metadata } from "next"

type Props = { params: Promise<{ slug: string }> }

const posts: Record<
  string,
  { title: string; desc: string }
> = {
  "1": {
    title: "The Future of Web Development: What's Coming in 2026",
    desc: "Explore the latest trends shaping web development in 2026, from AI-powered development tools to WebGPU, server components, and the evolving Jamstack ecosystem.",
  },
  "2": {
    title: "Designing for Accessibility: A Developer's Guide",
    desc: "A comprehensive guide to building accessible web applications. Learn WCAG standards, ARIA practices, and tools to ensure your projects work for everyone.",
  },
  "3": {
    title: "Scaling Your Business with Cloud-Native Architecture",
    desc: "How cloud-native architecture enables enterprise scalability. Learn about microservices, containers, orchestration, and serverless computing with real-world examples.",
  },
  "4": {
    title: "AI in Enterprise: Real-World Applications and ROI",
    desc: "Discover how enterprises are leveraging AI for tangible business outcomes. From predictive analytics to intelligent automation, see what's delivering real ROI.",
  },
  "5": {
    title: "Digital Transformation: A Strategic Roadmap for 2026",
    desc: "A strategic framework for enterprise digital transformation in 2026. Learn to assess maturity, choose technologies, and execute a phased transformation roadmap.",
  },
  "6": {
    title: "Building Resilient Microservices with Kubernetes",
    desc: "Best practices for building resilient microservices on Kubernetes. Covering service mesh, observability, circuit breakers, and zero-downtime deployments.",
  },
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params
  const post = posts[slug]
  return {
    title: post?.title ?? "Blog Post",
    description: post?.desc ?? "",
    openGraph: {
      title: post?.title ?? "Blog Post | BharatIO",
      description: post?.desc ?? "",
    },
    alternates: { canonical: `https://www.bharat-io.com/blog/${slug}` },
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
