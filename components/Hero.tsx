 "use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Puzzle, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen pt-28 pb-16 lg:pt-32 lg:pb-24 bg-[#F6F6FD] overflow-hidden flex items-center z-0">
      
      {/* ================= BACKGROUND BLOBS ================= */}
      <div className="absolute top-0 right-0 w-[150px] h-[150px] sm:w-[300px] sm:h-[300px] lg:w-[500px] lg:h-[500px] bg-[#EAEAF9] rounded-bl-full -z-10" />
      <div className="absolute bottom-0 left-0 w-[150px] h-[150px] sm:w-[250px] sm:h-[250px] lg:w-[400px] lg:h-[400px] bg-[#EAEAF9] rounded-tr-full -z-10" />
      
      <div className="hidden sm:block absolute top-1/4 left-10 w-2 h-2 rounded-full bg-pink-300" />
      <div className="hidden sm:block absolute bottom-1/4 right-10 w-3 h-3 rounded-full bg-blue-300" />
      <div className="hidden sm:block absolute top-20 right-1/3 w-2 h-2 rounded-full bg-yellow-400" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
        
        {/* ================= LEFT HALF (Text & Features) ================= */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-[55%] flex flex-col items-center lg:items-start text-center lg:text-left z-10"
        >
          {/* Main Heading - Updated with DARKER multi-colors word by word */}
          <h1 className="text-4xl sm:text-6xl lg:text-[4.5rem] font-extrabold leading-[1.15] lg:leading-[1.1] tracking-tight">
            <span className="text-[#D31245]">K2</span>{" "}
            <span className="text-[#C25915]">Educating</span>{" "}
            <span className="text-[#B58500]">with</span>{" "}
            <br className="hidden sm:block" /> 
            <span className="text-[#207924]">Heart</span>{" "}
            <span className="text-[#0D71A1]">and</span>{" "}
            <span className="text-[#5B29C4]">Care</span>
          </h1>

          {/* 4 Colored Dots */}
          <div className="flex justify-center lg:justify-start gap-2.5 mt-5 sm:mt-8">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F4C542]"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#49B5E7]"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#F36969]"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#F09458]"></span>
          </div>

          {/* Subheading */}
          <p className="mt-5 sm:mt-6 text-sm sm:text-base lg:text-lg text-[#6C6788] max-w-md leading-relaxed px-2 lg:px-0">
            We have been proudly shaping young minds and nurturing the potential of every child since 1989.
          </p>

          {/* Button */}
          <div className="mt-8 sm:mt-10">
            <Link
              href="https://www.rehablito.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center bg-[#6542D0] text-white px-8 py-3.5 rounded-full font-semibold text-sm sm:text-base transition-transform hover:scale-105 shadow-[0_8px_20px_rgba(101,66,208,0.3)]"
            >
              Powered by - <span className="text-[#FFD700] ml-1">Rehablito</span>
            </Link>
          </div>

          {/* Features (01, 02, 03) - Hidden on Mobile, Visible as Grid on Desktop */}
          <div className="hidden lg:grid mt-20 w-full grid-cols-3 gap-6">
            
            {/* Feature 1 */}
            <div className="flex flex-col items-start">
              <h3 className="text-3xl font-extrabold text-[#281D52]">01.</h3>
              <div className="h-[3px] w-6 bg-[#F4C542] mt-2 mb-3 rounded-full"></div>
              <p className="text-sm text-[#6C6788] pr-4">
                Early Preschool and Toddlers programs.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col items-start">
              <h3 className="text-3xl font-extrabold text-[#281D52]">02.</h3>
              <div className="h-[3px] w-6 bg-[#F36969] mt-2 mb-3 rounded-full"></div>
              <p className="text-sm text-[#6C6788] pr-4">
                Preparing lessons for kindergarten.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col items-start">
              <h3 className="text-3xl font-extrabold text-[#281D52]">03.</h3>
              <div className="h-[3px] w-6 bg-[#49B5E7] mt-2 mb-3 rounded-full"></div>
              <p className="text-sm text-[#6C6788] pr-4">
                Workshops and events for parents.
              </p>
            </div>

          </div>
        </motion.div>

        {/* ================= RIGHT HALF (Image & Graphics) ================= */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-full lg:w-[45%] relative flex justify-center items-center mt-6 lg:mt-0 pb-10 lg:pb-0"
        >
          {/* Main Pink Circle Area */}
          <div className="relative w-[260px] h-[260px] sm:w-[380px] sm:h-[380px] lg:w-[460px] lg:h-[460px]">
            
            {/* ================= UPDATED: SOLID & THICKER RED CONNECTING ARC ================= */}
            <motion.div 
              initial={{ opacity: 0, rotate: 0 }}
              animate={{ opacity: 1, rotate: 15 }}
              transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
              className="absolute -inset-5 sm:-inset-8 lg:-inset-10 rounded-full border-t-[4px] border-l-[4px] border-[#FF2A5F] z-0 opacity-80 pointer-events-none"
            />

            {/* Background Pink Circle */}
            <div className="absolute inset-0 rounded-full border-[8px] sm:border-[10px] border-[#FBE3E8] bg-[#E25571] shadow-xl z-0"></div>
            
            {/* Center Image */}
            <div className="absolute inset-[8px] sm:inset-[10px] overflow-hidden rounded-full z-0">
              <Image
                src="/k2.png" 
                alt="Student"
                fill
                priority
                className="object-cover object-center"
              />
            </div>

            {/* Floating Icon 1 (Book) */}
            <motion.div 
              animate={{ y: [0, -8, 0] }} 
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-2 -right-3 sm:top-8 sm:-right-6 w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-full shadow-[0_10px_25px_rgba(0,0,0,0.1)] flex items-center justify-center z-10"
            >
              <BookOpen className="text-[#49B5E7] w-6 h-6 sm:w-8 sm:h-8" />
            </motion.div>

            {/* Floating Icon 2 (Sparkles) */}
            <motion.div 
              animate={{ y: [0, 8, 0] }} 
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              className="absolute top-12 -left-4 sm:top-16 sm:-left-8 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-[0_10px_25px_rgba(0,0,0,0.1)] flex items-center justify-center z-10"
            >
              <Sparkles className="text-[#9D71F6] w-5 h-5 sm:w-6 sm:h-6" />
            </motion.div>

            {/* Floating Icon 3 (Puzzle) */}
            <motion.div 
              animate={{ y: [0, -6, 0] }} 
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute bottom-6 -left-2 sm:bottom-10 sm:-left-4 w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-full shadow-[0_10px_25px_rgba(0,0,0,0.1)] flex items-center justify-center z-10"
            >
              <Puzzle className="text-[#F36969] w-6 h-6 sm:w-8 sm:h-8" />
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}