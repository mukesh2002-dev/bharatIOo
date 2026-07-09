"use client"

import { motion } from "framer-motion"
import { ChevronRight, CheckCircle, Globe, Smartphone, Cloud, Shield, BarChart3, Brain } from "lucide-react"
import SectionHeading from "@/components/SectionHeading"

const services = [
  {
    id: "web-development",
    icon: Globe,
    title: "Web Development",
    description:
      "We build high-performance web applications that scale. From dynamic SPAs to complex enterprise portals, our full-stack engineers deliver robust, secure, and lightning-fast solutions tailored to your business needs.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=400&fit=crop",
    features: [
      "Custom web application development",
      "Progressive Web Apps (PWAs)",
      "E-commerce platforms",
      "Content management systems",
      "API development & integration",
      "Performance optimization & SEO",
    ],
    techStack: ["React", "Next.js", "Node.js", "TypeScript", "GraphQL", "AWS"],
  },
  {
    id: "mobile-apps",
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "Create stunning mobile experiences that captivate users and drive engagement. Our mobile team specializes in native and cross-platform development, delivering apps that perform flawlessly across all devices.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop",
    features: [
      "Native iOS & Android development",
      "Cross-platform apps (React Native, Flutter)",
      "UI/UX design & prototyping",
      "App store optimization",
      "Push notification integration",
      "Mobile analytics & monitoring",
    ],
    techStack: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "App Center"],
  },
  {
    id: "cloud-solutions",
    icon: Cloud,
    title: "Cloud Solutions",
    description:
      "Transform your infrastructure with scalable cloud solutions. We design, migrate, and manage cloud environments that reduce costs, improve reliability, and accelerate your time to market.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
    features: [
      "Cloud migration & strategy",
      "Infrastructure as Code (IaC)",
      "Kubernetes & containerization",
      "DevOps & CI/CD pipelines",
      "Cloud security & compliance",
      "Cost optimization & monitoring",
    ],
    techStack: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform"],
  },
  {
    id: "cybersecurity",
    icon: Shield,
    title: "Cybersecurity",
    description:
      "Protect your digital assets with enterprise-grade security solutions. Our cybersecurity experts provide comprehensive protection against evolving threats, ensuring your business remains secure and compliant.",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&h=400&fit=crop",
    features: [
      "Security audits & assessments",
      "Penetration testing",
      "Incident response planning",
      "Compliance management (GDPR, HIPAA, SOC 2)",
      "Zero-trust architecture",
      "Security awareness training",
    ],
    techStack: ["AWS WAF", "Cloudflare", "Splunk", "CrowdStrike", "Palo Alto", "Hashicorp Vault"],
  },
  {
    id: "data-analytics",
    icon: BarChart3,
    title: "Data Analytics",
    description:
      "Unlock the power of your data with advanced analytics solutions. We help you collect, process, and visualize data to uncover actionable insights that drive smarter business decisions.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop",
    features: [
      "Business intelligence dashboards",
      "Data warehousing & ETL pipelines",
      "Real-time data processing",
      "Predictive analytics",
      "Data governance & quality",
      "Custom reporting solutions",
    ],
    techStack: ["Snowflake", "Databricks", "Tableau", "Power BI", "Apache Spark", "Airflow"],
  },
  {
    id: "ai-machine-learning",
    icon: Brain,
    title: "AI & Machine Learning",
    description:
      "Harness the power of artificial intelligence to automate processes, enhance decision-making, and create intelligent products. Our ML engineers build production-ready AI systems that deliver real business value.",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&h=400&fit=crop",
    features: [
      "Custom ML model development",
      "Natural language processing",
      "Computer vision solutions",
      "Recommendation engines",
      "Predictive modeling",
      "LLM integration & fine-tuning",
    ],
    techStack: ["TensorFlow", "PyTorch", "OpenAI", "LangChain", "Hugging Face", "MLflow"],
  },
]

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
}

export default function Services() {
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
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xl text-blue-100 max-w-2xl mx-auto"
          >
            Comprehensive technology solutions to accelerate your digital transformation
          </motion.p>
        </div>
      </section>

      {/* Service Sections */}
      {services.map((service, index) => (
        <section
          key={service.id}
          className={`py-24 ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "md:grid-flow-dense" : ""}`}>
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={index % 2 === 1 ? "md:col-start-2" : ""}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mb-6 shadow-lg">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{service.title}</h2>
                <p className="text-gray-600 leading-relaxed mb-8">{service.description}</p>
                <div className="grid sm:grid-cols-2 gap-3 mb-8">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="mb-8">
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Tech Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {service.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm font-medium rounded-full border border-blue-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold px-6 py-3 rounded-full hover:shadow-xl transition-all"
                >
                  Get Started <ChevronRight className="w-4 h-4" />
                </a>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={index % 2 === 1 ? "md:col-start-1 md:row-start-1" : ""}
              >
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-72 md:h-96 object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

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
            Not Sure Which Service You Need?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto"
          >
            Our experts will analyze your requirements and recommend the perfect solution.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold px-8 py-4 rounded-full hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl text-lg"
            >
              Schedule a Free Consultation <ChevronRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
