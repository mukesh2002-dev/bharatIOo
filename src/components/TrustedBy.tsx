"use client"

import { useRef, useEffect } from "react"

const companies = [
  "TechVista", "CloudPeak", "DataForge", "NexGen",
  "Synthwave", "QuantumLeap", "ApexDigital", "CoreBridge",
]

const colors = [
  "#2563EB", "#4F46E5", "#0EA5E9", "#10B981",
  "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899",
]

export default function TrustedBy() {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    let animationId: number
    let pos = 0
    const speed = 0.5
    const animate = () => {
      pos -= speed
      const half = el.scrollWidth / 2
      if (Math.abs(pos) >= half) pos = 0
      el.style.transform = `translateX(${pos}px)`
      animationId = requestAnimationFrame(animate)
    }
    animationId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationId)
  }, [])

  return (
    <section className="py-16 bg-white border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
          Trusted By Industry Leaders Worldwide
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div ref={scrollRef} className="flex gap-16 items-center" style={{ width: "fit-content" }}>
          {[...companies, ...companies].map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex-shrink-0 w-36 h-14 rounded-lg flex items-center justify-center font-bold text-lg tracking-wider grayscale hover:grayscale-0 transition-all duration-300 cursor-default"
              style={{ color: colors[i % colors.length], backgroundColor: `${colors[i % colors.length]}10` }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}