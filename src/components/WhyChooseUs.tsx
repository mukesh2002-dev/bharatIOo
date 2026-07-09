"use client"

import { motion } from "framer-motion"
import { Zap, Award, Users, Clock, Shield, HeadphonesIcon } from "lucide-react"
import SectionHeading from "./SectionHeading"

const benefits = [
  { icon: Zap, title: "Cutting-Edge Tech", description: "We leverage the latest technologies and frameworks to build future-proof solutions." },
  { icon: Award, title: "Award-Winning Team", description: "Recognized globally for innovation, quality, and excellence in digital delivery." },
  { icon: Users, title: "Dedicated Support", description: "A dedicated account manager and support team available around the clock." },
  { icon: Clock, title: "Fast Delivery", description: "Agile methodologies ensure rapid prototyping and accelerated time-to-market." },
  { icon: Shield, title: "Secure & Compliant", description: "Enterprise-grade security with SOC 2, GDPR, and ISO 27001 compliance." },
  { icon: HeadphonesIcon, title: "24/7 Support", description: "Round-the-clock technical support with guaranteed 15-minute response time." },
]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
}

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Why Choose BharatIO"
          subtitle="We combine technical excellence with strategic thinking to deliver results that matter."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {benefits.map((benefit, i) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={benefit.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={cardVariants}
                className="group p-8 rounded-2xl border border-gray-100 hover:border-blue-100 hover:shadow-lg hover:shadow-blue-50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={24} className="text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}