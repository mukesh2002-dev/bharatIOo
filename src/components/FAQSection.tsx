"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"
import SectionHeading from "./SectionHeading"

const faqs = [
  {
    q: "What services does BharatIO offer?",
    a: "We provide end-to-end digital solutions including web and mobile development, cloud infrastructure, cybersecurity, data analytics, AI/ML, and UI/UX design. Our team of 50+ experts covers the full technology stack.",
  },
  {
    q: "How long does a typical project take?",
    a: "Project timelines vary based on scope and complexity. A typical web application takes 8-12 weeks, mobile apps 10-16 weeks, and enterprise solutions 12-24 weeks. We provide detailed timelines during the discovery phase.",
  },
  {
    q: "What is your pricing model?",
    a: "We offer both fixed-price and time-and-materials models. Our transparent pricing starts at $999/month for starter packages. Enterprise solutions are custom-quoted based on requirements. All plans include dedicated support.",
  },
  {
    q: "Do you offer post-launch support?",
    a: "Yes, all our packages include post-launch support ranging from 30 days (Starter) to 24/7 priority support (Enterprise). We offer maintenance retainer packages for ongoing support and feature enhancements.",
  },
  {
    q: "What technologies do you use?",
    a: "We specialize in modern technologies including React, Next.js, Node.js, Python, TypeScript, AWS, Docker, Kubernetes, GraphQL, and PostgreSQL. We select the best tech stack based on your project requirements.",
  },
  {
    q: "Can you work with our existing team?",
    a: "Yes, we frequently collaborate with in-house teams. Our engagement models include team augmentation, co-development, and full project outsourcing. We adapt to your workflows, tools, and communication channels.",
  },
  {
    q: "What industries do you serve?",
    a: "We serve healthcare, finance, e-commerce, education, logistics, real estate, manufacturing, and energy sectors. Our team has deep domain expertise across all these industries with proven track records.",
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about working with BharatIO. Can't find the answer? Contact us."
        />
        <div className="space-y-3 mt-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={i}
                className="rounded-2xl bg-white border border-gray-100 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="text-sm font-semibold text-gray-900 pr-4">{faq.q}</span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown size={18} className="text-gray-400" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}