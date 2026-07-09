"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import SectionHeading from "./SectionHeading"
import AnimatedCounter from "./AnimatedCounter"

const stats = [
  { end: 500, suffix: "+", label: "Projects Delivered" },
  { end: 98, suffix: "%", label: "Client Satisfaction" },
  { end: 50, suffix: "+", label: "Expert Engineers" },
  { end: 8, suffix: "+", label: "Years Experience" },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="We Build Digital Excellence"
          subtitle="A team of passionate engineers, designers, and strategists committed to delivering world-class digital solutions."
        />
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mt-4">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=500&fit=crop"
                alt="Our team collaborating"
                width={600}
                height={500}
                className="w-full h-auto object-cover"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 hidden lg:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold text-lg">A+</div>
                <div>
                  <p className="text-sm font-bold text-gray-900">ISO Certified</p>
                  <p className="text-xs text-gray-500">Quality Management</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-gray-600 leading-relaxed mb-4">
              At BharatIO, we believe technology is the bridge between imagination and reality. 
              Founded in 2015, we have grown from a small startup to a global digital solutions 
              powerhouse with offices across three continents.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Our multidisciplinary team of 50+ experts combines deep technical knowledge with 
              creative vision to deliver solutions that drive real business impact.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              We have successfully delivered over 500 projects for clients ranging from ambitious 
              startups to Fortune 500 enterprises, consistently exceeding expectations.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl lg:text-4xl font-extrabold gradient-text font-manrope">
                    <AnimatedCounter end={stat.end} suffix={stat.suffix} />
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}