"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowLeft, ChevronRight, CheckCircle, ExternalLink, Clock, Users, Award } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "FinFlow Banking Platform",
    category: "Web",
    tags: ["React", "Node.js", "AWS"],
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=1200&h=600&fit=crop",
    client: "FinFlow Financial",
    duration: "8 months",
    team: "12 members",
    overview: "A next-generation digital banking platform that serves over 2 million users across North America. The platform provides real-time transaction processing, AI-powered fraud detection, and a seamless omnichannel experience across web and mobile.",
    challenge: "FinFlow was struggling with an outdated monolithic banking system that couldn't scale to meet growing customer demand. Legacy infrastructure led to frequent downtime, slow transaction processing, and poor mobile experience.",
    solution: "We architected a cloud-native microservices platform on AWS, rebuilt the mobile experience with React Native, and implemented real-time data pipelines for fraud detection. The system handles 10M+ daily transactions with 99.99% uptime.",
    results: [
      { metric: "99.99%", label: "Platform Uptime" },
      { metric: "2M+", label: "Active Users" },
      { metric: "40%", label: "Faster Transactions" },
      { metric: "60%", label: "Cost Reduction" },
    ],
    features: [
      "Real-time transaction processing with sub-second latency",
      "AI-powered fraud detection and prevention system",
      "Omnichannel experience across web, iOS, and Android",
      "Automated compliance reporting and audit trails",
      "Personalized financial insights and recommendations",
      "Secure P2P payments and fund transfers",
    ],
    techStack: [
      { name: "React", color: "bg-blue-100 text-blue-700" },
      { name: "Node.js", color: "bg-green-100 text-green-700" },
      { name: "AWS", color: "bg-amber-100 text-amber-700" },
      { name: "PostgreSQL", color: "bg-indigo-100 text-indigo-700" },
      { name: "Kubernetes", color: "bg-cyan-100 text-cyan-700" },
      { name: "Terraform", color: "bg-purple-100 text-purple-700" },
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=500&fit=crop",
    ],
    testimonial: {
      quote: "BharatIO transformed our digital banking experience. Their team's expertise in cloud architecture and user experience design was instrumental in our successful digital transformation.",
      author: "Jennifer Martinez",
      role: "CTO, FinFlow Financial",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face",
    },
  },
  {
    id: 2,
    title: "HealthTrack Mobile App",
    category: "Mobile",
    tags: ["React Native", "Firebase"],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=600&fit=crop",
    client: "HealthTrack Inc.",
    duration: "6 months",
    team: "8 members",
    overview: "A comprehensive mobile health tracking application that connects patients with healthcare providers, manages medical records, and provides AI-powered health insights. The app serves 500K+ users across 200+ healthcare facilities.",
    challenge: "HealthTrack needed a unified mobile platform that could integrate with multiple electronic health record (EHR) systems while maintaining HIPAA compliance and providing a consumer-grade user experience.",
    solution: "We developed a cross-platform mobile app using React Native with real-time sync via Firebase. The architecture includes end-to-end encryption, offline-first capabilities, and seamless EHR integration through standardized APIs.",
    results: [
      { metric: "500K+", label: "Active Users" },
      { metric: "200+", label: "Healthcare Facilities" },
      { metric: "4.8", label: "App Store Rating" },
      { metric: "35%", label: "Patient Engagement Up" },
    ],
    features: [
      "Secure video consultations with healthcare providers",
      "Real-time health metrics tracking and monitoring",
      "AI-powered symptom checker and health insights",
      "Integrated prescription management and refills",
      "Appointment scheduling with smart reminders",
      "HIPAA-compliant messaging and file sharing",
    ],
    techStack: [
      { name: "React Native", color: "bg-blue-100 text-blue-700" },
      { name: "Firebase", color: "bg-amber-100 text-amber-700" },
      { name: "TypeScript", color: "bg-indigo-100 text-indigo-700" },
      { name: "Node.js", color: "bg-green-100 text-green-700" },
      { name: "MongoDB", color: "bg-emerald-100 text-emerald-700" },
      { name: "Twilio", color: "bg-red-100 text-red-700" },
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1551650975-5198a815a0e1?w=800&h=500&fit=crop",
    ],
    testimonial: {
      quote: "The HealthTrack app exceeded our expectations. The team delivered a polished, intuitive experience that our patients love. Patient engagement scores increased by 35% within the first quarter.",
      author: "Dr. Robert Chen",
      role: "CEO, HealthTrack Inc.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    },
  },
  {
    id: 3,
    title: "CloudSync Enterprise",
    category: "Cloud",
    tags: ["AWS", "Kubernetes", "Terraform"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&h=600&fit=crop",
    client: "DataSync Corp",
    duration: "10 months",
    team: "15 members",
    overview: "A multi-cloud data synchronization platform that enables enterprises to seamlessly migrate, sync, and manage data across AWS, Azure, and GCP. The platform processes 50TB+ of data daily with zero data loss.",
    challenge: "DataSync Corp needed a solution to help enterprises manage data across multiple cloud providers without vendor lock-in. Existing solutions were either too complex or didn't provide adequate data consistency guarantees.",
    solution: "We designed a distributed data replication system using Kubernetes operators, custom Terraform providers, and event-driven architecture. The platform provides real-time data synchronization with conflict resolution and rollback capabilities.",
    results: [
      { metric: "50TB+", label: "Daily Data Processed" },
      { metric: "0%", label: "Data Loss" },
      { metric: "3x", label: "Faster Migrations" },
      { metric: "45%", label: "Cost Savings" },
    ],
    features: [
      "Multi-cloud data synchronization in real-time",
      "Automated disaster recovery and failover",
      "Data validation and consistency checking",
      "Custom migration workflows and rollback support",
      "Comprehensive audit logging and compliance",
      "Cost optimization and resource recommendations",
    ],
    techStack: [
      { name: "AWS", color: "bg-amber-100 text-amber-700" },
      { name: "Kubernetes", color: "bg-cyan-100 text-cyan-700" },
      { name: "Terraform", color: "bg-purple-100 text-purple-700" },
      { name: "Go", color: "bg-blue-100 text-blue-700" },
      { name: "Kafka", color: "bg-red-100 text-red-700" },
      { name: "Prometheus", color: "bg-orange-100 text-orange-700" },
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=500&fit=crop",
    ],
    testimonial: {
      quote: "CloudSync has been a game-changer for our multi-cloud strategy. The automation and reliability of the platform have dramatically simplified our data management operations.",
      author: "Sarah Thompson",
      role: "VP of Engineering, DataSync Corp",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face",
    },
  },
  {
    id: 4,
    title: "AI Retail Analytics",
    category: "AI",
    tags: ["TensorFlow", "Python", "BigQuery"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop",
    client: "ShopSmart Retail",
    duration: "7 months",
    team: "10 members",
    overview: "An AI-powered retail analytics platform that provides real-time demand forecasting, inventory optimization, and customer behavior analysis for a major retail chain with 500+ stores nationwide.",
    challenge: "ShopSmart was experiencing stockouts and overstock issues across their supply chain, resulting in $50M+ annual losses. Their existing forecasting system was inaccurate and couldn't handle real-time data.",
    solution: "We built a machine learning pipeline using TensorFlow for demand forecasting, BigQuery for data warehousing, and custom dashboards for real-time visualization. The system processes 10M+ transactions daily.",
    results: [
      { metric: "95%", label: "Forecast Accuracy" },
      { metric: "$30M+", label: "Annual Savings" },
      { metric: "25%", label: "Inventory Reduction" },
      { metric: "500+", label: "Stores Deployed" },
    ],
    features: [
      "Real-time demand forecasting with ML models",
      "Automated inventory replenishment recommendations",
      "Customer segmentation and behavior analysis",
      "Dynamic pricing optimization engine",
      "Supply chain anomaly detection and alerts",
      "Interactive dashboards with drill-down analytics",
    ],
    techStack: [
      { name: "TensorFlow", color: "bg-orange-100 text-orange-700" },
      { name: "Python", color: "bg-blue-100 text-blue-700" },
      { name: "BigQuery", color: "bg-blue-100 text-blue-700" },
      { name: "Looker", color: "bg-purple-100 text-purple-700" },
      { name: "Apache Airflow", color: "bg-green-100 text-green-700" },
      { name: "dbt", color: "bg-red-100 text-red-700" },
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=500&fit=crop",
    ],
    testimonial: {
      quote: "The AI analytics platform has revolutionized our supply chain operations. We've seen a dramatic improvement in forecast accuracy and significant cost savings across our entire network.",
      author: "Michael Park",
      role: "Supply Chain Director, ShopSmart",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=face",
    },
  },
  {
    id: 5,
    title: "EcoMarket Marketplace",
    category: "Web",
    tags: ["Next.js", "GraphQL", "Stripe"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=600&fit=crop",
    client: "EcoMarket Inc.",
    duration: "6 months",
    team: "9 members",
    overview: "A sustainable e-commerce marketplace connecting eco-conscious consumers with verified sustainable brands. The platform features carbon footprint tracking, blockchain-based supply chain verification, and community-driven reviews.",
    challenge: "EcoMarket needed a scalable marketplace platform that could verify seller sustainability claims, track product carbon footprints, and provide a trustworthy shopping experience for environmentally conscious consumers.",
    solution: "We built a Next.js platform with GraphQL API layer, Stripe payment integration, and blockchain-based supply chain verification. The platform supports 10K+ sellers and 500K+ products.",
    results: [
      { metric: "10K+", label: "Active Sellers" },
      { metric: "500K+", label: "Products Listed" },
      { metric: "3M+", label: "Monthly Visitors" },
      { metric: "92%", label: "Customer Satisfaction" },
    ],
    features: [
      "Verified sustainable seller onboarding and verification",
      "Product carbon footprint calculator and tracking",
      "Blockchain-based supply chain transparency",
      "Community reviews and sustainability ratings",
      "Smart search with eco-filtering and recommendations",
      "Carbon offset integration at checkout",
    ],
    techStack: [
      { name: "Next.js", color: "bg-gray-100 text-gray-700" },
      { name: "GraphQL", color: "bg-pink-100 text-pink-700" },
      { name: "Stripe", color: "bg-purple-100 text-purple-700" },
      { name: "PostgreSQL", color: "bg-indigo-100 text-indigo-700" },
      { name: "Redis", color: "bg-red-100 text-red-700" },
      { name: "Solidity", color: "bg-gray-100 text-gray-700" },
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1553729459-afe8f4e5f5f9?w=800&h=500&fit=crop",
    ],
    testimonial: {
      quote: "EcoMarket has become the go-to platform for sustainable shopping. The team delivered an incredibly polished experience that perfectly balances user experience with our sustainability mission.",
      author: "Lisa Green",
      role: "Founder & CEO, EcoMarket",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    },
  },
  {
    id: 6,
    title: "FitLife Wellness App",
    category: "Mobile",
    tags: ["Flutter", "Dart", "HealthKit"],
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=1200&h=600&fit=crop",
    client: "FitLife Wellness",
    duration: "5 months",
    team: "7 members",
    overview: "A holistic wellness application combining fitness tracking, nutrition planning, mental health support, and social community features. The app uses AI to create personalized wellness plans for each user.",
    challenge: "FitLife wanted to differentiate in a crowded fitness app market by offering a truly holistic approach to wellness that integrates physical fitness, nutrition, mental health, and social accountability.",
    solution: "We developed a cross-platform app using Flutter with native HealthKit and Google Fit integration. The AI-powered recommendation engine creates personalized workout, meal, and meditation plans.",
    results: [
      { metric: "1M+", label: "Downloads" },
      { metric: "4.9", label: "App Store Rating" },
      { metric: "80%", label: "30-Day Retention" },
      { metric: "3x", label: "User Growth YoY" },
    ],
    features: [
      "AI-personalized workout and nutrition plans",
      "Integration with Apple Health and Google Fit",
      "Guided meditation and stress management tools",
      "Social community challenges and groups",
      "Meal tracking with barcode scanning",
      "Progress analytics with visual insights",
    ],
    techStack: [
      { name: "Flutter", color: "bg-blue-100 text-blue-700" },
      { name: "Dart", color: "bg-teal-100 text-teal-700" },
      { name: "Firebase", color: "bg-amber-100 text-amber-700" },
      { name: "TensorFlow Lite", color: "bg-orange-100 text-orange-700" },
      { name: "HealthKit", color: "bg-red-100 text-red-700" },
      { name: "Google Fit", color: "bg-green-100 text-green-700" },
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=500&fit=crop",
    ],
    testimonial: {
      quote: "FitLife has transformed how our users approach wellness. The personalized AI plans and beautiful UX have made us one of the highest-rated wellness apps on both app stores.",
      author: "Alex Rivera",
      role: "CPO, FitLife Wellness",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    },
  },
  {
    id: 7,
    title: "DataVault Security Suite",
    category: "Cloud",
    tags: ["Azure", "Docker", "Splunk"],
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&h=600&fit=crop",
    client: "SecureShield Inc.",
    duration: "9 months",
    team: "14 members",
    overview: "An enterprise-grade cloud security platform providing real-time threat detection, automated incident response, and compliance management. The platform protects 100K+ endpoints across global enterprise customers.",
    challenge: "SecureShield needed a unified security platform that could aggregate logs and alerts from diverse sources, detect sophisticated threats in real-time, and automate response workflows.",
    solution: "We built a security information and event management (SIEM) platform on Azure using microservices architecture, machine learning for threat detection, and automated playbooks for incident response.",
    results: [
      { metric: "100K+", label: "Protected Endpoints" },
      { metric: "99.9%", label: "Threat Detection Rate" },
      { metric: "60%", label: "Faster Incident Response" },
      { metric: "80%", label: "Alert Reduction" },
    ],
    features: [
      "Real-time threat detection with ML models",
      "Automated incident response playbooks",
      "Multi-cloud log aggregation and analytics",
      "Compliance reporting for SOC 2, HIPAA, PCI",
      "Vulnerability scanning and patch management",
      "Security posture scoring and recommendations",
    ],
    techStack: [
      { name: "Azure", color: "bg-blue-100 text-blue-700" },
      { name: "Docker", color: "bg-blue-100 text-blue-700" },
      { name: "Splunk", color: "bg-green-100 text-green-700" },
      { name: "Python", color: "bg-yellow-100 text-yellow-700" },
      { name: "Elasticsearch", color: "bg-green-100 text-green-700" },
      { name: "Kafka", color: "bg-red-100 text-red-700" },
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=500&fit=crop",
    ],
    testimonial: {
      quote: "DataVault has completely transformed our security operations. The ML-powered threat detection catches sophisticated attacks that our previous tools missed entirely.",
      author: "James Chen",
      role: "CISO, SecureShield Inc.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
    },
  },
  {
    id: 8,
    title: "SmartVision AI Platform",
    category: "AI",
    tags: ["PyTorch", "OpenCV", "MLflow"],
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1200&h=600&fit=crop",
    client: "VisionTech Solutions",
    duration: "8 months",
    team: "11 members",
    overview: "A computer vision platform for industrial quality inspection that uses deep learning to detect defects in manufacturing processes with 99.7% accuracy, reducing waste and improving production efficiency.",
    challenge: "VisionTech needed to automate quality inspection across 50+ manufacturing lines. Manual inspection was slow, inconsistent, and missing critical defects, leading to costly recalls and waste.",
    solution: "We developed a computer vision system using PyTorch and OpenCV with custom CNN architectures. The platform integrates with existing manufacturing systems via MQTT and provides real-time defect detection.",
    results: [
      { metric: "99.7%", label: "Defect Detection Rate" },
      { metric: "80%", label: "Faster Inspection" },
      { metric: "50%", label: "Waste Reduction" },
      { metric: "$20M+", label: "Annual Savings" },
    ],
    features: [
      "Real-time defect detection on production lines",
      "Custom CNN models for specific defect types",
      "Automated quality reports and analytics dashboard",
      "Integration with MQTT and industrial IoT sensors",
      "Model retraining pipeline with continuous learning",
      "Multi-camera support with 4K video processing",
    ],
    techStack: [
      { name: "PyTorch", color: "bg-red-100 text-red-700" },
      { name: "OpenCV", color: "bg-blue-100 text-blue-700" },
      { name: "MLflow", color: "bg-blue-100 text-blue-700" },
      { name: "Python", color: "bg-yellow-100 text-yellow-700" },
      { name: "Kubernetes", color: "bg-cyan-100 text-cyan-700" },
      { name: "MQTT", color: "bg-orange-100 text-orange-700" },
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1535378620166-273708d44e4c?w=800&h=500&fit=crop",
    ],
    testimonial: {
      quote: "The SmartVision platform has revolutionized our quality control process. We've virtually eliminated defective products reaching customers and saved millions in potential recall costs.",
      author: "Dr. Emily Watson",
      role: "VP of Manufacturing, VisionTech",
      avatar: "https://images.unsplash.com/photo-1598550874175-4d0a6ad3c6f0?w=100&h=100&fit=crop&crop=face",
    },
  },
  {
    id: 9,
    title: "TravelPlus Booking System",
    category: "Web",
    tags: ["Vue.js", "Express", "MongoDB"],
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=600&fit=crop",
    client: "TravelPlus Global",
    duration: "7 months",
    team: "10 members",
    overview: "A modern travel booking platform that aggregates flights, hotels, and experiences from 500+ providers. Features AI-powered price prediction, itinerary optimization, and virtual travel assistant.",
    challenge: "TravelPlus needed to consolidate fragmented booking systems into a unified platform with real-time pricing, intelligent recommendations, and a seamless booking experience across web and mobile.",
    solution: "We built a Vue.js frontend with Express API gateway and microservices for different booking domains. The platform uses ML for price prediction and a chatbot for customer support.",
    results: [
      { metric: "500+", label: "Provider Integrations" },
      { metric: "40%", label: "Booking Conversion Up" },
      { metric: "2M+", label: "Monthly Searches" },
      { metric: "4.7", label: "User Rating" },
    ],
    features: [
      "Real-time flight, hotel, and experience booking",
      "AI-powered price prediction and alerts",
      "Smart itinerary optimization and planning",
      "Virtual travel assistant with natural language",
      "Loyalty program integration and rewards",
      "Multi-currency and multi-language support",
    ],
    techStack: [
      { name: "Vue.js", color: "bg-green-100 text-green-700" },
      { name: "Express", color: "bg-gray-100 text-gray-700" },
      { name: "MongoDB", color: "bg-emerald-100 text-emerald-700" },
      { name: "Redis", color: "bg-red-100 text-red-700" },
      { name: "Docker", color: "bg-blue-100 text-blue-700" },
      { name: "NLP", color: "bg-purple-100 text-purple-700" },
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&h=500&fit=crop",
    ],
    testimonial: {
      quote: "TravelPlus has transformed how our customers plan and book travel. The AI-powered recommendations and seamless booking experience have dramatically improved our conversion rates.",
      author: "David Nakamura",
      role: "CEO, TravelPlus Global",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    },
  },
]

const relatedProjects = [
  { id: 1, title: "FinFlow Banking Platform", image: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=300&h=200&fit=crop", category: "Web" },
  { id: 2, title: "HealthTrack Mobile App", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=300&h=200&fit=crop", category: "Mobile" },
  { id: 3, title: "CloudSync Enterprise", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&h=200&fit=crop", category: "Cloud" },
]

const categoryColors: Record<string, string> = {
  Web: "bg-blue-50 text-blue-600",
  Mobile: "bg-purple-50 text-purple-600",
  Cloud: "bg-cyan-50 text-cyan-600",
  AI: "bg-amber-50 text-amber-600",
}

export default function PortfolioDetail() {
  const params = useParams()
  const project = projects.find((p) => p.id === Number(params.slug))

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-blue-50 flex items-center justify-center">
            <span className="text-4xl">🔍</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Project Not Found</h1>
          <p className="text-gray-500 mb-8">The project you are looking for does not exist or has been removed.</p>
          <Link href="/portfolio" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-medium shadow-md hover:shadow-lg">
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-300/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-5xl mx-auto px-6">
          <Link href="/portfolio" className="inline-flex items-center gap-2 text-blue-200 hover:text-white transition-colors mb-8 group text-sm">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Portfolio
          </Link>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-md mb-5 ${categoryColors[project.category] || "bg-white/20 text-white"}`}>
              {project.category}
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              {project.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-blue-100 text-sm">
              <div className="flex items-center gap-2"><Users className="w-4 h-4" /> {project.client}</div>
              <div className="w-px h-5 bg-white/20" />
              <div className="flex items-center gap-2"><Clock className="w-4 h-4" /> {project.duration}</div>
              <div className="w-px h-5 bg-white/20" />
              <div className="flex items-center gap-2"><Award className="w-4 h-4" /> {project.team}</div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 -mt-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="rounded-2xl overflow-hidden shadow-xl"
        >
          <Image src={project.image} alt={project.title} width={1200} height={600} className="w-full h-[300px] md:h-[500px] object-cover" />
        </motion.div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-gray-600 text-lg leading-relaxed mb-12 max-w-3xl"
          >
            {project.overview}
          </motion.p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {project.results.map((r, i) => (
              <motion.div
                key={r.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 text-center border border-blue-100"
              >
                <p className="text-3xl font-bold text-blue-600 mb-1">{r.metric}</p>
                <p className="text-sm text-gray-600">{r.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-10 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-red-500 rounded-full" />
                The Challenge
              </h2>
              <p className="text-gray-600 leading-relaxed">{project.challenge}</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-green-500 rounded-full" />
                Our Solution
              </h2>
              <p className="text-gray-600 leading-relaxed">{project.solution}</p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mb-16"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-blue-500 rounded-full" />
              Key Features
            </h2>
            <div className="grid md:grid-cols-2 gap-3">
              {project.features.map((f, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <span className="text-gray-700">{f}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="mb-16"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-purple-500 rounded-full" />
              Tech Stack
            </h2>
            <div className="flex flex-wrap gap-3">
              {project.techStack.map((t) => (
                <span key={t.name} className={`px-4 py-2 rounded-lg text-sm font-medium ${t.color}`}>
                  {t.name}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="mb-16"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-amber-500 rounded-full" />
              Screenshots
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {project.screenshots.map((src, i) => (
                <div key={i} className="rounded-xl overflow-hidden shadow-md border border-gray-200">
                  <Image src={src} alt={`${project.title} screenshot ${i + 1}`} width={800} height={500} className="w-full h-52 object-cover" />
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.1 }}
            className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 md:p-10 text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-cyan-300/10 rounded-full translate-y-1/2 -translate-x-1/2" />
            <div className="relative">
              <svg className="w-8 h-8 mb-4 text-blue-200" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
              </svg>
              <p className="text-lg md:text-xl leading-relaxed mb-6 text-blue-50">&ldquo;{project.testimonial.quote}&rdquo;</p>
              <div className="flex items-center gap-4">
                <Image src={project.testimonial.avatar} alt={project.testimonial.author} width={52} height={52} className="rounded-full ring-2 ring-white/30" />
                <div>
                  <p className="font-semibold text-white">{project.testimonial.author}</p>
                  <p className="text-sm text-blue-200">{project.testimonial.role}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-bold text-gray-900">More Projects</h2>
            <Link href="/portfolio" className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedProjects.map((rp, i) => (
              <motion.div
                key={rp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link href={`/portfolio/${rp.id}`} className="group block bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-blue-200 hover:shadow-lg transition-all duration-300">
                  <div className="overflow-hidden aspect-[16/10]">
                    <Image src={rp.image} alt={rp.title} width={300} height={200} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">{rp.category}</span>
                    <h3 className="text-sm font-bold text-gray-900 mt-2 group-hover:text-blue-600 transition-colors">{rp.title}</h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
