"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import SectionHeading from "./SectionHeading"
import Link from "next/link"

const studies = [
  {
    title: "Scaling E-Commerce Platform to 10M Users",
    category: "Cloud & Infrastructure",
    description: "Migrated a monolithic e-commerce platform to a microservices architecture on AWS, resulting in 99.99% uptime and 60% cost reduction.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
  },
  {
    title: "AI-Powered Customer Analytics Dashboard",
    category: "AI & Data Science",
    description: "Built a real-time analytics platform using machine learning that increased customer retention by 35% and identified $2M in revenue opportunities.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
  },
  {
    title: "Cross-Platform Healthcare App",
    category: "Mobile Development",
    description: "Developed a HIPAA-compliant telemedicine platform serving 500K+ patients across 200+ healthcare providers with real-time video consultations.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop",
  },
]

export default function CaseStudies() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Case Studies"
          subtitle="Real projects, real results. See how we help businesses achieve their technology goals."
        />
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {studies.map((study, i) => (
            <motion.div
              key={study.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-shadow"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={study.image}
                  alt={study.title}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-6">
                  <div>
                    <span className="text-xs font-semibold text-blue-300 uppercase tracking-wider">{study.category}</span>
                    <h3 className="text-lg font-bold text-white mt-1 mb-2">{study.title}</h3>
                    <p className="text-sm text-gray-200 mb-3">{study.description}</p>
                    <Link href="#" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-300 group-hover:gap-2 transition-all">
                      Read Case Study <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="p-5">
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{study.category}</span>
                <h3 className="text-base font-bold text-gray-900 mt-1">{study.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}