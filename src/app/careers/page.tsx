"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { MapPin, Briefcase, Clock, DollarSign, ChevronRight, CheckCircle, Heart, Coffee, BookOpen, Home, Users, TrendingUp, ArrowRight } from "lucide-react"

const positions = [
  {
    title: "Senior Software Engineer",
    department: "Engineering",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$150K - $220K",
    description: "Build and maintain scalable distributed systems that power millions of users. You'll work on cutting-edge microservices architecture, real-time data pipelines, and cloud-native applications.",
    requirements: ["8+ years of software engineering experience", "Expertise in React, Node.js, TypeScript", "Experience with AWS/GCP and Kubernetes", "Strong system design and architecture skills", "Experience leading technical projects and mentoring"],
  },
  {
    title: "UX/UI Designer",
    department: "Design",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$130K - $190K",
    description: "Craft beautiful, intuitive experiences for enterprise products used by millions. You'll own the design process from research to high-fidelity prototypes and work closely with engineering teams.",
    requirements: ["6+ years of UX/UI design experience", "Strong portfolio showing complex web/mobile apps", "Expert in Figma, prototyping tools", "User research and usability testing experience", "Understanding of design systems and accessibility"],
  },
  {
    title: "Cloud Architect",
    department: "Engineering",
    location: "Remote (US)",
    type: "Full-time",
    salary: "$160K - $240K",
    description: "Design and implement multi-cloud infrastructure solutions for Fortune 500 clients. You'll define architecture best practices and lead cloud migration strategies.",
    requirements: ["10+ years of infrastructure experience", "AWS Solutions Architect Professional certified", "Deep Kubernetes and Terraform expertise", "Experience with multi-cloud strategies", "Strong security and compliance background"],
  },
  {
    title: "AI/ML Engineer",
    department: "AI",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$160K - $250K",
    description: "Develop cutting-edge machine learning models for enterprise applications including NLP, computer vision, and predictive analytics. Work with massive datasets and deploy models at scale.",
    requirements: ["MS/PhD in CS, ML, or related field", "5+ years of ML engineering experience", "Proficiency in PyTorch, TensorFlow, Python", "Experience deploying ML models to production", "Published research or patents preferred"],
  },
  {
    title: "DevOps Engineer",
    department: "Engineering",
    location: "Remote (US)",
    type: "Full-time",
    salary: "$140K - $200K",
    description: "Automate and optimize our deployment infrastructure. Build CI/CD pipelines, manage Kubernetes clusters, and implement observability solutions for our platform.",
    requirements: ["5+ years of DevOps/SRE experience", "Expertise in Docker, Kubernetes, Terraform", "Strong scripting skills (Python, Bash)", "Experience with CI/CD tools (GitHub Actions, ArgoCD)", "Knowledge of monitoring and observability tools"],
  },
  {
    title: "Product Manager",
    department: "Product",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$140K - $210K",
    description: "Drive product strategy and execution for key initiatives. Define vision, gather requirements, prioritize features, and work with engineering and design to deliver exceptional products.",
    requirements: ["6+ years of product management experience", "Technical background or CS degree preferred", "Experience with enterprise/B2B products", "Strong analytical and data-driven decision making", "Excellent communication and leadership skills"],
  },
  {
    title: "Solutions Engineer",
    department: "Sales Engineering",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$130K - $190K",
    description: "Partner with our sales team to demonstrate technical solutions to enterprise clients. You'll architect demos, lead technical evaluations, and ensure customer success throughout the sales cycle.",
    requirements: ["5+ years in solutions engineering or similar role", "Strong understanding of cloud architecture", "Excellent presentation and communication skills", "Experience with enterprise sales cycles", "Ability to translate technical concepts to business value"],
  },
  {
    title: "Data Engineer",
    department: "Engineering",
    location: "Remote (US)",
    type: "Full-time",
    salary: "$140K - $210K",
    description: "Build and maintain data pipelines that process terabytes of data daily. You'll work on real-time streaming systems, data warehousing, and analytics infrastructure.",
    requirements: ["5+ years of data engineering experience", "Proficiency in Python, SQL, Spark", "Experience with Kafka, Airflow, dbt", "Strong knowledge of data modeling and warehousing", "Experience with BigQuery, Snowflake, or Redshift"],
  },
]

const benefits = [
  { icon: DollarSign, title: "Competitive Compensation", desc: "Top-tier salary, equity packages, and annual performance bonuses" },
  { icon: Heart, title: "Health & Wellness", desc: "Comprehensive medical, dental, and vision insurance with 100% premium coverage" },
  { icon: Coffee, title: "Flexible PTO", desc: "Unlimited vacation policy and flexible working hours" },
  { icon: BookOpen, title: "Learning Budget", desc: "$5,000 annual budget for conferences, courses, and certifications" },
  { icon: Home, title: "Remote-First Culture", desc: "Work from anywhere in the US with a generous home office stipend" },
  { icon: TrendingUp, title: "Growth Opportunities", desc: "Clear career progression paths and mentorship programs" },
  { icon: Users, title: "Team Events", desc: "Quarterly team offsites, weekly team lunches, and annual company retreat" },
  { icon: Clock, title: "401(k) Matching", desc: "6% 401(k) matching with immediate vesting" },
]

const departments = ["All", "Engineering", "Design", "AI", "Product", "Sales Engineering"]

export default function Careers() {
  const [activeDept, setActiveDept] = useState("All")

  const filtered = activeDept === "All" ? positions : positions.filter((p) => p.department === activeDept)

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
            Careers
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
          >
            Join Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-blue-200">
              Team
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto"
          >
            Build the future of enterprise technology with a team that values innovation, collaboration, and growth
          </motion.p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Open Positions ({filtered.length})</h2>
                <div className="flex flex-wrap gap-2">
                  {departments.map((d) => (
                    <button
                      key={d}
                      onClick={() => setActiveDept(d)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        activeDept === d ? "bg-blue-600 text-white shadow-md" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                {filtered.map((pos, i) => (
                  <motion.div
                    key={pos.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="group bg-white rounded-xl border border-gray-200 p-6 hover:border-blue-200 hover:shadow-lg transition-all cursor-pointer"
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{pos.title}</h3>
                        <p className="text-gray-500 text-sm mt-1 mb-3">{pos.description}</p>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-3">
                          <span className="flex items-center gap-1.5 bg-gray-100 px-2.5 py-1 rounded-md"><Briefcase className="w-3.5 h-3.5" /> {pos.department}</span>
                          <span className="flex items-center gap-1.5 bg-gray-100 px-2.5 py-1 rounded-md"><MapPin className="w-3.5 h-3.5" /> {pos.location}</span>
                          <span className="flex items-center gap-1.5 bg-gray-100 px-2.5 py-1 rounded-md"><Clock className="w-3.5 h-3.5" /> {pos.type}</span>
                          <span className="flex items-center gap-1.5 bg-green-50 text-green-700 px-2.5 py-1 rounded-md"><DollarSign className="w-3.5 h-3.5" /> {pos.salary}</span>
                        </div>
                        <div className="space-y-1.5">
                          {pos.requirements.slice(0, 3).map((req) => (
                            <div key={req} className="flex items-start gap-2 text-xs text-gray-500">
                              <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5" />
                              <span>{req}</span>
                            </div>
                          ))}
                          {pos.requirements.length > 3 && (
                            <p className="text-xs text-gray-400 ml-5">+{pos.requirements.length - 3} more requirements</p>
                          )}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors shrink-0 self-start">
                        Apply Now <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100 sticky top-28">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Why Join BharatIO?</h3>
                <div className="space-y-5">
                  {benefits.map((b, i) => (
                    <motion.div
                      key={b.title}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      className="flex gap-3"
                    >
                      <div className="w-10 h-10 rounded-lg bg-white shadow-sm flex items-center justify-center shrink-0">
                        <b.icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm">{b.title}</h4>
                        <p className="text-xs text-gray-500 mt-0.5">{b.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-2">Don't See the Right Role?</h3>
                <p className="text-sm text-gray-500 mb-4">We're always looking for talented people. Send us your resume and we'll keep you in mind.</p>
                <Link href="/contact" className="inline-flex items-center gap-1 text-blue-600 text-sm font-medium hover:gap-2 transition-all">
                  Get in Touch <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
