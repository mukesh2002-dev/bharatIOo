"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Calendar, Clock, Search, ArrowRight, ChevronRight } from "lucide-react"

const categories = ["All", "Technology", "Design", "Business", "AI & ML", "Cloud"]

const posts = [
  {
    id: 1,
    title: "The Future of Web Development: What's Coming in 2026",
    excerpt: "Explore the cutting-edge trends shaping the web development landscape, from AI-powered development to WebAssembly breakthroughs.",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop",
    date: "Mar 15, 2026",
    readTime: "5 min read",
    author: { name: "Alex Chen", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face" },
  },
  {
    id: 2,
    title: "Designing for Accessibility: A Developer's Guide",
    excerpt: "Learn how to create inclusive digital experiences that work for everyone, with practical tips and real-world examples.",
    category: "Design",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
    date: "Mar 10, 2026",
    readTime: "7 min read",
    author: { name: "Emily Rodriguez", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face" },
  },
  {
    id: 3,
    title: "Scaling Your Business with Cloud-Native Architecture",
    excerpt: "Discover how cloud-native technologies can help your business scale efficiently while reducing operational costs.",
    category: "Cloud",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
    date: "Mar 5, 2026",
    readTime: "6 min read",
    author: { name: "Marcus Johnson", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=face" },
  },
  {
    id: 4,
    title: "AI in Enterprise: Real-World Applications and ROI",
    excerpt: "A deep dive into how enterprises are leveraging AI to drive real business value and measurable returns on investment.",
    category: "AI & ML",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&h=400&fit=crop",
    date: "Feb 28, 2026",
    readTime: "8 min read",
    author: { name: "David Kim", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" },
  },
  {
    id: 5,
    title: "Digital Transformation: A Strategic Roadmap for 2026",
    excerpt: "A comprehensive guide to planning and executing a successful digital transformation strategy for your organization.",
    category: "Business",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    date: "Feb 20, 2026",
    readTime: "6 min read",
    author: { name: "Sarah Williams", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face" },
  },
  {
    id: 6,
    title: "Building Resilient Microservices with Kubernetes",
    excerpt: "Best practices for designing, deploying, and managing microservices architectures using Kubernetes in production.",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=600&h=400&fit=crop",
    date: "Feb 14, 2026",
    readTime: "9 min read",
    author: { name: "Alex Chen", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face" },
  },
]

const sidebarCategories = [
  { name: "Technology", count: 18 },
  { name: "Design", count: 12 },
  { name: "Business", count: 9 },
  { name: "AI & ML", count: 15 },
  { name: "Cloud", count: 11 },
  { name: "Cybersecurity", count: 7 },
]

const recentPosts = posts.slice(0, 4)

const allTags = ["React", "Next.js", "TypeScript", "AWS", "AI", "Design", "Kubernetes", "Python", "DevOps", "Cloud", "Mobile", "Security"]

const categoryColors: Record<string, string> = {
  Technology: "bg-blue-50 text-blue-600",
  Design: "bg-purple-50 text-purple-600",
  Business: "bg-emerald-50 text-emerald-600",
  "AI & ML": "bg-amber-50 text-amber-600",
  Cloud: "bg-cyan-50 text-cyan-600",
}

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredPosts = posts.filter((post) => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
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
            Our Blog
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Insights &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-blue-200">
              Thought Leadership
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed"
          >
            Insights, tutorials, and thought leadership from our team of experts
          </motion.p>
        </div>
      </section>

      <section className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900 text-sm"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              {filteredPosts.length === 0 ? (
                <div className="text-center py-20">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
                    <Search className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-900 text-lg font-medium mb-2">No articles found</p>
                  <p className="text-gray-500">Try adjusting your search or filter.</p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-6">
                  {filteredPosts.map((post, i) => (
                    <motion.div
                      key={post.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.5, delay: i * 0.08 }}
                    >
                      <Link
                        href={`/blog/${post.id}`}
                        className="group block bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-blue-200 hover:shadow-lg transition-all duration-300 h-full"
                      >
                        <div className="overflow-hidden aspect-[16/10]">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-5">
                          <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" /> {post.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" /> {post.readTime}
                            </span>
                          </div>
                          <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-md mb-3 ${categoryColors[post.category] || "bg-gray-50 text-gray-600"}`}>
                            {post.category}
                          </span>
                          <h3 className="text-base font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                            {post.title}
                          </h3>
                          <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">
                            {post.excerpt}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <img
                                src={post.author.avatar}
                                alt={post.author.name}
                                className="w-7 h-7 rounded-full object-cover ring-2 ring-gray-100"
                              />
                              <span className="text-sm text-gray-600">{post.author.name}</span>
                            </div>
                            <span className="text-blue-600 group-hover:translate-x-1 transition-transform">
                              <ArrowRight className="w-4 h-4" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-center gap-3 mt-12">
                <button className="px-5 py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all text-sm font-medium disabled:opacity-50">
                  Previous
                </button>
                <div className="flex gap-1.5">
                  <span className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center font-medium text-sm shadow-md">
                    1
                  </span>
                  <span className="w-9 h-9 rounded-lg bg-gray-100 text-gray-600 flex items-center justify-center font-medium text-sm hover:bg-gray-200 transition-colors cursor-pointer">
                    2
                  </span>
                  <span className="w-9 h-9 rounded-lg bg-gray-100 text-gray-600 flex items-center justify-center font-medium text-sm hover:bg-gray-200 transition-colors cursor-pointer">
                    3
                  </span>
                </div>
                <button className="px-5 py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all text-sm font-medium">
                  Next
                </button>
              </div>
            </div>

            <aside className="space-y-8">
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="text-base font-bold text-gray-900 mb-5 flex items-center gap-2">
                  <span className="w-1 h-5 bg-blue-600 rounded-full" />
                  Categories
                </h3>
                <ul className="space-y-2">
                  {sidebarCategories.map((cat) => (
                    <li key={cat.name}>
                      <button
                        onClick={() => setActiveCategory(cat.name)}
                        className="flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all group text-sm"
                      >
                        <span>{cat.name}</span>
                        <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-md text-gray-500 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">{cat.count}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="text-base font-bold text-gray-900 mb-5 flex items-center gap-2">
                  <span className="w-1 h-5 bg-blue-600 rounded-full" />
                  Recent Posts
                </h3>
                <ul className="space-y-4">
                  {recentPosts.map((post) => (
                    <li key={post.id}>
                      <Link href={`/blog/${post.id}`} className="flex gap-3 group">
                        <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                            {post.title}
                          </p>
                          <p className="text-xs text-gray-400 mt-1">{post.date}</p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="text-base font-bold text-gray-900 mb-5 flex items-center gap-2">
                  <span className="w-1 h-5 bg-blue-600 rounded-full" />
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {allTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors cursor-pointer font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}
