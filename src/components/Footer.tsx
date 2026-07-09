"use client"

import Link from "next/link"
import Image from "next/image"
import logo from "@/assets/logo.webp"
import { Globe, ExternalLink, MessageCircle, Video } from "lucide-react"

const services = [
  { name: "Web Development", href: "/services" },
  { name: "Mobile Apps", href: "/services" },
  { name: "Cloud Solutions", href: "/services" },
  { name: "UI/UX Design", href: "/services" },
  { name: "AI & ML", href: "/services" },
  { name: "Cybersecurity", href: "/services" },
]

const resources = [
  { name: "Documentation", href: "#" },
  { name: "Tutorials", href: "#" },
  { name: "Blog", href: "/blog" },
  { name: "Case Studies", href: "#" },
  { name: "Whitepapers", href: "#" },
]

const companyLinks = [
  { name: "About Us", href: "/about" },
  { name: "Careers", href: "#" },
  { name: "Partners", href: "#" },
  { name: "Press Kit", href: "#" },
  { name: "Privacy Policy", href: "#" },
]

const socialLinks = [
  { icon: Globe, href: "#", label: "LinkedIn" },
  { icon: ExternalLink, href: "#", label: "Twitter" },
  { icon: MessageCircle, href: "#", label: "GitHub" },
  { icon: Video, href: "#", label: "YouTube" },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link href="/" className="block mb-4">
              <Image
                src={logo}
                alt="Bharat IO Logo"
                width={240}
                height={67}
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              U.S.-based digital transformation partner serving Fortune 500
              companies and high-growth startups across America.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Icon size={16} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2.5">
              {services.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2.5">
              {resources.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2.5 mb-6">
              {companyLinks.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="font-semibold text-white mb-3">Newsletter</h4>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 text-sm rounded-l-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 outline-none focus:border-blue-500 transition-colors"
              />
              <button className="px-4 py-2.5 text-sm font-semibold gradient-bg rounded-r-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all text-white">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-800 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} BharatIO Inc. All rights reserved. Headquartered in San Francisco, CA.
        </div>
      </div>
    </footer>
  )
}
