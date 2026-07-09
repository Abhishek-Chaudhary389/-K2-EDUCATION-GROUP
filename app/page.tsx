'use client';

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CourseStreams from "@/components/CourseStreams";
import Footer from "@/components/Footer";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, Award, Users, ArrowRight } from "lucide-react";

export default function Home() {
  // --- Animation Variants ---
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  // High-energy spring animation for the Impact cards
  const springVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0, 
      transition: { type: "spring" as const, stiffness: 100, damping: 12 } 
    },
  };

  return (
    // Updated Background: Brand red
   <main className="min-h-screen bg-[#d61115] text-white font-sans overflow-hidden">
      <Navbar />
      <Hero />
      
      {/* ================= SECTION 1: THREE FEATURE CARDS (Deep Dark Blue) ================= */}
      {/* ================= SECTION 1: THREE FEATURE CARDS (Deep Dark Blue) ================= */}
<section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 sm:-mt-6 md:-mt-10 pb-10 sm:pb-14 md:pb-20">
  <motion.div
    variants={containerVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6"
  >

    {/* Card 1 */}
    <motion.div
      variants={itemVariants}
      whileHover={{ scale: 1.05, y: -10 }}
      className="bg-[#050b14] backdrop-blur-xl border border-blue-800/50 p-5 sm:p-6 rounded-2xl shadow-[0_10px_30px_rgba(30,58,138,0.4)] transition-all hover:border-blue-500 cursor-pointer"
    >
      <div className="text-blue-400 text-xs sm:text-sm font-bold tracking-widest mb-2">
        01 - ABOUT US
      </div>

      <h3 className="text-lg sm:text-xl font-bold text-white mb-3">
        Built for Real Outcomes
      </h3>

      <p className="text-blue-100/70 text-sm sm:text-base leading-6">
        A charitable foundation-run institute committed to skill-first,
        job-ready education across India.
      </p>
    </motion.div>

    {/* Card 2 */}
    <motion.div
      variants={itemVariants}
      whileHover={{ scale: 1.05, y: -10 }}
      className="bg-[#050b14] backdrop-blur-xl border border-blue-800/50 p-5 sm:p-6 rounded-2xl shadow-[0_10px_30px_rgba(30,58,138,0.4)] transition-all hover:border-blue-500 cursor-pointer"
    >
      <div className="text-blue-400 text-xs sm:text-sm font-bold tracking-widest mb-2">
        02 - OUR PROGRAMS
      </div>

      <h3 className="text-lg sm:text-xl font-bold text-white mb-3">
        50+ Industry Courses
      </h3>

      <p className="text-blue-100/70 text-sm sm:text-base leading-6">
        From short certificates to advanced 2-year diplomas designed with
        current job-market demand.
      </p>
    </motion.div>

    {/* Card 3 */}
    <motion.div
      variants={itemVariants}
      whileHover={{ scale: 1.05, y: -10 }}
      className="bg-[#050b14] backdrop-blur-xl border border-blue-800/50 p-5 sm:p-6 rounded-2xl shadow-[0_10px_30px_rgba(30,58,138,0.4)] transition-all hover:border-blue-500 cursor-pointer"
    >
      <div className="text-blue-400 text-xs sm:text-sm font-bold tracking-widest mb-2">
        03 - CAREER READY
      </div>

      <h3 className="text-lg sm:text-xl font-bold text-white mb-3">
        Job-Oriented Training
      </h3>

      <p className="text-blue-100/70 text-sm sm:text-base leading-6">
        Hands-on practical training, industry mentors, and certification
        that employers recognize.
      </p>
    </motion.div>

  </motion.div>
</section>

      <CourseStreams />

      {/* ================= SECTION 2: IMPACT AT A GLANCE (Animated Transparent Cards) ================= */}
     {/* ================= SECTION 2: IMPACT AT A GLANCE ================= */}
<section className="py-14 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 lg:px-20 relative border-t border-white/5 bg-black/10">

  <div className="max-w-7xl mx-auto">

    <motion.p
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="text-[11px] sm:text-xs tracking-[0.25em] uppercase mb-8 sm:mb-10 text-red-300 flex items-center gap-3 sm:gap-4"
    >
      <span className="w-8 sm:w-10 h-[1px] bg-red-400"></span>
      Impact at a glance
    </motion.p>

    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
    >
      {[
        { number: "60+", label: "JOB-ORIENTED COURSES" },
        { number: "5", label: "CAREER STREAMS" },
        { number: "10+", label: "YEARS OF TRAINING" },
        { number: "10k+", label: "STUDENTS EMPOWERED" },
      ].map((stat, index) => (
        <motion.div
          key={index}
          variants={springVariants}
          whileHover={{
            scale: 1.08,
            y: -8,
            rotate: index % 2 === 0 ? 2 : -2,
            backgroundColor: "rgba(255,255,255,0.15)",
          }}
          className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-5 sm:p-6 md:p-8 flex flex-col justify-center items-center text-center shadow-2xl transition-colors duration-300 group min-h-[170px] sm:min-h-[210px]"
        >
          <motion.h2
            whileHover={{
              scale: 1.15,
              color: "#93c5fd",
            }}
            className="text-3xl sm:text-4xl md:text-6xl font-extrabold mb-2 sm:mb-3 text-white drop-shadow-md"
          >
            {stat.number}
          </motion.h2>

          <p className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-red-200 leading-5">
            {stat.label}
          </p>

          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: 40, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-[3px] bg-blue-500 mt-4 sm:mt-5 rounded-full group-hover:w-20 group-hover:bg-red-400 transition-all duration-500"
          />
        </motion.div>
      ))}
    </motion.div>

  </div>

</section>

      {/* ================= SECTION 3: WHY K2 ================= */}

<section className="py-14 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-12 lg:px-20 max-w-7xl mx-auto overflow-hidden">

  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14 lg:gap-16 items-center">

    {/* Left: Image */}
    <motion.div
      initial={{ opacity: 0, x: -50, rotate: -5 }}
      whileInView={{ opacity: 1, x: 0, rotate: 0 }}
      transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
      viewport={{ once: true }}
      className="relative"
    >
      <div className="rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/20 relative h-[300px] sm:h-[380px] md:h-[450px] w-full">
        <img
          src="https://ik.imagekit.io/p1zilg8a6/k24.avif"
          alt="Students studying"
          className="object-cover w-full h-full hover:scale-110 transition-transform duration-1000"
        />

        <div
          className="absolute inset-0 mix-blend-multiply"
          style={{ backgroundColor: "rgba(3,16,37,0.3)" }}
        />
      </div>

      {/* Badge 1 */}
      <motion.div
        animate={{ y: [-10, 10, -10] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute bottom-4 sm:-bottom-5 md:-bottom-6 left-4 sm:left-6 bg-[#050b14]/90 backdrop-blur-xl border border-blue-500/30 px-4 sm:px-6 py-3 sm:py-4 rounded-2xl shadow-xl flex flex-col z-10"
      >
        <span className="text-[10px] sm:text-xs text-blue-400 font-bold uppercase tracking-wider mb-1">
          Lab-Ready
        </span>

        <span className="text-sm sm:text-lg text-white font-bold">
          Hands-on skills
        </span>
      </motion.div>

      {/* Badge 2 */}
      <motion.div
        animate={{ y: [10, -10, 10] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        className="absolute bottom-4 sm:-bottom-10 md:-bottom-12 right-4 sm:right-6 bg-[#d61115] border-[#d61115] text-white px-4 sm:px-6 py-3 sm:py-5 rounded-2xl shadow-2xl flex flex-col items-center justify-center z-10"
      >
        <Award size={20} className="sm:w-6 sm:h-6 mb-1" />

        <span className="font-bold text-base sm:text-xl">
          Certified
        </span>

        <span className="text-[10px] sm:text-xs text-red-200">
          Recognised diplomas
        </span>
      </motion.div>
    </motion.div>

    {/* Right */}
    <div className="mt-6 lg:mt-0">

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-xs sm:text-sm font-bold tracking-widest uppercase mb-4 text-red-400 flex items-center gap-3 sm:gap-4"
      >
        <span className="w-6 sm:w-8 h-[1px] bg-red-400"></span>
        WHY K2
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5 sm:mb-6"
      >
        Education that climbs with you.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-blue-100/80 text-base sm:text-lg leading-7 mb-8"
      >
        We blend industry-relevant curriculum with practical training and
        supportive mentorship so every student leaves ready for real work.
      </motion.p>

      {/* Features */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="space-y-3 sm:space-y-4 mb-8 sm:mb-10"
      >
        {[
          "Affordable, transparent fee structure",
          "Practical labs and industry exposure",
          "Recognised certificates and diplomas",
          "Open to learners from 8th standard onwards",
        ].map((text, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            whileHover={{
              scale: 1.03,
              x: 10,
              backgroundColor: "rgba(255,255,255,0.1)",
            }}
            className="flex items-center gap-3 sm:gap-4 bg-white/5 backdrop-blur-sm p-3 sm:p-4 rounded-xl shadow-sm border border-white/10 cursor-default transition-colors"
          >
            <div className="text-blue-300 bg-blue-500/20 p-2 rounded-full flex-shrink-0">
              <CheckCircle2 size={18} className="sm:w-5 sm:h-5" />
            </div>

            <span className="text-sm sm:text-base font-medium text-white leading-6">
              {text}
            </span>
          </motion.div>
        ))}
      </motion.div>

      <Link href="/courses" className="inline-flex">
        <motion.span
          whileHover={{ scale: 1.05, paddingRight: "2rem" }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-blue-950 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base flex items-center gap-2 hover:bg-blue-50 transition-all shadow-xl shadow-white/10"
        >
          See all programs
          <ArrowRight size={18} />
        </motion.span>
      </Link>

    </div>

  </div>
</section>

      {/* ================= SECTION 4: CTA BANNER ================= */}
      {/* ================= CTA SECTION ================= */}
<section className="px-4 sm:px-6 md:px-12 lg:px-20 max-w-7xl mx-auto pb-14 sm:pb-16 md:pb-20">

  <motion.div
    initial={{ opacity: 0, scale: 0.9, y: 50 }}
    whileInView={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ duration: 0.8, type: "spring" }}
    viewport={{ once: true }}
    className="relative overflow-hidden bg-black/40 backdrop-blur-xl border border-[#031025]/30 rounded-[1.75rem] sm:rounded-[2rem] p-6 sm:p-8 md:p-12 lg:p-16 flex flex-col md:flex-row items-center md:items-center justify-between gap-8 md:gap-10 shadow-2xl"
  >

    {/* Animated Blue Blob */}
    <motion.div
      animate={{
        scale: [1, 1.5, 1],
        opacity: [0.1, 0.4, 0.1],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
      }}
      style={{ backgroundColor: "#d61115" }}
      className="absolute top-0 right-0 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 rounded-full blur-[80px] md:blur-[100px] translate-x-1/2 -translate-y-1/2 pointer-events-none"
    />

    {/* Animated Red Blob */}
    <motion.div
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.1, 0.3, 0.1],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        delay: 2,
      }}
      className="absolute bottom-0 left-0 w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 bg-[#d61115] rounded-full blur-[80px] md:blur-[100px] -translate-x-1/2 translate-y-1/2 pointer-events-none"
    />

    {/* Left Content */}
    <div className="relative z-10 text-center md:text-left max-w-xl">

      <motion.div
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.5 }}
        className="inline-block"
      >
        <Users
          size={32}
          className="sm:w-10 sm:h-10 mb-4 sm:mb-6"
          style={{ color: "#031025" }}
        />
      </motion.div>

      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight mb-2 md:mb-0">
        Take the first step toward a job-ready future.
      </h2>

    </div>

    {/* CTA Button */}
    <Link href="/apply" className="relative z-10">
      <motion.span
        whileHover={{
          scale: 1.08,
          backgroundColor: "#020a17",
          color: "#ffffff",
        }}
        whileTap={{ scale: 0.95 }}
        style={{ backgroundColor: "#031025" }}
        className="flex items-center justify-center gap-2 text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base border border-white/10 transition-all whitespace-nowrap"
      >
        Apply Today
        <ArrowRight size={18} />
      </motion.span>
    </Link>

  </motion.div>

</section>

      <Footer />
    </main>
  );
}
