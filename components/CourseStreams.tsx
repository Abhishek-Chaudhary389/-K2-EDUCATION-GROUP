"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { 
  Stethoscope, 
  Laptop, 
  Settings, 
  Flame, 
  GraduationCap, 
  ArrowRight 
} from "lucide-react";

// Streams data with accurate counts from your brochures
const streams = [
  {
    id: "paramedical",
    title: "Paramedical",
    count: 17,
    icon: Stethoscope,
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-500",
    desc: "Job-oriented health programs including Lab Technician, X-Ray, and Veterinary Assistant diplomas.",
    link: "/courses?stream=paramedical"
  },
  {
    id: "computer-it",
    title: "Computer & IT",
    count: 16,
    icon: Laptop,
    color: "from-indigo-500/20 to-purple-500/20",
    iconColor: "text-indigo-500",
    desc: "Master hardware, networking, software development, web application design, and accounting tools.",
    link: "/courses?stream=computer-it"
  },
  {
    id: "electrical-mechanical",
    title: "Electrical & Mechanical",
    count: 21,
    icon: Settings,
    color: "from-amber-500/20 to-orange-500/20",
    iconColor: "text-orange-500",
    desc: "Industrial training in Electrician skills, AC refrigeration, and multi-wheeler mechanics.",
    link: "/courses?stream=electrical-mechanical"
  },
  {
    id: "fire-safety",
    title: "Fire & Safety",
    count: 9,
    icon: Flame,
    color: "from-[#d61115]/20 to-rose-500/20",
    iconColor: "text-[#d61115]",
    desc: "Certified programs focusing on industrial safety execution, fire-fighting techniques, and protection management.",
    link: "/courses?stream=fire-safety"
  },
  {
    id: "teacher-training",
    title: "Teacher Training",
    count: 5,
    icon: GraduationCap,
    color: "from-emerald-500/20 to-teal-500/20",
    iconColor: "text-emerald-500",
    desc: "Advanced training modules for early childhood care, yoga specialization, and physical education.",
    link: "/courses?stream=teacher-training"
  }
];

// Framer Motion Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 15 }
  }
};

export default function CourseStreams() {
  return (
    <section className="py-24 bg-[#0a192f] relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500bg-[#d61115]px] /5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-blue-600/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Animated Main Heading Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-3 px-4 py-1.5 rounded-full bg-[#d61115]/10 border border-[#d61115]/20"
          >
            <span className="text-[#d61115] font-semibold tracking-wide text-xs uppercase sm:text-sm">
              Our Disciplines
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-4"
          >
            Five Streams, <span className="text-[#d61115] relative inline-block">One Summit</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-base sm:text-lg text-gray-400 font-medium leading-relaxed"
          >
            Choose from over 60 job-oriented programs across five career-focused departments designed to secure your professional future.
          </motion.p>
        </div>

        {/* Responsive Grid System */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {streams.map((stream) => {
            const IconComponent = stream.icon;
            return (
              <motion.div
                key={stream.id}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative rounded-2xl bg-[#172a45] border border-gray-800/60 p-6 sm:p-8 flex flex-col justify-between overflow-hidden shadow-xl hover:border-[#d61115]/30 transition-colors duration-300"
              >
                {/* Dynamic Gradient Background Glow on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stream.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                <div>
                  {/* Top Row: Icon and Course Count Badge */}
                  <div className="flex justify-between items-start mb-6">
                    <div className={`p-4 rounded-xl bg-gray-900/40 border border-gray-800 group-hover:border-transparent transition-colors`}>
                      <IconComponent className={`h-7 w-7 ${stream.iconColor}`} />
                    </div>
                    <span className="text-xs font-bold tracking-wider uppercase px-3 py-1.5 rounded-md bg-gray-900/60 text-gray-300 border border-gray-800 group-hover:border-gray-700">
                      {stream.count} Courses
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-400 transition-colors">
                    {stream.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed mb-6">
                    {stream.desc}
                  </p>
                </div>

                {/* Bottom Row: Read More Action Button */}
                <div className="pt-2 border-t border-gray-800/50 group-hover:border-transparent">
                  <Link 
                    href={stream.link}
                    className="inline-flex items-center gap-2 text-sm font-bold text-white group-hover:text-[#d61115] transition-colors"
                  >
                    Read More 
                    <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1.5 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
        
      </div>
    </section>
  );
}
