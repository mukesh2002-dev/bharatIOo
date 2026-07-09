"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Play } from "lucide-react"

function FloatingCard({ children, className, delay, x, y, rotate }: { children: React.ReactNode; className?: string; delay: number; x: number; y: number; rotate: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x, y, rotate }}
      animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
      transition={{ duration: 1, delay, type: "spring", stiffness: 50 }}
      whileHover={{ scale: 1.05, rotate: -2 }}
      className={`absolute ${className}`}
    >
      {children}
    </motion.div>
  )
}

export default function HeroSection() {
  const particlesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = particlesRef.current
    if (!container) return
    const particles: HTMLDivElement[] = []
    for (let i = 0; i < 20; i++) {
      const p = document.createElement("div")
      p.className = "blur-circle"
      p.style.width = `${Math.random() * 8 + 4}px`
      p.style.height = p.style.width
      p.style.background = ["#2563EB", "#4F46E5", "#0EA5E9", "#10B981"][Math.floor(Math.random() * 4)]
      p.style.left = `${Math.random() * 100}%`
      p.style.top = `${Math.random() * 100}%`
      p.style.opacity = `${Math.random() * 0.4 + 0.1}`
      p.style.animation = `float-particle ${Math.random() * 8 + 6}s ${Math.random() * 5}s infinite linear`
      container.appendChild(p)
      particles.push(p)
    }
    return () => particles.forEach((p) => p.remove())
  }, [])

  return (
    <section id="home" className="relative min-h-screen hero-gradient overflow-hidden pt-24 pb-16 md:pt-32 md:pb-20">
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none" style={{ animation: "none" }} />
      <style>{`
        @keyframes float-particle {
          0% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(100px, -50px) scale(1.2); }
          50% { transform: translate(200px, 20px) scale(0.8); }
          75% { transform: translate(100px, 80px) scale(1.1); }
          100% { transform: translate(0, 0) scale(1); }
        }
      `}</style>

      <div className="blur-circle w-96 h-96 bg-blue-500/20 -top-20 -left-20" />
      <div className="blur-circle w-80 h-80 bg-purple-500/20 top-1/3 -right-10" />
      <div className="blur-circle w-64 h-64 bg-cyan-500/15 bottom-20 left-1/4" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-block px-4 py-2 rounded-full text-sm font-semibold text-blue-600 bg-blue-100/80 mb-6"
          >
            Trusted by Fortune 500 Companies Across America
          </motion.span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold font-manrope leading-tight text-gray-900">
            Transforming Ideas Into{" "}
            <span className="gradient-text">Powerful Digital Solutions</span>
          </h1>
          <p className="mt-4 text-xl sm:text-2xl text-gray-500 font-medium">
            From Silicon Valley to Your Business
          </p>
          <p className="mt-6 text-lg lg:text-xl text-gray-600 max-w-xl leading-relaxed">
            We help American businesses navigate digital transformation with cutting-edge technology,
            innovative strategies, and unmatched expertise. From our San Francisco headquarters to
            clients nationwide, we deliver enterprise-grade excellence.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold text-sm gradient-bg hover:shadow-xl hover:shadow-blue-500/30 transition-all"
            >
              Start Your Project
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm border-2 border-gray-200 text-gray-700 hover:border-blue-500 hover:text-blue-600 transition-colors"
            >
              <Play size={18} />
              Book Free Consultation
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-12 flex items-center gap-8 text-sm text-gray-500"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-600">
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-white bg-blue-600 flex items-center justify-center text-xs font-bold text-white">
                +
              </div>
            </div>
            <span>Trusted by <strong className="text-gray-900">200+</strong> American enterprises nationwide</span>
          </motion.div>
        </motion.div>

        <div className="relative h-[400px] lg:h-[550px]">
          <FloatingCard delay={0.3} x={60} y={-40} rotate={-6} className="left-0 top-0">
            <div className="w-56 lg:w-64 bg-white rounded-2xl shadow-2xl p-4 border border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-sm font-bold">UI</div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Dashboard Design</p>
                  <p className="text-xs text-gray-500">UX Research</p>
                </div>
              </div>
              <Image src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=400&fit=crop" alt="UI Design" width={240} height={160} className="rounded-lg w-full h-auto" />
            </div>
          </FloatingCard>

          <FloatingCard delay={0.8} x={-40} y={60} rotate={4} className="right-0 top-20 lg:top-32">
            <div className="w-64 lg:w-72 bg-white rounded-2xl shadow-xl p-4 border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-gray-900">Revenue Growth</span>
                <span className="text-green-500 text-sm font-bold">+64%</span>
              </div>
              <div className="flex gap-2 mb-2">
                {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                  <div key={i} className="flex-1 bg-gradient-to-t from-blue-500 to-cyan-400 rounded-t" style={{ height: `${h}px` }} />
                ))}
              </div>
              <div className="text-xs text-gray-500">Monthly performance</div>
            </div>
          </FloatingCard>

          <FloatingCard delay={1.1} x={20} y={40} rotate={-3} className="left-10 bottom-0">
            <div className="w-64 bg-white rounded-2xl shadow-xl p-4 border border-gray-100">
              <div className="flex items-center gap-2 text-sm mb-2">
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="font-semibold text-gray-900">Code Quality</span>
                <span className="ml-auto text-green-500 text-xs">Passed</span>
              </div>
              <div className="flex gap-1 mb-1">
                {["JS", "TS", "PY", "GO"].map((lang) => (
                  <span key={lang} className="px-2 py-0.5 rounded text-xs bg-gray-100 text-gray-600">{lang}</span>
                ))}
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full w-[92%] gradient-bg rounded-full" />
              </div>
            </div>
          </FloatingCard>
        </div>
      </div>
    </section>
  )
}