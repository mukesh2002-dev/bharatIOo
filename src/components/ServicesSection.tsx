"use client"

import { motion } from "framer-motion"
import { Code2, Cloud, Shield, BarChart3, Smartphone, Brain } from "lucide-react"
import SectionHeading from "./SectionHeading"
import Link from "next/link"

const services = [
  { icon: Code2, title: "Web Development", description: "Scalable web applications built with cutting-edge frameworks and cloud-native architecture for maximum performance and reliability." },
  { icon: Smartphone, title: "Mobile Apps", description: "Native and cross-platform mobile solutions that deliver seamless user experiences across iOS and Android ecosystems." },
  { icon: Cloud, title: "Cloud Solutions", description: "End-to-end cloud infrastructure, migration, and optimization services on AWS, Azure, and Google Cloud." },
  { icon: Shield, title: "Cybersecurity", description: "Enterprise-grade security audits, penetration testing, and compliance solutions to protect your digital assets." },
  { icon: BarChart3, title: "Data Analytics", description: "Transform raw data into actionable insights with advanced analytics, AI-powered dashboards, and business intelligence." },
  { icon: Brain, title: "AI & Machine Learning", description: "Custom ML models, NLP solutions, and intelligent automation to give your business a competitive edge." },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-28 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Services"
          subtitle="Comprehensive technology solutions engineered to accelerate your digital transformation journey."
        />
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((service) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                className="group relative bg-white rounded-2xl p-8 card-hover glow-border border border-gray-100"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-5 group-hover:gradient-bg group-hover:text-white transition-all duration-300">
                  <Icon size={28} className="text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">{service.description}</p>
                <Link href="#" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 group-hover:gap-2 transition-all">
                  Read More <span className="text-lg">&rarr;</span>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}