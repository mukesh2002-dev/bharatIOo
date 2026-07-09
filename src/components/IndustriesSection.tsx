"use client"

import { motion } from "framer-motion"
import {
  HeartPulse,
  Landmark,
  ShoppingCart,
  GraduationCap,
  Truck,
  Building2,
  Factory,
  Zap,
} from "lucide-react"
import SectionHeading from "./SectionHeading"

const industries = [
  { icon: HeartPulse, name: "Healthcare" },
  { icon: Landmark, name: "Finance" },
  { icon: ShoppingCart, name: "E-commerce" },
  { icon: GraduationCap, name: "Education" },
  { icon: Truck, name: "Logistics" },
  { icon: Building2, name: "Real Estate" },
  { icon: Factory, name: "Manufacturing" },
  { icon: Zap, name: "Energy" },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export default function IndustriesSection() {
  return (
    <section className="py-20 lg:py-28 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Industries We Serve"
          subtitle="Deep domain expertise across a wide range of industries, delivering tailored solutions for every sector."
        />
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-6"
        >
          {industries.map((industry) => {
            const Icon = industry.icon
            return (
              <motion.div
                key={industry.name}
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                className="group flex flex-col items-center justify-center p-8 rounded-2xl bg-white border border-gray-100 hover:border-blue-100 hover:shadow-lg hover:shadow-blue-50 transition-all cursor-default"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center mb-4 group-hover:gradient-bg group-hover:text-white transition-all duration-300">
                  <Icon size={28} className="text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <span className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {industry.name}
                </span>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}