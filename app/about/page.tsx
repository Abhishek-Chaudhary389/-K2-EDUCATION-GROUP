"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useRouter } from "next/navigation";
import { Sparkles, Target, Eye, Heart, BookOpen, ArrowRight } from "lucide-react";

export default function AboutPage() {
  const router = useRouter();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3 } }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" as const } }
  };

  const steps = [
    { id: "01", title: "Discover", desc: "Every program starts with a practical question: what skill will help a student earn, grow, and stand taller in the real world?", image: "https://ik.imagekit.io/p1zilg8a6/k25.jpg?updatedAt=1782720979950" },
    { id: "02", title: "Design", desc: "Our teams align eligibility, duration, practical modules, and assessments around employable skills across healthcare, IT, electrical, fire safety, and teaching.", image: "https://ik.imagekit.io/p1zilg8a6/k21.jpg?updatedAt=1782720979959" },
    { id: "03", title: "Train", desc: "Hands-on training, supportive mentors, and clear milestones help students move from classroom confidence to workplace confidence.", image: "https://ik.imagekit.io/p1zilg8a6/k24.jpg?updatedAt=1782720979899" }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.5 }
    })
  };

  return (
    <main className="min-h-screen bg-white text-[#0a192f] overflow-hidden">
      <Navbar />

      {/* HERO SECTION */}
      <motion.section 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        className="relative pt-32 pb-20 px-6 bg-[#0a192f] text-white"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d61115]/20 border-[#d61115]/50 mb-6">
            <Sparkles className="h-4 w-4 text-[#d61115]" />
            <span className="text-xs uppercase tracking-widest font-bold">About K2 Education</span>
          </motion.div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            A foundation built on skills, service, and summits.
          </h1>
        </div>
      </motion.section>

      {/* METHODOLOGY WITH ANIMATED IMAGES */}
      <motion.section variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="py-24 px-6 max-w-6xl mx-auto">
        <div className="space-y-32">
          {steps.map((step, idx) => (
            <motion.div key={idx} variants={itemVariants} className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-16`}>
              <div className="w-full md:w-1/2 space-y-4">
                <span className="text-[#d61115] font-black text-xl">{step.id}</span>
                <h3 className="text-4xl font-black">{step.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed">{step.desc}</p>
              </div>
              
              <div className="w-full md:w-1/2 relative group overflow-hidden rounded-3xl h-[400px]">
                <motion.img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.08, opacity: 0.85 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  whileHover={{ scale: 1.04 }}
                  viewport={{ once: true, amount: 0.45 }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="absolute inset-0 bg-[#0a192f]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* MISSION/VISION CARDS */}
      <section className="py-20 bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { icon: Target, title: "Mission", desc: "Equip every student with industry-ready skills." },
            { icon: Eye, title: "Vision", desc: "India's most trusted skill-first launchpad." },
            { icon: Heart, title: "Values", desc: "Integrity, excellence, and accessibility." }
          ].map((card, i) => (
            <motion.div 
              key={i} 
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              whileHover={{ y: -12, scale: 1.03, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              className="p-10 rounded-3xl border border-white/5 shadow-2xl bg-[#0a192f] relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a2d4d] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              <div className="mb-6 inline-block p-3 rounded-xl bg-gradient-to-tr from-[#d61115] to-red-700 shadow-lg relative z-10">
                <card.icon className="h-8 w-8 text-white" strokeWidth={2} />
              </div>
              <h3 className="text-2xl font-black mb-4 text-white relative z-10">{card.title}</h3>
              <p className="text-gray-400 leading-relaxed relative z-10">{card.desc}</p>
              <div className="absolute bottom-0 left-0 h-1.5 w-0 bg-[#d61115] group-hover:w-full transition-all duration-700 ease-out shadow-[0_0_15px_rgba(220,17,21,0.7)]" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 text-center px-6">
        <BookOpen className="h-12 w-12 text-[#d61115] mx-auto mb-6" />
        <h2 className="text-4xl font-black mb-6">Ready to start your journey?</h2>
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => router.push('/courses')}
          className="bg-gradient-to-r from-[#d61115] to-blue-900 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 mx-auto hover:shadow-2xl transition-all"
        >
          Explore Courses <ArrowRight className="h-4 w-4" />
        </motion.button>
      </section>

      <Footer />
    </main>
  );
}
