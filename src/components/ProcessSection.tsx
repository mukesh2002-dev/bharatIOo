"use client"

import { motion } from "framer-motion"
import { ClipboardList, Route, Palette, Code, TestTube, Rocket } from "lucide-react"

const TestCheck = TestTube
import SectionHeading from "./SectionHeading"

const steps = [
  { icon: ClipboardList, title: "Discovery", description: "Deep dive into your business goals, target audience, and technical requirements." },
  { icon: Route, title: "Strategy", description: "Craft a comprehensive roadmap with milestones, timelines, and deliverables." },
  { icon: Palette, title: "Design", description: "Intuitive interfaces and engaging experiences crafted with precision and care." },
  { icon: Code, title: "Development", description: "Agile development with regular sprints, code reviews, and continuous integration." },
  { icon: TestCheck, title: "Testing", description: "Rigorous QA including automated tests, performance benchmarking, and security audits." },
  { icon: Rocket, title: "Launch", description: "Smooth deployment with monitoring, optimization, and ongoing support." },
]

export default function ProcessSection() {
  return (
    <section className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Process"
          subtitle="A proven methodology that ensures predictable outcomes, transparent communication, and exceptional results."
        />
        <div className="relative mt-4">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-500 -translate-x-1/2" />
          <div className="grid lg:grid-cols-2 gap-x-12 gap-y-0">
            {steps.map((step, i) => {
              const Icon = step.icon
              const isLeft = i % 2 === 0
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40, y: 50 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className={`relative flex items-start gap-6 py-10 ${isLeft ? "lg:pr-8 lg:text-right lg:flex-row-reverse" : "lg:pl-8 lg:col-start-2"}`}
                >
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-14 h-14 rounded-full gradient-bg flex items-center justify-center shadow-lg shadow-blue-500/30">
                      <Icon size={24} className="text-white" />
                    </div>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white border-2 border-blue-500 -z-10 hidden lg:block" />
                  </div>
                  <div>
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 text-sm font-bold mb-2">0{i + 1}</span>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}