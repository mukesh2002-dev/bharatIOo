"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Calendar } from "lucide-react"
import SectionHeading from "./SectionHeading"
import Link from "next/link"

const posts = [
  {
    title: "The Future of AI in Enterprise Software Development",
    excerpt: "Explore how artificial intelligence is reshaping enterprise software and what it means for businesses in 2025 and beyond.",
    category: "AI & Technology",
    date: "Mar 15, 2025",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
  },
  {
    title: "Cloud Migration: A Step-by-Step Guide for Businesses",
    excerpt: "A comprehensive guide to planning and executing a successful cloud migration strategy for your organization.",
    category: "Cloud Computing",
    date: "Feb 28, 2025",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
  },
  {
    title: "UX Design Trends That Will Dominate in 2025",
    excerpt: "From micro-interactions to AI-driven personalization, discover the UX trends shaping digital experiences this year.",
    category: "UI/UX Design",
    date: "Feb 10, 2025",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=400&fit=crop",
  },
]

export default function BlogSection() {
  return (
    <section id="blog" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Latest Insights"
          subtitle="Thought leadership, industry trends, and practical guides from our team of experts."
        />
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {posts.map((post, i) => (
            <Link href={`/blog/${i + 1}`} key={post.title}>
              <motion.article
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="group rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="relative overflow-hidden aspect-[16/10]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    width={600}
                    height={375}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-blue-600 backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{post.excerpt}</p>
                </div>
              </motion.article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}