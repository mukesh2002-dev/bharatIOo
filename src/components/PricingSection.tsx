"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"
import SectionHeading from "./SectionHeading"

const plans = [
  {
    name: "Starter",
    price: "$999",
    period: "/mo",
    description: "Perfect for startups and small businesses looking to establish their digital presence.",
    features: [
      "Up to 5 pages",
      "Responsive design",
      "Basic SEO setup",
      "Contact form integration",
      "1 revision round",
      "30 days support",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$2,499",
    period: "/mo",
    description: "Ideal for growing businesses needing comprehensive digital solutions.",
    features: [
      "Up to 20 pages",
      "Custom UI/UX design",
      "Advanced SEO & analytics",
      "CMS integration",
      "API development",
      "Priority 24/7 support",
      "Monthly performance reports",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Tailored solutions for large organizations with complex requirements.",
    features: [
      "Unlimited pages",
      "Full-stack development",
      "Dedicated project manager",
      "Cloud infrastructure setup",
      "Advanced security audit",
      "SLA guarantees",
      "Custom integrations",
      "White-label option",
    ],
    highlighted: false,
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.5 },
  }),
}

export default function PricingSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Transparent Pricing"
          subtitle="No hidden fees, no surprises. Choose the plan that fits your needs and scale as you grow."
        />
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-center">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={cardVariants}
              className={`relative rounded-2xl p-8 ${
                plan.highlighted
                  ? "gradient-bg text-white shadow-2xl shadow-blue-500/30 scale-105 z-10"
                  : "bg-white border border-gray-100 shadow-sm"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-amber-400 text-xs font-bold text-gray-900 uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <h3 className={`text-xl font-bold ${plan.highlighted ? "text-white" : "text-gray-900"}`}>{plan.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className={`text-4xl font-extrabold font-manrope ${plan.highlighted ? "text-white" : "text-gray-900"}`}>{plan.price}</span>
                {plan.period && <span className={`text-sm ${plan.highlighted ? "text-blue-100" : "text-gray-500"}`}>{plan.period}</span>}
              </div>
              <p className={`mt-3 text-sm leading-relaxed ${plan.highlighted ? "text-blue-100" : "text-gray-500"}`}>{plan.description}</p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check size={16} className={`mt-0.5 flex-shrink-0 ${plan.highlighted ? "text-white" : "text-blue-600"}`} />
                    <span className={plan.highlighted ? "text-blue-50" : "text-gray-700"}>{f}</span>
                  </li>
                ))}
              </ul>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className={`mt-8 w-full py-3.5 rounded-full font-semibold text-sm transition-all ${
                  plan.highlighted
                    ? "bg-white text-blue-600 hover:shadow-lg"
                    : "gradient-bg text-white hover:shadow-lg hover:shadow-blue-500/25"
                }`}
              >
                Choose Plan
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}