"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { BookOpen, Code, FileText, Search, ChevronRight, ArrowRight, ExternalLink, Command, Layers, Zap, Shield, Settings, Database, Globe, Cpu } from "lucide-react"

const categories = ["All", "Getting Started", "Guides", "API Reference", "Tutorials", "Best Practices"]

const docs = [
  {
    title: "Quick Start Guide",
    category: "Getting Started",
    desc: "Get up and running in under 10 minutes with our platform",
    icon: Zap,
    readTime: "5 min",
    sections: ["Installation", "Configuration", "First API Call", "Next Steps"],
  },
  {
    title: "Platform Overview",
    category: "Getting Started",
    desc: "Understand the architecture and core concepts of our platform",
    icon: Layers,
    readTime: "8 min",
    sections: ["System Architecture", "Core Components", "Data Flow", "Security Model"],
  },
  {
    title: "Authentication Guide",
    category: "Guides",
    desc: "Implement secure authentication in your applications",
    icon: Shield,
    readTime: "10 min",
    sections: ["API Keys", "OAuth 2.0", "JWT Tokens", "Session Management"],
  },
  {
    title: "REST API Reference",
    category: "API Reference",
    desc: "Complete documentation for all REST API endpoints",
    icon: Code,
    readTime: "20 min",
    sections: ["Endpoints", "Request/Response Formats", "Error Codes", "Rate Limiting"],
  },
  {
    title: "Webhook Integration",
    category: "Guides",
    desc: "Set up and manage webhooks for real-time events",
    icon: Globe,
    readTime: "7 min",
    sections: ["Webhook Setup", "Event Types", "Payload Format", "Retry Logic"],
  },
  {
    title: "Database Schema",
    category: "API Reference",
    desc: "Understanding our data models and relationships",
    icon: Database,
    readTime: "12 min",
    sections: ["Core Models", "Relationships", "Indexes", "Migrations"],
  },
  {
    title: "Deployment Guide",
    category: "Guides",
    desc: "Deploy your application to production with confidence",
    icon: Settings,
    readTime: "15 min",
    sections: ["Environment Setup", "CI/CD Pipeline", "Monitoring", "Scaling"],
  },
  {
    title: "SDK Documentation",
    category: "API Reference",
    desc: "Language-specific SDK references and examples",
    icon: Command,
    readTime: "10 min",
    sections: ["JavaScript SDK", "Python SDK", "Go SDK", "Java SDK"],
  },
  {
    title: "Performance Optimization",
    category: "Best Practices",
    desc: "Best practices for optimizing your application performance",
    icon: Cpu,
    readTime: "12 min",
    sections: ["Caching Strategies", "Query Optimization", "CDN Setup", "Load Testing"],
  },
]

export default function Documentation() {
  const [search, setSearch] = useState("")
  const [activeCat, setActiveCat] = useState("All")

  const filtered = docs.filter((d) => {
    const matchCat = activeCat === "All" || d.category === activeCat
    const matchSearch = d.title.toLowerCase().includes(search.toLowerCase()) || d.desc.toLowerCase().includes(search.toLowerCase())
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
            Documentation
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Everything You Need to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-blue-200">
              Build
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-blue-100 max-w-2xl mx-auto mb-8"
          >
            Comprehensive guides, API references, and tutorials to help you build amazing products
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
              placeholder="Search documentation..."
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
              <p className="text-gray-900 text-lg font-medium mb-2">No results found</p>
              <p className="text-gray-500">Try a different search term or category.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((doc, i) => (
                <motion.div
                  key={doc.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group bg-white rounded-xl border border-gray-200 p-6 hover:border-blue-200 hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                      <doc.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-md">{doc.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{doc.title}</h3>
                  <p className="text-gray-500 text-sm mb-4">{doc.desc}</p>
                  <ul className="space-y-1.5 mb-4">
                    {doc.sections.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-xs text-gray-400">
                        <ChevronRight className="w-3 h-3 text-gray-300" />
                        {s}
                      </li>
                    ))}
                  </ul>
                  <span className="text-blue-600 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read Documentation <ArrowRight className="w-4 h-4" />
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
