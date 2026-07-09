"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Quote } from "lucide-react"
import SectionHeading from "./SectionHeading"

const testimonials = [
  {
    name: "Marcus Chen",
    role: "CTO",
    company: "TechVista Inc.",
    quote: "BharatIO transformed our digital infrastructure completely. Their team's expertise in cloud architecture and modern web technologies helped us scale 3x faster than anticipated.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Sarah Mitchell",
    role: "VP of Engineering",
    company: "DataForge",
    quote: "The level of professionalism and technical depth at BharatIO is outstanding. They delivered our platform ahead of schedule and under budget. Truly a world-class partner.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "James Okonkwo",
    role: "CEO",
    company: "CloudPeak Systems",
    quote: "Working with BharatIO was a game-changer. Their UI/UX design team created an interface our customers absolutely love. We saw a 40% increase in user engagement within the first month.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Elena Rodriguez",
    role: "Director of Product",
    company: "QuantumLeap",
    quote: "BharatIO's AI-driven analytics platform gave us insights we never knew we were missing. Their team is responsive, innovative, and genuinely cares about our success.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section className="py-20 lg:py-28 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="What Our Clients Say"
          subtitle="Real feedback from real partners. Our clients' success stories speak louder than words."
        />
        <div className="relative max-w-3xl mx-auto mt-4">
          <div className="absolute -top-6 left-0 text-blue-100">
            <Quote size={80} />
          </div>
          <div className="relative min-h-[280px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="w-full"
              >
                <p className="text-lg lg:text-xl text-gray-700 leading-relaxed italic mb-8">
                  &ldquo;{testimonials[current].quote}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <Image
                    src={testimonials[current].image}
                    alt={testimonials[current].name}
                    width={56}
                    height={56}
                    className="rounded-full object-cover w-14 h-14"
                  />
                  <div>
                    <p className="font-bold text-gray-900">{testimonials[current].name}</p>
                    <p className="text-sm text-gray-500">
                      {testimonials[current].role}, {testimonials[current].company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === current ? "w-8 gradient-bg" : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}