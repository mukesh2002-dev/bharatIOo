"use client"

import { motion } from "framer-motion"
import SectionHeading from "./SectionHeading"

const techs = [
  { name: "React", bg: "#61DAFB", text: "#000" },
  { name: "Node.js", bg: "#339933", text: "#fff" },
  { name: "Python", bg: "#3776AB", text: "#fff" },
  { name: "AWS", bg: "#FF9900", text: "#000" },
  { name: "Docker", bg: "#2496ED", text: "#fff" },
  { name: "Kubernetes", bg: "#326CE5", text: "#fff" },
  { name: "TypeScript", bg: "#3178C6", text: "#fff" },
  { name: "GraphQL", bg: "#E10098", text: "#fff" },
  { name: "MongoDB", bg: "#47A248", text: "#fff" },
  { name: "PostgreSQL", bg: "#4169E1", text: "#fff" },
  { name: "Next.js", bg: "#000", text: "#fff" },
  { name: "Tailwind", bg: "#06B6D4", text: "#fff" },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
}

export default function TechStack() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Tech Stack"
          subtitle="Modern, battle-tested technologies that power high-performance digital products."
        />
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 lg:gap-6"
        >
          {techs.map((tech) => (
            <motion.div
              key={tech.name}
              variants={itemVariants}
              whileHover={{ scale: 1.1, y: -4 }}
              className="h-24 rounded-2xl flex items-center justify-center font-bold text-sm tracking-wide shadow-sm cursor-default"
              style={{ backgroundColor: tech.bg, color: tech.text }}
            >
              {tech.name}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}