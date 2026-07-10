"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Download, Image, FileText, Film, Palette, ChevronRight, ArrowRight, ExternalLink, Search } from "lucide-react"

const categories = ["All", "Brand Assets", "Marketing", "Media"]

const assets = [
  {
    title: "Brand Guidelines",
    desc: "Complete brand identity guidelines including logo usage, color palette, typography, and brand voice specifications for consistent brand representation.",
    category: "Brand Assets",
    icon: Palette,
    format: "PDF",
    size: "12 MB",
    items: ["Logo Usage Rules", "Color Palette", "Typography", "Brand Voice", "Tone Guidelines"],
  },
  {
    title: "Primary Logo Pack",
    desc: "Our primary logo in multiple formats and color variations including full color, white, and black versions optimized for digital and print use.",
    category: "Brand Assets",
    icon: Image,
    format: "SVG, PNG, EPS",
    size: "8 MB",
    items: ["Full Color - Horizontal", "Full Color - Vertical", "White Version", "Black Version", "Icon Only"],
  },
  {
    title: "Press Release Template",
    desc: "Standard press release template formatted for media distribution. Includes boilerplate, formatting guidelines, and distribution checklist.",
    category: "Media",
    icon: FileText,
    format: "DOCX, PDF",
    size: "3 MB",
    items: ["Press Release Template", "Media Kit Overview", "Distribution Checklist", "Media Contact Info"],
  },
  {
    title: "Product Screenshots",
    desc: "High-resolution product screenshots and UI mockups for use in articles, presentations, and marketing materials. Includes various device frames.",
    category: "Marketing",
    icon: Image,
    format: "PNG, JPG",
    size: "45 MB",
    items: ["Dashboard Screenshots", "Mobile App Mockups", "Feature Highlights", "Device Frames", "Hero Images"],
  },
  {
    title: "Company Fact Sheet",
    desc: "One-page company overview with key facts, metrics, leadership information, and achievement highlights for media and partner communications.",
    category: "Media",
    icon: FileText,
    format: "PDF",
    size: "2 MB",
    items: ["Company Overview", "Key Metrics", "Leadership Team", "Client Highlights", "Awards & Recognition"],
  },
  {
    title: "Brand Video Assets",
    desc: "Branded video assets including intro sequences, lower thirds, transitions, and background animations for video production and presentations.",
    category: "Marketing",
    icon: Film,
    format: "MP4, MOV",
    size: "120 MB",
    items: ["Intro Animation", "Lower Thirds", "Transition Effects", "Background Loops", "Logo Animation"],
  },
  {
    title: "Social Media Kit",
    desc: "Pre-sized social media graphics for all major platforms including LinkedIn, Twitter, Facebook, and Instagram. Includes cover photos and post templates.",
    category: "Marketing",
    icon: Image,
    format: "PNG, PSD",
    size: "25 MB",
    items: ["LinkedIn Assets", "Twitter/X Assets", "Facebook Assets", "Instagram Assets", "Post Templates"],
  },
  {
    title: "Icon & Illustration Set",
    desc: "Complete set of brand icons and illustrations in various sizes and formats. Includes UI icons, concept illustrations, and infographic elements.",
    category: "Brand Assets",
    icon: Palette,
    format: "SVG, PNG, AI",
    size: "15 MB",
    items: ["UI Icons (50+)", "Concept Illustrations", "Infographic Elements", "Pattern Assets", "Emoji Set"],
  },
]

export default function PressKit() {
  const [activeCat, setActiveCat] = useState("All")
  const [search, setSearch] = useState("")

  const filtered = assets.filter((a) => {
    const matchCat = activeCat === "All" || a.category === activeCat
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase()) || a.desc.toLowerCase().includes(search.toLowerCase())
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
            Press Kit
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Media Resources &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-blue-200">
              Brand Assets
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-blue-100 max-w-2xl mx-auto mb-8"
          >
            Everything you need for media coverage, presentations, and marketing materials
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
              placeholder="Search assets..."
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
              <p className="text-gray-900 text-lg font-medium mb-2">No assets found</p>
              <p className="text-gray-500">Try adjusting your search or filter.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {filtered.map((asset, i) => (
                <motion.div
                  key={asset.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group bg-white rounded-xl border border-gray-200 p-6 hover:border-blue-200 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                        <asset.icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{asset.title}</h3>
                        <span className="text-xs text-blue-600 font-medium">{asset.category}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400 shrink-0">
                      <span className="bg-gray-100 px-2 py-1 rounded">{asset.format}</span>
                      <span>{asset.size}</span>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm mb-4">{asset.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {asset.items.map((item) => (
                      <span key={item} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">{item}</span>
                    ))}
                  </div>
                  <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-all shadow-sm">
                    <Download className="w-4 h-4" /> Download
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Media Inquiries</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">For press and media inquiries, please reach out to our communications team. We typically respond within 24 hours.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3 bg-white text-blue-600 rounded-xl hover:bg-blue-50 transition-all font-semibold shadow-lg">
            Contact Media Team <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
