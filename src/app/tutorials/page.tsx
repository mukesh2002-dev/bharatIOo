"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Play, Clock, BarChart3, Users, ChevronRight, ArrowRight, BookOpen, Code, Layers, Zap, Filter, Star } from "lucide-react"

const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"]

const tutorials = [
  {
    title: "Building Your First Web Application",
    desc: "A comprehensive beginner-friendly guide to building modern web applications from scratch using React and Node.js.",
    level: "Beginner",
    duration: "45 min",
    icon: BookOpen,
    lessons: 8,
    rating: 4.8,
    students: 1250,
    topics: ["Environment Setup", "React Basics", "API Integration", "Deployment"],
    author: "Alex Chen",
  },
  {
    title: "REST API Design Best Practices",
    desc: "Learn how to design scalable and maintainable REST APIs with proper versioning, error handling, and documentation.",
    level: "Intermediate",
    duration: "60 min",
    icon: Code,
    lessons: 10,
    rating: 4.9,
    students: 980,
    topics: ["API Design Principles", "Authentication", "Rate Limiting", "Documentation"],
    author: "Marcus Johnson",
  },
  {
    title: "Cloud Deployment & DevOps",
    desc: "Master cloud deployment strategies, CI/CD pipelines, and infrastructure as code with AWS and Kubernetes.",
    level: "Advanced",
    duration: "90 min",
    icon: Layers,
    lessons: 12,
    rating: 4.7,
    students: 750,
    topics: ["AWS Services", "Docker & K8s", "CI/CD Pipelines", "Monitoring"],
    author: "Sarah Williams",
  },
  {
    title: "Introduction to Machine Learning",
    desc: "Get started with machine learning fundamentals, from data preprocessing to model deployment using Python and scikit-learn.",
    level: "Beginner",
    duration: "60 min",
    icon: Zap,
    lessons: 8,
    rating: 4.8,
    students: 1500,
    topics: ["ML Concepts", "Data Preparation", "Model Training", "Evaluation"],
    author: "David Kim",
  },
  {
    title: "Advanced TypeScript Patterns",
    desc: "Deep dive into advanced TypeScript features including generics, conditional types, mapped types, and decorators.",
    level: "Advanced",
    duration: "75 min",
    icon: Code,
    lessons: 10,
    rating: 4.6,
    students: 620,
    topics: ["Generics", "Utility Types", "Decorators", "Module Resolution"],
    author: "Alex Chen",
  },
  {
    title: "Mobile App Development with React Native",
    desc: "Build cross-platform mobile applications with React Native, from setup to App Store deployment.",
    level: "Intermediate",
    duration: "90 min",
    icon: Layers,
    lessons: 12,
    rating: 4.7,
    students: 890,
    topics: ["React Native Basics", "Navigation", "State Management", "Publishing"],
    author: "Emily Rodriguez",
  },
  {
    title: "Database Design & Optimization",
    desc: "Learn database design principles, query optimization, indexing strategies, and data modeling for high-performance applications.",
    level: "Intermediate",
    duration: "60 min",
    icon: BarChart3,
    lessons: 9,
    rating: 4.5,
    students: 720,
    topics: ["Data Modeling", "SQL Optimization", "Indexing", "Sharding"],
    author: "Marcus Johnson",
  },
  {
    title: "GraphQL API Development",
    desc: "Build flexible and efficient APIs with GraphQL, including schema design, resolvers, and subscription handling.",
    level: "Advanced",
    duration: "75 min",
    icon: Code,
    lessons: 10,
    rating: 4.8,
    students: 580,
    topics: ["Schema Design", "Resolvers", "Subscriptions", "Security"],
    author: "Sarah Williams",
  },
  {
    title: "UI/UX Design Fundamentals",
    desc: "Learn the principles of user interface and user experience design, from wireframing to prototyping and user testing.",
    level: "Beginner",
    duration: "45 min",
    icon: BookOpen,
    lessons: 7,
    rating: 4.9,
    students: 1650,
    topics: ["Design Principles", "Wireframing", "Prototyping", "User Testing"],
    author: "Emily Rodriguez",
  },
]

const levelColors: Record<string, string> = {
  Beginner: "bg-green-50 text-green-600",
  Intermediate: "bg-amber-50 text-amber-600",
  Advanced: "bg-red-50 text-red-600",
}

export default function Tutorials() {
  const [activeLevel, setActiveLevel] = useState("All Levels")
  const [search, setSearch] = useState("")

  const filtered = tutorials.filter((t) => {
    const matchLevel = activeLevel === "All Levels" || t.level === activeLevel
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.desc.toLowerCase().includes(search.toLowerCase())
    return matchLevel && matchSearch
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
            Tutorials
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Learn at Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-blue-200">
              Own Pace
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-blue-100 max-w-2xl mx-auto mb-8"
          >
            Expert-led tutorials covering web development, cloud architecture, AI/ML, and more
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative max-w-xl mx-auto"
          >
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search tutorials..."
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
            {levels.map((l) => (
              <button
                key={l}
                onClick={() => setActiveLevel(l)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeLevel === l ? "bg-blue-600 text-white shadow-md" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {l}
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
                <Filter className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-900 text-lg font-medium mb-2">No tutorials found</p>
              <p className="text-gray-500">Try adjusting your filters or search term.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((t, i) => (
                <motion.div
                  key={t.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group bg-white rounded-xl border border-gray-200 p-6 hover:border-blue-200 hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                      <Play className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-md ${levelColors[t.level]}`}>{t.level}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{t.title}</h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">{t.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {t.topics.map((topic) => (
                      <span key={topic} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">{topic}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-400 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {t.duration}</span>
                      <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {t.lessons} lessons</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span>{t.rating}</span>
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
