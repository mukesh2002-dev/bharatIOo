"use client"

import { motion } from "framer-motion"
import { ChevronRight, Target, Eye, Award, Shield, Lightbulb, Heart, Users } from "lucide-react"
import SectionHeading from "@/components/SectionHeading"
import AnimatedCounter from "@/components/AnimatedCounter"

const teamMembers = [
  { name: "Alex Chen", role: "CEO & Founder", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face", delay: 0 },
  { name: "Sarah Williams", role: "CTO", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face", delay: 0.1 },
  { name: "Marcus Johnson", role: "VP of Engineering", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face", delay: 0.2 },
  { name: "Emily Rodriguez", role: "Head of Design", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face", delay: 0.3 },
  { name: "David Kim", role: "Head of AI & ML", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face", delay: 0.4 },
  { name: "Priya Patel", role: "Head of Operations", image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=400&fit=crop&crop=face", delay: 0.5 },
]

const milestones = [
  { year: "2015", title: "Founded", description: "BharatIo established in San Francisco with a team of 5." },
  { year: "2017", title: "First Enterprise Client", description: "Secured our first Fortune 500 client, expanding to 30 team members." },
  { year: "2018", title: "Global Expansion", description: "Opened offices in New York and London, reaching 100+ employees." },
  { year: "2020", title: "AI Division Launch", description: "Launched dedicated AI & Machine Learning division." },
  { year: "2022", title: "10K+ Projects Delivered", description: "Surpassed 10,000 successful projects across all service lines." },
  { year: "2024", title: "Industry Recognition", description: "Named Top IT Services Provider by multiple industry bodies." },
  { year: "2026", title: "Global Presence", description: "2,000+ team members across 12 offices worldwide." },
]

const values = [
  { icon: Lightbulb, title: "Innovation", description: "Pushing boundaries with cutting-edge technology and creative solutions." },
  { icon: Shield, title: "Integrity", description: "Building trust through transparency, honesty, and ethical practices." },
  { icon: Heart, title: "Excellence", description: "Delivering nothing less than exceptional quality in every project." },
  { icon: Users, title: "Collaboration", description: "Working as true partners with our clients to achieve shared success." },
]

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
}

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative overflow-hidden py-32 md:py-40">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6"
          >
            About Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xl text-blue-100 max-w-2xl mx-auto"
          >
            We are a team of passionate technologists building the future, one line of code at a time.
          </motion.p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp}>
              <span className="text-xs font-semibold tracking-widest uppercase text-blue-500 mb-3 inline-block">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">From a Garage Startup to a Global Tech Powerhouse</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Founded in 2015 by Alex Chen and Sarah Williams, BharatIo began as a small consultancy in a San Francisco garage. 
                Driven by a shared vision of making enterprise-grade technology accessible to businesses of all sizes, we quickly 
                grew into a trusted partner for digital transformation.
              </p>

            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&h=500&fit=crop"
                  alt="Our team collaborating"
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 hidden md:block">
                <p className="text-3xl font-bold text-blue-600">3+</p>
                <p className="text-gray-500 text-sm">Years of Excellence</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-10 shadow-lg border border-gray-100 card-hover"
            >
              <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To empower businesses with transformative technology solutions that drive growth, efficiency, and innovation. 
                We are committed to delivering measurable results through cutting-edge engineering and strategic thinking.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-10 shadow-lg border border-gray-100 card-hover"
            >
              <div className="w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the world's most trusted technology partner, setting the standard for digital excellence. We envision a 
                future where every organization has the tools and expertise to thrive in the digital age.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading title="Our Journey" subtitle="Key milestones that shaped who we are today" />
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-indigo-500 to-cyan-400 hidden md:block" />
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pl-0 md:pl-20 pb-14 last:pb-0"
              >
                <div className="hidden md:flex absolute left-4 top-1 w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 items-center justify-center text-white text-xs font-bold shadow-lg">
                  <div className="w-3 h-3 bg-white rounded-full" />
                </div>
                <div className="bg-gray-50 rounded-2xl p-6 shadow-sm border border-gray-100 card-hover">
                  <span className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{m.year}</span>
                  <h3 className="text-xl font-bold text-gray-900 mt-3 mb-2">{m.title}</h3>
                  <p className="text-gray-600">{m.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading title="Our Core Values" subtitle="The principles that guide everything we do" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center p-8 rounded-2xl bg-gray-50 border border-gray-100 card-hover"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mx-auto mb-5 shadow-lg">
                  <v.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{v.title}</h3>
                <p className="text-gray-600 leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold text-white mb-6"
          >
            Ready to Build Something Amazing Together?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto"
          >
            Let's discuss how we can transform your business with our technology expertise.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold px-8 py-4 rounded-full hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl"
            >
              Get in Touch <ChevronRight className="w-5 h-5" />
            </a>
            <a
              href="/portfolio"
              className="inline-flex items-center gap-2 border-2 border-white text-white font-semibold px-8 py-4 rounded-full hover:bg-white/10 transition-all"
            >
              View Our Work
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
