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

// Streams data with updated Premium Light Theme Colors
const streams = [
  {
    id: "paramedical",
    title: "Paramedical",
    count: 17,
    icon: Stethoscope,
    iconBg: "bg-[#49B5E7]/15", // Soft Blue BG
    iconColor: "text-[#49B5E7]",
    desc: "Job-oriented health programs including Lab Technician, X-Ray, and Veterinary Assistant diplomas.",
    link: "/courses?stream=paramedical"
  },
  {
    id: "computer-it",
    title: "Computer & IT",
    count: 16,
    icon: Laptop,
    iconBg: "bg-[#9D71F6]/15", // Soft Purple BG
    iconColor: "text-[#9D71F6]",
    desc: "Master hardware, networking, software development, web application design, and accounting tools.",
    link: "/courses?stream=computer-it"
  },
  {
    id: "electrical-mechanical",
    title: "Electrical & Mechanical",
    count: 21,
    icon: Settings,
    iconBg: "bg-[#F4C542]/20", // Soft Yellow BG
    iconColor: "text-[#F5B50A]", // Darker yellow for text
    desc: "Industrial training in Electrician skills, AC refrigeration, and multi-wheeler mechanics.",
    link: "/courses?stream=electrical-mechanical"
  },
  {
    id: "fire-safety",
    title: "Fire & Safety",
    count: 9,
    icon: Flame,
    iconBg: "bg-[#FF2A5F]/10", // Soft Red BG
    iconColor: "text-[#FF2A5F]",
    desc: "Certified programs focusing on industrial safety execution, fire-fighting techniques, and protection management.",
    link: "/courses?stream=fire-safety"
  },
  {
    id: "teacher-training",
    title: "Teacher Training",
    count: 5,
    icon: GraduationCap,
    iconBg: "bg-emerald-500/15", // Soft Emerald BG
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
    transition: { type: "spring", stiffness: 100, damping: 15 }
  }
};

export default function CourseStreams() {
  return (
    <section className="py-24 bg-[#F8F8FF] relative overflow-hidden antialiased selection:bg-[#FF2A5F] selection:text-white">
      
      {/* Decorative Pastel Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#EBEBFC] to-transparent rounded-bl-full -z-10 opacity-70 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#FCE7EC] to-transparent rounded-tr-full -z-10 opacity-70 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        
        {/* Animated Main Heading Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-4 px-5 py-2 rounded-full bg-[#FF2A5F]/10 border border-[#FF2A5F]/20"
          >
            <span className="text-[#FF2A5F] font-bold tracking-wider text-xs uppercase sm:text-sm">
              Our Disciplines
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-[2.2rem] sm:text-4xl md:text-[3.2rem] font-extrabold text-[#291C52] tracking-tight leading-[1.15] mb-5"
          >
            Five Streams, <span className="text-[#FF2A5F] relative inline-block">One Summit</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-base sm:text-lg text-[#838096] font-medium leading-relaxed max-w-2xl mx-auto"
          >
            Choose from over 60 job-oriented programs across five career-focused departments designed to secure your professional future.
          </motion.p>
        </div>

        {/* Responsive Grid System for Cards */}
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
                whileHover={{ y: -8, scale: 1.01 }}
                // ================= UPDATED HERE =================
                // Added border-[2px] border-gray-200 to make it a distinct block
                className="group rounded-[24px] bg-white border-[2px] border-gray-200 p-8 flex flex-col justify-between shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(41,28,82,0.08)] hover:border-[#FF2A5F]/50 transition-all duration-300 cursor-pointer"
              >
                <div>
                  {/* Top Row: Icon and Course Count Badge */}
                  <div className="flex justify-between items-start mb-6">
                    {/* Soft colored background for icons */}
                    <div className={`p-4 rounded-2xl ${stream.iconBg} transition-transform duration-300 group-hover:scale-110`}>
                      <IconComponent className={`h-7 w-7 ${stream.iconColor}`} strokeWidth={2.5} />
                    </div>
                    {/* Light Badge */}
                    <span className="text-[11px] font-bold tracking-wider uppercase px-3.5 py-1.5 rounded-full bg-[#F6F6FD] text-[#6C6788] border border-[#EAEAF9] group-hover:text-[#291C52] transition-colors">
                      {stream.count} Courses
                    </span>
                  </div>

                  {/* Title & Description (Original colors returned) */}
                  <h3 className="text-[1.35rem] font-extrabold text-[#291C52] mb-3 group-hover:text-[#FF2A5F] transition-colors">
                    {stream.title}
                  </h3>
                  <p className="text-[14px] text-[#838096] font-medium leading-relaxed mb-6">
                    {stream.desc}
                  </p>
                </div>

                {/* Bottom Row: Read More Action Button (Original colors returned) */}
                <div className="pt-5 border-t border-[#EAEAF9] group-hover:border-[#FF2A5F]/20 transition-colors">
                  <Link 
                    href={stream.link}
                    className="inline-flex items-center gap-2 text-[15px] font-bold text-[#291C52] group-hover:text-[#FF2A5F] transition-colors"
                  >
                    Read More 
                    <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1.5 transition-transform" strokeWidth={2.5} />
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