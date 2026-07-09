"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { MapPin, Mail, Phone, Clock, Send, Globe, ExternalLink, MessageCircle, Video } from "lucide-react"
import SectionHeading from "./SectionHeading"

const contactInfo = [
  { icon: MapPin, label: "Visit Us", value: "200 Innovation Drive, Suite 400\nSan Francisco, CA 94105" },
  { icon: MapPin, label: "New York Office", value: "100 Broadway, 15th Floor\nNew York, NY 10005" },
  { icon: Mail, label: "Email Us", value: "hello@BharatIO.com" },
  { icon: Phone, label: "Call Us", value: "+1 (888) 555-NEXT" },
  { icon: Clock, label: "Working Hours", value: "Mon-Fri: 9AM - 6PM PST\nWeekend: By appointment" },
]

const socialLinks = [
  { icon: Globe, href: "#", label: "LinkedIn" },
  { icon: ExternalLink, href: "#", label: "Twitter" },
  { icon: MessageCircle, href: "#", label: "GitHub" },
  { icon: Video, href: "#", label: "YouTube" },
]

interface FormData {
  name: string
  email: string
  phone: string
  message: string
}

export default function ContactSection() {
  const [form, setForm] = useState<FormData>({ name: "", email: "", phone: "", message: "" })
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const errs: Partial<FormData> = {}
    if (!form.name.trim()) errs.name = "Name is required"
    if (!form.email.trim()) errs.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Invalid email address"
    if (!form.message.trim()) errs.message = "Message is required"
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      setSubmitted(true)
      setForm({ name: "", email: "", phone: "", message: "" })
      setTimeout(() => setSubmitted(false), 5000)
    }
  }

  return (
    <section id="contact" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Get In Touch"
          subtitle="Ready to start your next project? Drop us a message and we'll get back to you within 24 hours."
        />
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.name ? "border-red-400" : "border-gray-200"} bg-gray-50 text-gray-900 text-sm outline-none focus:border-blue-500 focus:bg-white transition-colors`}
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-sm ${errors.email ? 'border-red-400' : 'border-gray-200'} bg-gray-50 text-gray-900 outline-none focus:border-blue-500 focus:bg-white transition-colors`}
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>
              <div className="mb-5">
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 text-sm outline-none focus:border-blue-500 focus:bg-white transition-colors"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message *</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  className={`w-full px-4 py-3 rounded-xl border text-sm ${errors.message ? 'border-red-400' : 'border-gray-200'} bg-gray-50 text-gray-900 outline-none focus:border-blue-500 focus:bg-white transition-colors resize-none`}
                  placeholder="Tell us about your project..."
                />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 rounded-full gradient-bg text-white font-semibold text-sm hover:shadow-lg hover:shadow-blue-500/25 transition-all inline-flex items-center justify-center gap-2"
              >
                {submitted ? "Message Sent!" : "Send Message"}
                <Send size={16} />
              </motion.button>
            </form>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 flex flex-col justify-between"
          >
            <div className="space-y-6">
              {contactInfo.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center flex-shrink-0">
                      <Icon size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                      {item.value.split("\n").map((line, i) => (
                        <p key={i} className="text-sm text-gray-600">{line}</p>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="mt-10 pt-6 border-t border-gray-200">
              <p className="text-sm font-semibold text-gray-900 mb-4">Follow Us</p>
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:gradient-bg hover:text-white transition-all"
                    >
                      <Icon size={18} />
                    </a>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}