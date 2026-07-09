"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Calendar, Clock, ChevronLeft, ChevronRight, Search, ArrowRight } from "lucide-react"
import SectionHeading from "@/components/SectionHeading"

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

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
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
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative overflow-hidden py-32 md:py-40">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6"
          >
            Our Blog
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xl text-blue-100 max-w-2xl mx-auto"
          >
            Insights, tutorials, and thought leadership from our team of experts
          </motion.p>
        </div>
      </section>

      {/* Search & Categories */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-8">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts + Sidebar */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {filteredPosts.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-gray-500 text-lg">No articles found matching your search.</p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-8">
                  {filteredPosts.map((post, i) => (
                    <motion.article
                      key={post.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 card-hover group"
                    >
                      <div className="overflow-hidden h-48">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" /> {post.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" /> {post.readTime}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-3 inline-block">
                          {post.category}
                        </span>
                        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <img
                              src={post.author.avatar}
                              alt={post.author.name}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                            <span className="text-sm font-medium text-gray-700">{post.author.name}</span>
                          </div>
                          <a href="#" className="text-blue-600 hover:text-blue-700 transition-colors">
                            <ArrowRight className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}

              {/* Pagination */}
              <div className="flex items-center justify-center gap-4 mt-12">
                <button className="flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 text-gray-600 hover:bg-gray-100 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed">
                  <ChevronLeft className="w-4 h-4" /> Previous
                </button>
                <div className="flex gap-2">
                  <span className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-center font-medium text-sm">
                    1
                  </span>
                  <span className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center font-medium text-sm hover:bg-gray-200 transition-colors cursor-pointer">
                    2
                  </span>
                  <span className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center font-medium text-sm hover:bg-gray-200 transition-colors cursor-pointer">
                    3
                  </span>
                </div>
                <button className="flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 text-gray-600 hover:bg-gray-100 transition-all font-medium">
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-10">
              {/* Categories */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-6">Categories</h3>
                <ul className="space-y-4">
                  {sidebarCategories.map((cat) => (
                    <li key={cat.name}>
                      <button
                        onClick={() => setActiveCategory(cat.name)}
                        className="flex items-center justify-between w-full text-gray-600 hover:text-blue-600 transition-colors group"
                      >
                        <span className="group-hover:translate-x-1 transition-transform">{cat.name}</span>
                        <span className="text-sm bg-gray-100 px-2.5 py-1 rounded-full text-gray-500">{cat.count}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Recent Posts */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-6">Recent Posts</h3>
                <ul className="space-y-5">
                  {recentPosts.map((post) => (
                    <li key={post.id}>
                      <a href="#" className="flex gap-4 group">
                        <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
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
                          <p className="text-xs text-gray-500 mt-1">{post.date}</p>
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Tags */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-6">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {allTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 bg-gray-100 text-gray-600 text-sm rounded-full hover:bg-blue-50 hover:text-blue-600 transition-colors cursor-pointer"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}
