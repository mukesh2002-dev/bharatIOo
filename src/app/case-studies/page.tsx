"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, CheckCircle, BarChart3, TrendingUp, Shield, DollarSign, Users, Zap, Target, ChevronRight } from "lucide-react"

const filters = ["All", "FinTech", "Healthcare", "Retail", "Enterprise", "AI"]

const caseStudies = [
  {
    title: "FinFlow Banking Platform",
    client: "FinFlow Financial",
    industry: "FinTech",
    tagline: "Modernizing digital banking for 2M+ users",
    result: "99.99% uptime, 40% faster transactions",
    savings: "$12M annual infrastructure savings",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=600&h=400&fit=crop",
    logo: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=100&h=100&fit=crop",
    metrics: [
      { icon: TrendingUp, value: "2M+", label: "Active Users" },
      { icon: Shield, value: "99.99%", label: "Platform Uptime" },
      { icon: Zap, value: "40%", label: "Faster Transactions" },
      { icon: DollarSign, value: "$12M", label: "Annual Savings" },
    ],
    challenge: "FinFlow's legacy monolithic banking platform couldn't scale to meet growing customer demand. Frequent outages, slow transaction processing, and a poor mobile experience were driving users to competitors.",
    solution: "Architected a cloud-native microservices platform on AWS with real-time data pipelines, AI-powered fraud detection, and a React Native mobile app. Implemented CI/CD pipelines and automated infrastructure management.",
    results: [
      "Achieved 99.99% platform uptime with auto-scaling infrastructure",
      "Reduced transaction processing time by 40%",
      "Saved $12M annually in infrastructure and operational costs",
      "Launched mobile app with 4.8 star rating across app stores",
    ],
    slug: "/portfolio/1",
  },
  {
    title: "HealthTrack Mobile App",
    client: "HealthTrack Inc.",
    industry: "Healthcare",
    tagline: "Connecting 500K+ patients with healthcare providers",
    result: "500K+ users, 4.8 app rating",
    savings: "35% increase in patient engagement",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop",
    logo: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=100&h=100&fit=crop",
    metrics: [
      { icon: Users, value: "500K+", label: "Active Users" },
      { icon: TrendingUp, value: "35%", label: "Patient Engagement" },
      { icon: Shield, value: "HIPAA", label: "Compliant" },
      { icon: BarChart3, value: "4.8", label: "App Store Rating" },
    ],
    challenge: "HealthTrack needed a unified mobile platform integrating with multiple EHR systems while maintaining strict HIPAA compliance. Patients struggled with fragmented healthcare communication and appointment management.",
    solution: "Developed a cross-platform React Native app with end-to-end encryption, offline-first architecture, and standardized EHR API integrations. Implemented AI-powered symptom checking and smart appointment scheduling.",
    results: [
      "Connected 500K+ patients across 200+ healthcare facilities",
      "Increased patient engagement scores by 35%",
      "Achieved 4.8 star rating on iOS and Android app stores",
      "Reduced no-show appointments by 28% with smart reminders",
    ],
    slug: "/portfolio/2",
  },
  {
    title: "AI Retail Analytics Platform",
    client: "ShopSmart Retail",
    industry: "Retail",
    tagline: "95% demand forecast accuracy across 500+ stores",
    result: "95% forecast accuracy, $30M annual savings",
    savings: "25% inventory reduction",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    logo: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100&h=100&fit=crop",
    metrics: [
      { icon: TrendingUp, value: "95%", label: "Forecast Accuracy" },
      { icon: DollarSign, value: "$30M+", label: "Annual Savings" },
      { icon: BarChart3, value: "25%", label: "Inventory Reduction" },
      { icon: Target, value: "500+", label: "Stores" },
    ],
    challenge: "ShopSmart was losing $50M+ annually due to stockouts and overstock across their 500+ store network. Their legacy forecasting system was inaccurate and couldn't process real-time sales data.",
    solution: "Built an end-to-end ML pipeline using TensorFlow for demand forecasting, BigQuery for data warehousing, and custom dashboards for real-time inventory visualization across all store locations.",
    results: [
      "Achieved 95% demand forecast accuracy across all categories",
      "Reduced inventory carrying costs by 25%",
      "Saved $30M+ annually from reduced stockouts and overstock",
      "Deployed across 500+ stores with real-time data sync",
    ],
    slug: "/portfolio/4",
  },
  {
    title: "CloudSync Enterprise",
    client: "DataSync Corp",
    industry: "Enterprise",
    tagline: "Multi-cloud data sync processing 50TB+ daily",
    result: "50TB+ daily, 0% data loss",
    savings: "45% cloud cost reduction",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
    logo: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=100&h=100&fit=crop",
    metrics: [
      { icon: BarChart3, value: "50TB+", label: "Daily Data" },
      { icon: Shield, value: "0%", label: "Data Loss" },
      { icon: Zap, value: "3x", label: "Faster Migrations" },
      { icon: DollarSign, value: "45%", label: "Cost Savings" },
    ],
    challenge: "DataSync Corp needed to help enterprises manage data across AWS, Azure, and GCP without vendor lock-in. Existing solutions were too complex and didn't guarantee data consistency across cloud providers.",
    solution: "Designed a distributed data replication system with Kubernetes operators and custom Terraform providers. The platform provides real-time sync with conflict resolution, rollback capabilities, and comprehensive audit logging.",
    results: [
      "Processes 50TB+ of data daily across multi-cloud environments",
      "Achieved zero data loss with automated disaster recovery",
      "Reduced cloud infrastructure costs by 45%",
      "Accelerated cloud migrations by 3x with automated workflows",
    ],
    slug: "/portfolio/3",
  },
]

export default function CaseStudies() {
  const [activeFilter, setActiveFilter] = useState("All")

  const filtered = activeFilter === "All" ? caseStudies : caseStudies.filter((cs) => cs.industry === activeFilter)

  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-300/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 bg-white/20 text-white text-sm font-semibold rounded-full backdrop-blur-sm mb-6"
          >
            Case Studies
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
          >
            Real Projects,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-blue-200">
              Real Results
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed"
          >
            See how we've helped businesses transform their digital operations and achieve measurable outcomes
          </motion.p>
        </div>
      </section>

      <section className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeFilter === f
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-10">
            {filtered.map((cs, i) => (
              <motion.div
                key={cs.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link
                  href={cs.slug}
                  className="group block bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-blue-200 hover:shadow-xl transition-all duration-300"
                >
                  <div className="grid md:grid-cols-5">
                    <div className="md:col-span-2 overflow-hidden">
                      <img
                        src={cs.image}
                        alt={cs.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 min-h-[250px]"
                      />
                    </div>
                    <div className="md:col-span-3 p-6 md:p-8 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="bg-blue-50 text-blue-600 text-xs font-semibold px-2.5 py-1 rounded-md">
                          {cs.industry}
                        </span>
                        <span className="text-gray-400 text-sm">{cs.client}</span>
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {cs.title}
                      </h3>
                      <p className="text-gray-500 text-sm mb-4">{cs.tagline}</p>
                      <p className="text-gray-600 text-sm leading-relaxed mb-5 line-clamp-2">
                        {cs.challenge}
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                        {cs.metrics.map((m) => (
                          <div key={m.label} className="bg-gray-50 rounded-lg p-3 text-center">
                            <m.icon className="w-4 h-4 text-blue-600 mx-auto mb-1" />
                            <p className="text-lg font-bold text-gray-900">{m.value}</p>
                            <p className="text-xs text-gray-500">{m.label}</p>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-blue-600 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                          Read Full Case Study <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Build Your Success Story?</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">Let's discuss how we can help your business achieve measurable results with our enterprise digital solutions.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3 bg-white text-blue-600 rounded-xl hover:bg-blue-50 transition-all font-semibold shadow-lg">
            Start a Conversation <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
