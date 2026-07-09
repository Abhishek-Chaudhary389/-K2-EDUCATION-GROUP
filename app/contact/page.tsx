"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Sparkles,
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

// ─── Info cards ───────────────────────────────────────────────────────────────
const contactInfo = [
  {
    icon: Mail,
    label: "EMAIL",
    value: "info@k2educationgroup.org",
    color: "from-[#d61115] to-rose-600",
  },
  {
    icon: Phone,
    label: "PHONE",
    value: "+91 00000 00000",
    color: "from-blue-500 to-blue-700",
  },
  {
    icon: MapPin,
    label: "ADDRESS",
    value: "Rehablito Charitable Foundation, India",
    color: "from-purple-500 to-purple-700",
  },
];

// ─── Main Component ───────────────────────────────────────────────────────────
export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: "", email: "", phone: "", course: "", message: "" });
  };

  return (<main className="relative rounded-3xl bg-[#0a192f]">

    <Navbar />

    {/* ── HERO ──────────────────────────────────────────────────────────── */}
    {/* ── HERO ──────────────────────────────────────────────────────────── */}
    <section
      ref={heroRef}
      className="relative rounded-3xl pt-24 pb-10 sm:pt-32
  sm:pb-20
  min-h-fit lg:min-h-screen
  lg:flex
  lg:items-center
  bg-[#0a192f]
"
    >

      {/* Glowing Orbs */}
      <motion.div
        className="hidden lg:block absolute top-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.1), transparent 70%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 7, repeat: Infinity }}
      />
      <motion.div
        className="hidden lg:block absolute bottom-1/4 left-1/4 w-72 h-72 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(214,17,21,0.35), transparent 70%)",
        }}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          delay: 2,
        }}
      />

      {/* Grid Pattern (Desktop only) */}
      <div
        className="hidden lg:block absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `
        linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
      `,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 w-full">
        <div
          className="
max-w-7xl
mx-auto
px-5
sm:px-8
lg:px-12
w-full
"
        >
          <div className="grid
grid-cols-1
lg:grid-cols-12
gap-10
lg:gap-16
items-center">
            {/* ───────── Left Content ───────── */}
            <div className="
relative
lg:col-span-7
text-center
lg:text-left
">

              {/* Badge */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0}
                className="
inline-flex
items-center
gap-2
mb-5
mx-auto
lg:mx-0
"
              >
                <span className="flex items-center gap-2 bg-white/5 border border-white/10 text-white text-[10px] sm:text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full backdrop-blur-sm">
                  <Sparkles className="h-3 w-3" />
                  Admissions Support
                </span>
              </motion.div>

              {/* Heading */}
              <motion.h1
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.1}
                className="text-4xl
sm:text-5xl
md:text-6xl
lg:text-7xl
leading-[1.05]
tracking-tight leading-tight font-black"
              >
                <span className="text-white">Let&apos;s get</span>
                <br />
                <span className="bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent">
                  you started.
                </span>
              </motion.h1>

              {/* Description */}
              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.2}
                className="text-blue-200/70 text-sm md:text-base leading-relaxed mb-10 max-w-xl
mx-auto
lg:mx-0 mt-5"
              >
                Have a question about admissions, fees, eligibility, or
                programs? {" "}
                <span className="text-white font-semibold">
                  Send us a message
                </span> {" "}
                and our team will guide you toward the right course.
              </motion.p>

              {/* Feature Cards (Compact for Mobile) */}
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid
grid-cols-1
sm:grid-cols-2
gap-4
max-w-md
mx-auto
lg:mx-0"
              >
                {[
                  { icon: BookOpen, label: "Course guidance" },
                  { icon: MessageCircle, label: "Fast response" },
                ].map(({ icon: Icon, label }) => (
                  <motion.div
                    key={label}
                    variants={fadeUp}
                    whileHover={{ scale: 1.03 }}
                    className="flex items-center gap-3 bg-white/5 border border-white/10 backdrop-blur-sm px-4 py-3 rounded-xl"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-xs font-medium text-white">
                      {label}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* ───────── Right: Form ───────── */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.3}
              className="
w-full
lg:col-span-5
flex
justify-center
"
            >
             <div
  className="
relative
w-full
max-w-lg
bg-white
rounded-3xl
px-5
py-5
sm:px-7
sm:py-6
shadow-xl
overflow-hidden
"
>

                {/* Top Stripe */}
               

                {/* Icon */}
                <div className="absolute top-6 right-6 w-11 h-11 bg-[#0a192f] rounded-2xl flex items-center justify-center shadow-inner">
                  <Send className="h-5 w-5 text-white" />
                </div>

                <p className="text-[10px] font-bold tracking-widest uppercase text-red-600 mb-1">
                  Contact Form
                </p>

                <h2 className="text-2xl md:text-3xl font-black text-[#0a192f] mb-7">
                  Send us a message
                </h2>

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="py-16 text-center"
                    >
                      <div className="w-16 h-16 mx-auto rounded-full bg-green-50 flex items-center justify-center mb-5 border-2 border-green-100">
                        <CheckCircle2 className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        Message Sent!
                      </h3>
                      <p className="text-gray-600 text-sm">
                        We&apos;ll contact you within 24 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      className="space-y-3"
                    >
                      {/* Name, Email, Phone, Course (Map - Grid) */}
                      <div className="grid grid-cols-1
md:grid-cols-2 gap-4">
                        {(["name", "email", "phone", "course"] as const).map((field) => (
                          <div key={field}>
                            <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 tracking-wider">
                              {field === "name" ? "Full Name" : field}
                            </label>
                            <input
                              type={field === "email" ? "email" : "text"}
                              name={field}
                              value={formData[field]}
                              onChange={handleChange}
                              required
                              className="w-full h-12 sm:h-14 rounded-xl border border-gray-200 px-4 outline-none text-sm focus:border-red-500 transition"
                              placeholder={`Your ${field}`}
                            />
                          </div>
                        ))}
                      </div>

                      {/* Message (Separate - Full Width) */}
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 tracking-wider">
                          Message
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={2}
                          required
                          className="w-full rounded-xl border border-gray-200 p-4 outline-none text-sm resize-none focus:border-red-500 transition"
                          placeholder="Tell us about your query..."
                        />
                      </div>

                      {/* Submit Button */}
                      <motion.button
                        whileHover={{ scale: 1.01, y: -1 }}
                        whileTap={{ scale: 0.99 }}
                        type="submit"
                        className="w-full  h-12
sm:h-14
rounded-xl
sm:rounded-2xl
text-base
sm:text-lg bg-[#d61115] hover:bg-red-700 text-white font-bold flex items-center justify-center gap-2 transition shadow-lg shadow-red-900/20 text-lg mt-2"
                      >
                        Send Message
                        <ArrowRight className="w-5 h-5" />
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              {/* Watermark (Desktop Only) */}
              <div
                className="hidden xl:block absolute -left-16 top-1/2 -translate-y-1/2 text-[14rem] font-black text-white/[0.02] select-none pointer-events-none leading-none"
                style={{ writingMode: "vertical-rl" }}
              >
                CONTACT
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>

    {/* ================= CONTACT INFO ================= */}

    <section className="py-12 md:py-20 px-4 sm:px-6 bg-gray-50">

      <div className="max-w-6xl mx-auto">

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >

          {contactInfo.map(({ icon: Icon, label, value, color }, i) => (

            <motion.div
              key={label}
              variants={fadeUp}
              custom={i * .1}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl p-5 sm:p-6 shadow-md border border-gray-200"
            >

              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-5`}
              >
                <Icon className="w-6 h-6 text-white" />
              </div>

              <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
                {label}
              </p>

              <p className="font-semibold text-[#0a192f] break-words">
                {value}
              </p>

            </motion.div>

          ))}

        </motion.div>

      </div>

    </section>

    <Footer />
  </main>
  );
}
