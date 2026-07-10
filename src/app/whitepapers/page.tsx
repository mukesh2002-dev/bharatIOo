"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { FileText, Download, Clock, BookOpen, Search, ChevronRight, ArrowRight, Eye, TrendingUp, Shield, Cpu } from "lucide-react"

const categories = ["All", "Cloud Computing", "Artificial Intelligence", "Digital Transformation", "Cybersecurity"]

const whitepapers = [
  {
    title: "The Future of Cloud Computing in Enterprise",
    desc: "Comprehensive analysis of cloud adoption trends, multi-cloud strategies, and the future of enterprise infrastructure. Includes insights from 500+ CIOs and CTOs across Fortune 500 companies.",
    category: "Cloud Computing",
    icon: Cpu,
    pages: 32,
    readTime: "25 min",
    downloads: 12450,
    date: "Feb 2026",
    author: "Marcus Johnson, Cloud Architect",
    topics: ["Multi-Cloud Strategy", "Cost Optimization", "Security & Compliance", "Migration Best Practices"],
  },
  {
    title: "AI in Enterprise: A Practical Implementation Guide",
    desc: "A step-by-step guide to implementing AI solutions that drive real business value. Covers use case identification, model development, deployment strategies, and ROI measurement frameworks.",
    category: "Artificial Intelligence",
    icon: TrendingUp,
    pages: 38,
    readTime: "30 min",
    downloads: 9870,
    date: "Jan 2026",
    author: "David Kim, AI/ML Lead",
    topics: ["Use Case Selection", "Data Strategy", "Model Deployment", "ROI Measurement"],
  },
  {
    title: "Digital Transformation Roadmap 2026",
    desc: "A strategic framework for modernizing your business operations, technology stack, and organizational culture to thrive in the digital age. Based on 200+ successful transformations.",
    category: "Digital Transformation",
    icon: Shield,
    pages: 28,
    readTime: "20 min",
    downloads: 15230,
    date: "Mar 2026",
    author: "Sarah Williams, Digital Strategy Director",
    topics: ["Assessment Framework", "Technology Modernization", "Change Management", "KPI Definition"],
  },
  {
    title: "Enterprise Cybersecurity Best Practices",
    desc: "A comprehensive guide to protecting your enterprise from modern cyber threats. Covers zero-trust architecture, incident response, compliance, and security awareness training programs.",
    category: "Cybersecurity",
    icon: Shield,
    pages: 35,
    readTime: "28 min",
    downloads: 11200,
    date: "Feb 2026",
    author: "James Chen, CISO",
    topics: ["Zero Trust Architecture", "Incident Response", "Compliance Frameworks", "Security Training"],
  },
  {
    title: "Kubernetes in Production: Lessons Learned",
    desc: "Real-world lessons from running Kubernetes clusters at scale for enterprise customers. Covers cluster design, networking, storage, monitoring, and cost management strategies.",
    category: "Cloud Computing",
    icon: Cpu,
    pages: 25,
    readTime: "18 min",
    downloads: 8750,
    date: "Dec 2025",
    author: "Marcus Johnson, Cloud Architect",
    topics: ["Cluster Architecture", "Networking", "Storage Patterns", "Monitoring & Cost"],
  },
  {
    title: "Generative AI for Enterprise Applications",
    desc: "Explore how generative AI is transforming enterprise operations, from automated content generation to intelligent process automation and personalized customer experiences.",
    category: "Artificial Intelligence",
    icon: TrendingUp,
    pages: 30,
    readTime: "22 min",
    downloads: 13450,
    date: "Mar 2026",
    author: "David Kim, AI/ML Lead",
    topics: ["LLM Integration", "Prompt Engineering", "Fine-Tuning", "Ethical AI"],
  },
]

export default function Whitepapers() {
  const [activeCat, setActiveCat] = useState("All")
  const [search, setSearch] = useState("")

  const filtered = whitepapers.filter((w) => {
    const matchCat = activeCat === "All" || w.category === activeCat
    const matchSearch = w.title.toLowerCase().includes(search.toLowerCase()) || w.desc.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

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
            Whitepapers
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            In-Depth Research &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-blue-200">
              Analysis
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-blue-100 max-w-2xl mx-auto mb-8"
          >
            Expert insights, industry research, and strategic frameworks to help you make informed decisions
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative max-w-xl mx-auto"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search whitepapers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-blue-200 outline-none focus:bg-white/20 focus:border-white/30 transition-all"
            />
          </motion.div>
        </div>
      </section>

      <section className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeCat === cat ? "bg-blue-600 text-white shadow-md" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-900 text-lg font-medium mb-2">No whitepapers found</p>
              <p className="text-gray-500">Try adjusting your search or filter.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {filtered.map((wp, i) => (
                <motion.div
                  key={wp.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group bg-white rounded-xl border border-gray-200 p-6 hover:border-blue-200 hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                      <wp.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{wp.title}</h3>
                          <p className="text-xs text-blue-600 font-medium mt-0.5">{wp.category}</p>
                        </div>
                        <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-md shrink-0">{wp.date}</span>
                      </div>
                      <p className="text-gray-500 text-sm mb-3 line-clamp-2">{wp.desc}</p>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {wp.topics.map((t) => (
                          <span key={t} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">{t}</span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-400">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> {wp.pages} pages</span>
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {wp.readTime}</span>
                          <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {wp.downloads.toLocaleString()} downloads</span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white text-xs font-medium rounded-lg hover:bg-blue-700 transition-colors">
                          <Download className="w-3.5 h-3.5" /> Download PDF
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
