"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Calendar, Clock, ArrowLeft, Share2, Globe, ExternalLink, ChevronRight } from "lucide-react"

const posts = [
  {
    id: 1,
    title: "The Future of Web Development: What's Coming in 2026",
    excerpt: "Explore the cutting-edge trends shaping the web development landscape, from AI-powered development to WebAssembly breakthroughs.",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=600&fit=crop",
    date: "Mar 15, 2026",
    readTime: "5 min read",
    author: { name: "Alex Chen", role: "Senior Software Engineer", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face", bio: "Alex is a senior software engineer with 10+ years of experience building scalable web applications. He specializes in React, Node.js, and cloud architecture." },
    content: [
      { type: "paragraph", text: "The web development landscape is evolving at an unprecedented pace. As we move through 2026, several key trends are emerging that will fundamentally change how we build and interact with web applications." },
      { type: "heading", text: "AI-Powered Development" },
      { type: "paragraph", text: "Artificial intelligence is no longer just a buzzword in web development. AI-powered coding assistants are becoming increasingly sophisticated, helping developers write cleaner code, catch bugs earlier, and automate repetitive tasks. Tools like GitHub Copilot and Amazon CodeWhisperer are just the beginning." },
      { type: "paragraph", text: "We're seeing a shift where AI doesn't replace developers but augments their capabilities, allowing them to focus on higher-level architecture decisions and creative problem-solving." },
      { type: "heading", text: "WebAssembly Takes Center Stage" },
      { type: "paragraph", text: "WebAssembly (Wasm) is maturing rapidly and enabling developers to run high-performance code in the browser. From video editing applications to complex data visualization tools, Wasm is pushing the boundaries of what's possible on the web." },
      { type: "paragraph", text: "With improved tooling and better integration with JavaScript frameworks, WebAssembly is becoming a practical choice for performance-critical applications." },
      { type: "heading", text: "The Rise of Edge Computing" },
      { type: "paragraph", text: "Edge computing is transforming how we think about web application architecture. By moving computation closer to users, we can achieve dramatically lower latency and better user experiences." },
      { type: "paragraph", text: "Platforms like Cloudflare Workers, Vercel Edge Functions, and AWS Lambda@Edge are making it easier than ever to deploy code globally with minimal configuration." },
      { type: "heading", text: "Conclusion" },
      { type: "paragraph", text: "The future of web development is bright, with new technologies and approaches emerging that promise to make the web faster, more interactive, and more accessible than ever before. Staying ahead of these trends will be crucial for developers and organizations alike." },
    ],
    tags: ["React", "Next.js", "WebAssembly", "Edge Computing", "AI"],
  },
  {
    id: 2,
    title: "Designing for Accessibility: A Developer's Guide",
    excerpt: "Learn how to create inclusive digital experiences that work for everyone, with practical tips and real-world examples.",
    category: "Design",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=600&fit=crop",
    date: "Mar 10, 2026",
    readTime: "7 min read",
    author: { name: "Emily Rodriguez", role: "UX Design Lead", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face", bio: "Emily leads our UX design team and is passionate about creating inclusive digital experiences. She has spoken at multiple conferences about accessibility and inclusive design." },
    content: [
      { type: "paragraph", text: "Accessibility in web development is not just a nice-to-have — it's a fundamental requirement for creating digital products that serve everyone. With over 1 billion people worldwide living with some form of disability, designing for accessibility is both an ethical imperative and a business opportunity." },
      { type: "heading", text: "Understanding WCAG Guidelines" },
      { type: "paragraph", text: "The Web Content Accessibility Guidelines (WCAG) provide a comprehensive framework for making web content more accessible. Understanding these guidelines is the first step toward creating inclusive digital experiences." },
      { type: "paragraph", text: "WCAG 2.2, the latest version, introduces additional success criteria focused on mobile accessibility, cognitive accessibility, and input modalities." },
      { type: "heading", text: "Semantic HTML Matters" },
      { type: "paragraph", text: "Using proper semantic HTML elements is one of the most impactful things you can do for accessibility. Elements like nav, main, article, and aside provide built-in accessibility features and help screen readers understand your content structure." },
      { type: "heading", text: "Color and Contrast" },
      { type: "paragraph", text: "Ensuring sufficient color contrast is crucial for users with visual impairments. Tools like the WebAIM Contrast Checker can help you verify that your color combinations meet WCAG standards." },
      { type: "paragraph", text: "Remember: never rely solely on color to convey information. Use icons, text labels, and patterns as additional indicators." },
      { type: "heading", text: "Keyboard Navigation" },
      { type: "paragraph", text: "All interactive elements should be accessible via keyboard. This means ensuring proper tab order, visible focus indicators, and support for standard keyboard interactions." },
      { type: "heading", text: "Conclusion" },
      { type: "paragraph", text: "Designing for accessibility is an ongoing journey, not a destination. By making accessibility a core part of your development process, you create better products for everyone while reaching a wider audience." },
    ],
    tags: ["Accessibility", "Design", "UX", "WCAG", "Inclusive Design"],
  },
  {
    id: 3,
    title: "Scaling Your Business with Cloud-Native Architecture",
    excerpt: "Discover how cloud-native technologies can help your business scale efficiently while reducing operational costs.",
    category: "Cloud",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=600&fit=crop",
    date: "Mar 5, 2026",
    readTime: "6 min read",
    author: { name: "Marcus Johnson", role: "Cloud Architect", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=face", bio: "Marcus is a certified cloud architect with deep expertise in AWS, Azure, and GCP. He helps enterprises design and implement scalable cloud solutions." },
    content: [
      { type: "paragraph", text: "Cloud-native architecture represents a fundamental shift in how we design, build, and operate applications. By leveraging the full power of cloud platforms, organizations can achieve unprecedented scalability, resilience, and agility." },
      { type: "heading", text: "Microservices and Containers" },
      { type: "paragraph", text: "Breaking down monolithic applications into microservices allows teams to develop, deploy, and scale individual components independently. Containers, powered by Docker and Kubernetes, provide the ideal runtime environment for microservices." },
      { type: "paragraph", text: "This approach enables faster deployment cycles, better resource utilization, and improved fault isolation." },
      { type: "heading", text: "Infrastructure as Code" },
      { type: "paragraph", text: "Managing infrastructure through code using tools like Terraform, AWS CloudFormation, or Pulumi brings software engineering practices to infrastructure management. This ensures consistency, repeatability, and version control for your infrastructure." },
      { type: "heading", text: "Serverless Computing" },
      { type: "paragraph", text: "Serverless architectures abstract away server management entirely, allowing developers to focus solely on writing code. This can significantly reduce operational overhead and costs for appropriate workloads." },
      { type: "heading", text: "Conclusion" },
      { type: "paragraph", text: "Adopting cloud-native architecture is a journey that requires careful planning and execution. However, the benefits in terms of scalability, resilience, and operational efficiency make it a worthwhile investment for most organizations." },
    ],
    tags: ["Cloud", "Kubernetes", "Docker", "Serverless", "DevOps"],
  },
  {
    id: 4,
    title: "AI in Enterprise: Real-World Applications and ROI",
    excerpt: "A deep dive into how enterprises are leveraging AI to drive real business value and measurable returns on investment.",
    category: "AI & ML",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1200&h=600&fit=crop",
    date: "Feb 28, 2026",
    readTime: "8 min read",
    author: { name: "David Kim", role: "AI/ML Lead", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face", bio: "David leads our AI and machine learning practice, helping clients implement intelligent solutions that drive real business outcomes." },
    content: [
      { type: "paragraph", text: "Artificial intelligence is transitioning from experimental projects to production-ready solutions that deliver measurable business value. Enterprises across industries are finding practical applications that generate significant ROI." },
      { type: "heading", text: "Intelligent Process Automation" },
      { type: "paragraph", text: "AI-powered automation is transforming business processes across finance, HR, and operations. From automated invoice processing to intelligent document classification, these solutions reduce costs and improve accuracy." },
      { type: "heading", text: "Predictive Analytics" },
      { type: "paragraph", text: "Machine learning models are helping businesses predict customer behavior, optimize pricing, and forecast demand with unprecedented accuracy. These insights enable data-driven decision-making at every level of the organization." },
      { type: "heading", text: "Natural Language Processing" },
      { type: "paragraph", text: "NLP technologies are powering intelligent chatbots, sentiment analysis, and automated content generation. These tools are improving customer service, market research, and content creation workflows." },
      { type: "heading", text: "Measuring ROI" },
      { type: "paragraph", text: "Successful AI implementation requires clear metrics and KPIs. Organizations should focus on measurable outcomes like cost reduction, revenue increase, customer satisfaction improvements, and operational efficiency gains." },
    ],
    tags: ["AI", "Machine Learning", "Enterprise", "Automation", "Analytics"],
  },
  {
    id: 5,
    title: "Digital Transformation: A Strategic Roadmap for 2026",
    excerpt: "A comprehensive guide to planning and executing a successful digital transformation strategy for your organization.",
    category: "Business",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop",
    date: "Feb 20, 2026",
    readTime: "6 min read",
    author: { name: "Sarah Williams", role: "Digital Strategy Director", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face", bio: "Sarah helps organizations navigate digital transformation journeys, bringing 15+ years of experience in strategy consulting and technology implementation." },
    content: [
      { type: "paragraph", text: "Digital transformation is no longer optional — it's a survival imperative. Organizations that fail to adapt risk being left behind as customer expectations evolve and competitors leverage technology to gain advantages." },
      { type: "heading", text: "Assessing Your Current State" },
      { type: "paragraph", text: "Before embarking on a transformation journey, it's essential to understand your current digital maturity. Assess your technology stack, team capabilities, processes, and culture to identify gaps and opportunities." },
      { type: "heading", text: "Building a Strategic Roadmap" },
      { type: "paragraph", text: "A successful digital transformation requires a clear roadmap that aligns technology initiatives with business objectives. Prioritize projects based on impact and feasibility, and establish clear milestones and KPIs." },
      { type: "heading", text: "Change Management" },
      { type: "paragraph", text: "Technology is only part of the equation. Effective change management is crucial for ensuring adoption and realizing the full value of your transformation initiatives. Invest in training, communication, and leadership alignment." },
      { type: "heading", text: "Measuring Success" },
      { type: "paragraph", text: "Define clear metrics for success at each stage of your transformation journey. Track both leading indicators (adoption rates, employee satisfaction) and lagging indicators (revenue growth, cost savings)." },
    ],
    tags: ["Digital Transformation", "Strategy", "Change Management", "Innovation", "Business"],
  },
  {
    id: 6,
    title: "Building Resilient Microservices with Kubernetes",
    excerpt: "Best practices for designing, deploying, and managing microservices architectures using Kubernetes in production.",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=1200&h=600&fit=crop",
    date: "Feb 14, 2026",
    readTime: "9 min read",
    author: { name: "Alex Chen", role: "Senior Software Engineer", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face", bio: "Alex is a senior software engineer with 10+ years of experience building scalable web applications. He specializes in React, Node.js, and cloud architecture." },
    content: [
      { type: "paragraph", text: "Kubernetes has become the de facto standard for container orchestration, and for good reason. It provides powerful abstractions for deploying, scaling, and managing containerized applications." },
      { type: "heading", text: "Designing for Failure" },
      { type: "paragraph", text: "In a distributed system, failures are inevitable. Design your microservices to handle failures gracefully using patterns like circuit breakers, retries with exponential backoff, and bulkheads." },
      { type: "heading", text: "Service Mesh" },
      { type: "paragraph", text: "A service mesh like Istio or Linkerd provides a dedicated infrastructure layer for handling service-to-service communication, making it easier to implement observability, security, and traffic management." },
      { type: "heading", text: "Autoscaling and Resource Management" },
      { type: "paragraph", text: "Kubernetes Horizontal Pod Autoscaler (HPA) and Vertical Pod Autoscaler (VPA) help ensure your services have the resources they need while optimizing costs. Properly configuring resource requests and limits is essential." },
      { type: "heading", text: "Observability" },
      { type: "paragraph", text: "Implementing comprehensive logging, metrics, and tracing is critical for understanding and troubleshooting microservices in production. The three pillars of observability — logs, metrics, and traces — provide different perspectives on system behavior." },
    ],
    tags: ["Kubernetes", "Microservices", "DevOps", "Cloud", "Container"],
  },
]

const relatedPosts = [
  { id: 1, title: "The Future of Web Development: What's Coming in 2026", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=300&h=200&fit=crop", date: "Mar 15, 2026" },
  { id: 2, title: "Designing for Accessibility: A Developer's Guide", image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=200&fit=crop", date: "Mar 10, 2026" },
  { id: 3, title: "Scaling Your Business with Cloud-Native Architecture", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=300&h=200&fit=crop", date: "Mar 5, 2026" },
]

const categoryColors: Record<string, string> = {
  Technology: "bg-blue-50 text-blue-600",
  Design: "bg-purple-50 text-purple-600",
  Business: "bg-emerald-50 text-emerald-600",
  "AI & ML": "bg-amber-50 text-amber-600",
  Cloud: "bg-cyan-50 text-cyan-600",
}

export default function BlogDetail() {
  const params = useParams()
  const post = posts.find((p) => p.id === Number(params.slug))

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-red-50 flex items-center justify-center">
            <span className="text-4xl">📄</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Post Not Found</h1>
          <p className="text-gray-500 mb-8">The blog post you are looking for does not exist or has been removed.</p>
          <Link href="/blog" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-medium shadow-md hover:shadow-lg">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500" />
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-300/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6">
          <Link href="/blog" className="inline-flex items-center gap-2 text-blue-200 hover:text-white transition-colors mb-8 group text-sm">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Blog
          </Link>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-md mb-5 ${categoryColors[post.category] || "bg-white/20 text-white"}`}>
              {post.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-5 text-blue-100">
              <div className="flex items-center gap-3">
                <Image src={post.author.avatar} alt={post.author.name} width={44} height={44} className="rounded-full ring-2 ring-white/30" />
                <div>
                  <p className="text-white font-medium text-sm">{post.author.name}</p>
                  <p className="text-xs text-blue-200">{post.author.role}</p>
                </div>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <div className="flex items-center gap-2 text-sm"><Calendar className="w-4 h-4" /> {post.date}</div>
              <div className="w-px h-8 bg-white/20" />
              <div className="flex items-center gap-2 text-sm"><Clock className="w-4 h-4" /> {post.readTime}</div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 -mt-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="rounded-2xl overflow-hidden shadow-xl"
        >
          <Image src={post.image} alt={post.title} width={1200} height={600} className="w-full h-[300px] md:h-[450px] object-cover" />
        </motion.div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid lg:grid-cols-[1fr_220px] gap-12">
            <motion.article
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              {post.content.map((block, i) => {
                if (block.type === "heading") {
                  return (
                    <h2 key={i} className="text-2xl font-bold text-gray-900 mt-12 mb-5 pb-3 border-b border-gray-100">
                      {block.text}
                    </h2>
                  )
                }
                return (
                  <p key={i} className="text-gray-600 leading-relaxed mb-6 text-[17px]">
                    {block.text}
                  </p>
                )
              })}

              <div className="mt-14 pt-8 border-t border-gray-200">
                <h4 className="text-sm font-semibold text-gray-900 mb-4">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors cursor-pointer">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>

            <aside className="lg:sticky lg:top-28 self-start">
              <div className="bg-white rounded-xl p-6 border border-gray-200 space-y-5">
                <h4 className="font-semibold text-gray-900 text-sm">Share this article</h4>
                <div className="flex flex-col gap-2.5">
                  <button className="flex items-center gap-3 px-4 py-2.5 bg-[#1DA1F2]/10 text-[#1DA1F2] rounded-lg hover:bg-[#1DA1F2] hover:text-white transition-all text-sm font-medium">
                    <Globe className="w-4 h-4" /> Twitter
                  </button>
                  <button className="flex items-center gap-3 px-4 py-2.5 bg-[#0A66C2]/10 text-[#0A66C2] rounded-lg hover:bg-[#0A66C2] hover:text-white transition-all text-sm font-medium">
                    <ExternalLink className="w-4 h-4" /> LinkedIn
                  </button>
                  <button className="flex items-center gap-3 px-4 py-2.5 bg-[#1877F2]/10 text-[#1877F2] rounded-lg hover:bg-[#1877F2] hover:text-white transition-all text-sm font-medium">
                    <Globe className="w-4 h-4" /> Facebook
                  </button>
                  <button className="flex items-center gap-3 px-4 py-2.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-all text-sm font-medium">
                    <Share2 className="w-4 h-4" /> Copy Link
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-y border-gray-100 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-10">
          <div className="flex flex-col sm:flex-row items-start gap-5">
            <Image src={post.author.avatar} alt={post.author.name} width={72} height={72} className="rounded-xl shrink-0" />
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h3 className="font-bold text-gray-900 text-lg">{post.author.name}</h3>
                <span className="text-xs text-gray-400 bg-gray-200 px-2 py-0.5 rounded-md">{post.author.role}</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">{post.author.bio}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-bold text-gray-900">Related Articles</h2>
            <Link href="/blog" className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedPosts.map((rp, i) => (
              <motion.div
                key={rp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link href={`/blog/${rp.id}`} className="group block bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-blue-200 hover:shadow-lg transition-all duration-300">
                  <div className="overflow-hidden aspect-[16/10]">
                    <Image src={rp.image} alt={rp.title} width={300} height={200} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-gray-400 mb-2">{rp.date}</p>
                    <h3 className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">{rp.title}</h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
