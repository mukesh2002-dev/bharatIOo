"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Handshake, Globe, Users, Zap, Shield, DollarSign, ArrowRight, ChevronRight, CheckCircle } from "lucide-react"

const programs = [
  {
    title: "Technology Partners",
    desc: "Integrate your technology with our platform and co-sell to enterprise clients. Jointly develop solutions that combine your expertise with our enterprise reach.",
    icon: Globe,
    benefits: [
      "Access to our enterprise client network of 500+ companies",
      "Co-marketing opportunities including webinars and case studies",
      "Technical integration support and dedicated partner engineer",
      "Revenue sharing on joint deals with competitive margins",
      "Early access to platform features and API updates",
    ],
    requirements: ["Proven technology product or platform", "API-first integration capability", "Enterprise customer references", "Dedicated partnership team"],
  },
  {
    title: "Solution Partners",
    desc: "Deliver comprehensive digital solutions to enterprise clients by combining your domain expertise with our technology platform and implementation services.",
    icon: Handshake,
    benefits: [
      "Joint solution development and go-to-market support",
      "Access to our implementation methodology and tools",
      "Partner certification and training programs",
      "Dedicated sales and technical enablement resources",
      "Invitation to annual partner summit and events",
    ],
    requirements: ["Established consulting or services business", "Domain expertise in relevant industry", "Team of certified technical consultants", "Commitment to partner training program"],
  },
  {
    title: "Channel Partners",
    desc: "Resell and distribute our solutions to your customer base. Leverage our enterprise-grade platform to expand your service offerings and revenue streams.",
    icon: Users,
    benefits: [
      "Competitive discount structure and tiered pricing",
      "Dedicated partner portal with sales and marketing resources",
      "Lead generation and referral program participation",
      "Quarterly business planning and account mapping",
      "Partner of the Year awards and recognition program",
    ],
    requirements: ["Active sales organization with enterprise clients", "Experience selling SaaS or technology solutions", "Minimum annual revenue commitment", "Certified sales team members"],
  },
]

const stats = [
  { value: "200+", label: "Active Partners" },
  { value: "15+", label: "Countries" },
  { value: "$500M+", label: "Partner Revenue Generated" },
  { value: "98%", label: "Partner Satisfaction" },
]

export default function Partners() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-300/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 bg-white/20 text-white text-sm font-semibold rounded-full backdrop-blur-sm mb-6"
          >
            Partners
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Grow Together with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-blue-200">
              BharatIO
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-blue-100 max-w-2xl mx-auto"
          >
            Join our partner ecosystem and accelerate your business growth with enterprise-grade solutions
          </motion.p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 text-center border border-blue-100"
              >
                <p className="text-3xl font-bold text-blue-600 mb-1">{s.value}</p>
                <p className="text-sm text-gray-600">{s.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="space-y-8">
            {programs.map((prog, i) => (
              <motion.div
                key={prog.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 hover:border-blue-200 hover:shadow-lg transition-all"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                        <prog.icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{prog.title}</h3>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-6">{prog.desc}</p>
                    <h4 className="font-semibold text-gray-900 text-sm mb-3">Requirements</h4>
                    <ul className="space-y-2">
                      {prog.requirements.map((req) => (
                        <li key={req} className="flex items-start gap-2 text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-4 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber-500" />
                      Program Benefits
                    </h4>
                    <ul className="space-y-3">
                      {prog.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-3 text-sm text-gray-600 p-3 bg-gray-50 rounded-lg">
                          <CheckCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all text-sm font-medium shadow-md"
                    >
                      Become a Partner <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
