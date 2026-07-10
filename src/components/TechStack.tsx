"use client"

import { motion } from "framer-motion"
import SectionHeading from "./SectionHeading"

const techs = [
  { name: "React", bg: "#61DAFB", text: "#000", icon: "⚛️" },
  { name: "Node.js", bg: "#339933", text: "#fff", icon: "🟢" },
  { name: "Python", bg: "#3776AB", text: "#fff", icon: "🐍" },
  { name: "AWS", bg: "#FF9900", text: "#000", icon: "☁️" },
  { name: "Docker", bg: "#2496ED", text: "#fff", icon: "🐳" },
  { name: "Kubernetes", bg: "#326CE5", text: "#fff", icon: "☸️" },
  { name: "TypeScript", bg: "#3178C6", text: "#fff", icon: "📘" },
  { name: "GraphQL", bg: "#E10098", text: "#fff", icon: "◈" },
  { name: "MongoDB", bg: "#47A248", text: "#fff", icon: "🍃" },
  { name: "PostgreSQL", bg: "#4169E1", text: "#fff", icon: "🐘" },
  { name: "Next.js", bg: "#000", text: "#fff", icon: "▲" },
  { name: "Tailwind", bg: "#06B6D4", text: "#fff", icon: "🌊" },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export default function TechStack() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          title="Our Tech Stack"
          subtitle="Modern, battle-tested technologies that power high-performance digital products."
        />
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 lg:gap-6"
        >
          {techs.map((tech) => (
            <motion.div
              key={tech.name}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div className="relative h-28 rounded-2xl flex flex-col items-center justify-center gap-2 font-bold text-sm tracking-wide shadow-sm cursor-default border border-gray-100 bg-white transition-all duration-300 hover:shadow-xl hover:shadow-gray-200/50 hover:border-gray-200 overflow-hidden">
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${tech.bg}15, ${tech.bg}08)`,
                  }}
                />
                <span className="text-2xl relative">{tech.icon}</span>
                <span className="relative">{tech.name}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}