"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  X,
  FileText,
  Calendar,
  Award
} from "lucide-react";

// ─── Animation variants ───────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: d, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { type: "spring" as const, stiffness: 300, damping: 25 } 
  },
  exit: { opacity: 0, scale: 0.95, y: 20, transition: { duration: 0.2 } }
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function ApplyNowPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dob: "",
    qualification: "",
    course: "",
  });
  
  const [showPopup, setShowPopup] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
    setFormData({ name: "", email: "", phone: "", dob: "", qualification: "", course: "" });
  };

  return (
    <main className="relative rounded-3xl bg-[#0a192f]">
      <Navbar />

      <section
        ref={heroRef}
        className="relative rounded-3xl pt-24 pb-10 sm:pt-32 sm:pb-20 min-h-fit lg:min-h-screen lg:flex lg:items-center bg-[#0a192f] overflow-hidden"
      >
        <motion.div
          className="hidden lg:block absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(214,17,21,0.15), transparent 70%)",
          }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="hidden lg:block absolute bottom-0 right-1/4 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(59,130,246,0.15), transparent 70%)",
          }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        />

        <div className="relative z-10 w-full">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              
              <div className="relative lg:col-span-6 text-center lg:text-left pt-10">
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0}
                  className="inline-flex items-center gap-2 mb-6 mx-auto lg:mx-0"
                >
                  <span className="flex items-center gap-2 bg-red-600/20 border border-red-500/30 text-red-400 text-[10px] sm:text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full backdrop-blur-sm">
                    <GraduationCap className="h-4 w-4" />
                    Session 2026-2027
                  </span>
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.1}
                  className="text-4xl sm:text-5xl md:text-6xl font-black leading-[1.1] tracking-tight"
                >
                  <span className="text-white">Begin your</span>
                  <br />
                  <span className="bg-gradient-to-r from-red-500 to-rose-400 bg-clip-text text-transparent">
                    Application.
                  </span>
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.2}
                  className="text-blue-200/70 text-sm md:text-base leading-relaxed mb-10 max-w-lg mx-auto lg:mx-0 mt-6"
                >
                  Join K2 Education Group and shape your future. Fill out the application form with your accurate details. Our admission counselors will review your profile and get back to you shortly.
                </motion.p>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0"
                >
                  {[
                    { icon: FileText, label: "Simple Process", desc: "Takes 2 minutes" },
                    { icon: Award, label: "Scholarships", desc: "Up to 100% available" },
                  ].map(({ icon: Icon, label, desc }) => (
                    <motion.div
                      key={label}
                      variants={fadeUp}
                      className="flex flex-col items-start p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
                    >
                      <Icon className="h-6 w-6 text-red-400 mb-3" />
                      <span className="text-sm font-bold text-white mb-1">{label}</span>
                      <span className="text-xs text-blue-200/60">{desc}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.3}
                className="w-full lg:col-span-6 flex justify-center lg:justify-end"
              >
                <div className="relative w-full max-w-xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border-4 border-white/20">
                  <h2 className="text-2xl font-black text-[#0a192f] mb-1">Apply Now</h2>
                  <p className="text-sm text-gray-500 mb-6 font-medium">Please fill in all the required fields.</p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 tracking-wider">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full h-12 rounded-xl border border-gray-200 px-4 outline-none text-sm focus:border-red-500 focus:ring-2 focus:ring-red-100 transition text-black"
                          placeholder="John Doe"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 tracking-wider">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full h-12 rounded-xl border border-gray-200 px-4 outline-none text-sm focus:border-red-500 focus:ring-2 focus:ring-red-100 transition text-black"
                          placeholder="john@example.com"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 tracking-wider">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full h-12 rounded-xl border border-gray-200 px-4 outline-none text-sm focus:border-red-500 focus:ring-2 focus:ring-red-100 transition text-black"
                          placeholder="+91 00000 00000"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 tracking-wider flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> Date of Birth *
                        </label>
                        <input
                          type="date"
                          name="dob"
                          value={formData.dob}
                          onChange={handleChange}
                          required
                          className="w-full h-12 rounded-xl border border-gray-200 px-4 outline-none text-sm focus:border-red-500 focus:ring-2 focus:ring-red-100 transition text-gray-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 tracking-wider">
                        Highest Qualification *
                      </label>
                      <select
                        name="qualification"
                        value={formData.qualification}
                        onChange={handleChange}
                        required
                        className="w-full h-12 rounded-xl border border-gray-200 px-4 outline-none text-sm focus:border-red-500 focus:ring-2 focus:ring-red-100 transition bg-white text-gray-600"
                      >
                        <option value="" disabled>Select your qualification</option>
                        <option value="10th">10th Standard / Matriculation</option>
                        <option value="12th">12th Standard / Intermediate</option>
                        <option value="diploma">Diploma</option>
                        <option value="bachelors">Bachelor's Degree</option>
                        <option value="masters">Master's Degree or higher</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 tracking-wider">
                        Interested Course *
                      </label>
                      <select
                        name="course"
                        value={formData.course}
                        onChange={handleChange}
                        required
                        className="w-full h-12 rounded-xl border border-gray-200 px-4 outline-none text-sm focus:border-red-500 focus:ring-2 focus:ring-red-100 transition bg-white text-gray-600"
                      >
                        <option value="" disabled>Select a course</option>
                        <option value="btech">B.Tech (Engineering)</option>
                        <option value="bca">BCA (Computer Applications)</option>
                        <option value="bba">BBA (Business Admin)</option>
                        <option value="mbbs">MBBS / Medical Sciences</option>
                        <option value="other">Other Programs</option>
                      </select>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.01, y: -1 }}
                      whileTap={{ scale: 0.99 }}
                      type="submit"
                      className="w-full h-14 rounded-xl text-base sm:text-lg bg-gradient-to-r from-[#d61115] to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-bold flex items-center justify-center gap-2 transition shadow-lg shadow-red-900/20 mt-6"
                    >
                      Submit Application
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                    
                    <p className="text-center text-xs text-gray-400 mt-3 font-medium">
                      By submitting, you agree to our Terms & Privacy Policy.
                    </p>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showPopup && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closePopup}
              className="absolute inset-0 bg-[#0a192f]/80 backdrop-blur-sm"
            />
            
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl overflow-hidden text-center z-10"
            >
              <button 
                onClick={closePopup}
                className="absolute top-4 right-4 p-2 bg-gray-50 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-500 to-rose-500" />

              <div className="mx-auto w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6 border-4 border-green-100">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </div>

              <h3 className="text-2xl font-black text-[#0a192f] mb-2">
                Application Received!
              </h3>
              
              <p className="text-gray-500 text-sm mb-8 leading-relaxed">
                Thank you for applying to K2 Education Group. Your application ID has been generated. Our admission counselor will contact you within 24 hours.
              </p>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={closePopup}
                className="w-full h-12 rounded-xl bg-[#0a192f] hover:bg-[#112a4d] text-white font-bold transition"
              >
                Done
              </motion.button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer /> 
    </main>
  );
}