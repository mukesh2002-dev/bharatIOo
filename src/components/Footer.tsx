"use client"

import Link from "next/link"
import Image from "next/image"
import logo from "@/assets/logo.svg"
import { Globe, ExternalLink, MessageCircle, Video, MapPin, Mail, Phone } from "lucide-react"

const services = [
  { name: "Web Development", href: "/services" },
  { name: "Mobile Apps", href: "/services" },
  { name: "Cloud Solutions", href: "/services" },
  { name: "UI/UX Design", href: "/services" },
  { name: "AI & ML", href: "/services" },
  { name: "Cybersecurity", href: "/services" },
]

const resources = [
  { name: "Documentation", href: "/documentation" },
  { name: "Tutorials", href: "/tutorials" },
  { name: "Blog", href: "/blog" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Whitepapers", href: "/whitepapers" },
]

const companyLinks = [
  { name: "About Us", href: "/about" },
  { name: "Careers", href: "/careers" },
  { name: "Partners", href: "/partners" },
  { name: "Press Kit", href: "/press-kit" },
  { name: "Privacy Policy", href: "/privacy-policy" },
]

const socialLinks = [
  { icon: Globe, href: "#", label: "LinkedIn" },
  { icon: ExternalLink, href: "#", label: "Twitter" },
  { icon: MessageCircle, href: "#", label: "GitHub" },
  { icon: Video, href: "#", label: "YouTube" },
]

export default function Footer() {
  return (
    <footer className="bg-white text-gray-600 pt-16 pb-6 border-t border-gray-100">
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
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Empowering businesses with innovative digital solutions. Connect with us to turn your vision into reality.
            </p>
            <div className="flex flex-col gap-2 mb-6 text-gray-500 text-sm">
              <span className="flex items-center gap-2"><MapPin size={14} className="text-blue-500" /> Ballabgarh, Faridabad sec 58 CN-46</span>
              <span className="flex items-center gap-2"><Mail size={14} className="text-blue-500" /> innovate@bharat-io.com</span>
              <span className="flex items-center gap-2"><Phone size={14} className="text-blue-500" /> +919821474604</span>
            </div>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors text-gray-600"
                >
                  <Icon size={16} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Services</h4>
            <ul className="space-y-2.5">
              {services.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm hover:text-blue-600 transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Resources</h4>
            <ul className="space-y-2.5">
              {resources.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm hover:text-blue-600 transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
            <ul className="space-y-2.5 mb-6">
              {companyLinks.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm hover:text-blue-600 transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="font-semibold text-gray-900 mb-3">Newsletter</h4>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 text-sm rounded-l-lg bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 outline-none focus:border-blue-500 transition-colors"
              />
              <button className="px-4 py-2.5 text-sm font-semibold gradient-bg rounded-r-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all text-white">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-200 text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} BharatIO Inc. All rights reserved. Headquartered in Faridabad, India.
        </div>
      </div>
    </footer>
  )
}
