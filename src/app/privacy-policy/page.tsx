"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-300/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6">
          <Link href="/" className="inline-flex items-center gap-2 text-blue-200 hover:text-white transition-colors mb-8 group text-sm">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Home
          </Link>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-4xl md:text-5xl font-bold text-white mb-6">
            Privacy Policy
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="text-lg text-blue-100">
            Last updated: March 1, 2026
          </motion.p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">1. Information We Collect</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              We collect information you provide directly to us, including your name, email address, phone number, and company details when you fill out forms on our website, subscribe to our newsletter, or contact us through our platforms.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              We also automatically collect certain information about your device and usage of our website, including IP address, browser type, operating system, referring URLs, and pages visited.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">2. How We Use Your Information</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              We use the information we collect to provide, maintain, and improve our services, to communicate with you about our products and services, to send you marketing communications (with your consent), and to comply with legal obligations.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">3. Information Sharing</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              We do not sell your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website and business, subject to confidentiality agreements.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">4. Data Security</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">5. Your Rights</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              You have the right to access, correct, or delete your personal information. You may also object to or restrict certain processing of your data. To exercise these rights, please contact us at privacy@bharatio.com.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">6. Cookies</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              We use cookies and similar tracking technologies to enhance your browsing experience, analyze website traffic, and understand where our visitors come from. You can control cookie preferences through your browser settings.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">7. Contact Us</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              If you have any questions about this Privacy Policy, please contact us at privacy@bharatio.com or at our San Francisco headquarters.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
