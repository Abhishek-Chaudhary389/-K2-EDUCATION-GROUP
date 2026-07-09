"use client";
import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Stethoscope,
  Laptop,
  Zap,
  Flame,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

interface Course {
  name: string;
  fee: string;
  type: string;
  duration: string;
  eligibility: string;
  highlight?: boolean;
}

interface CourseStream {
  title: string;
  icon: LucideIcon;
  feeNote: string;
  courses: Course[];
}

// ─── Course Data ────────────────────────────────────────────────────────────
const courseData: Record<string, CourseStream> = {
  paramedical: {
    title: "Paramedical",
    icon: Stethoscope,
    feeNote: "Examination & Prospectus fees ₹650/- + ₹100/- per candidate.",
    courses: [
      { name: "Diploma in Veterinary Assistant", fee: "₹50,000", type: "Fixed", duration: "2 Years", eligibility: "10+2" },
      { name: "Diploma in Lab Technician", fee: "₹50,000", type: "Fixed", duration: "2 Years", eligibility: "10+2" },
      { name: "Diploma in Dental Health Worker", fee: "₹50,000", type: "Fixed", duration: "2 Years", eligibility: "10+2" },
      { name: "Diploma in Ward Boy (DWB)", fee: "₹50,000", type: "Fixed", duration: "2 Years", eligibility: "10+2", highlight: true },
      { name: "Diploma in Community Medical Services & Essential Drugs", fee: "₹50,000", type: "Fixed", duration: "2 Years", eligibility: "10+2" },
      { name: "Diploma in X-Ray Technician", fee: "₹50,000", type: "Fixed", duration: "2 Years", eligibility: "10+2" },
      { name: "Diploma in First Aid in Emergency", fee: "₹50,000", type: "Fixed", duration: "2 Years", eligibility: "10+2" },
      { name: "Certificate in Ultrasound", fee: "₹25,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Certificate in Lab Technician", fee: "₹25,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Certificate in General Duty Assistant - GDA", fee: "₹25,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Certificate in Ward Boy", fee: "₹25,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Multipurpose Health Worker (MALE)", fee: "₹25,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Certificate in First Aid", fee: "₹25,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Certificate in X-Ray Technician", fee: "₹25,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Multipurpose Health Worker (FEMALE)", fee: "₹25,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Certificate in Operation Theatre Technician", fee: "₹25,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Certificate in Medical Dresser", fee: "₹25,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
    ],
  },
  "computer-it": {
    title: "Computer & IT",
    icon: Laptop,
    feeNote: "Examination & Prospectus fees ₹650/- + ₹100/- + ₹100/- per candidate.",
    courses: [
      { name: "Certificate in Hardware and Networking (CERC-133)", fee: "₹6,500", type: "Fixed", duration: "3 Months", eligibility: "—" },
      { name: "Certificate in Operating Systems (CERC 135)", fee: "₹6,500", type: "Fixed", duration: "3 Months", eligibility: "—" },
      { name: "Computer Fundamentals, MS Office & Internet (CERC-136)", fee: "₹6,500", type: "Fixed", duration: "3 Months", eligibility: "—" },
      { name: "Hindi and English Typing (CERC 139)", fee: "₹2,500", type: "Fixed", duration: "3 Months", eligibility: "—" },
      { name: "Certificate in Smart Phone Repairing (CERC-140)", fee: "₹6,500", type: "Fixed", duration: "3 Months", eligibility: "—" },
      { name: "Certificate in Microsoft Office (CERC-101)", fee: "₹4,000", type: "Fixed", duration: "3 Months", eligibility: "—" },
      { name: "Certificate in Tally 9.0 (CERC-104)", fee: "₹4,000", type: "Fixed", duration: "3 Months", eligibility: "—" },
      { name: "Certificate in DTP (CERC-103)", fee: "₹4,000", type: "Fixed", duration: "3 Months", eligibility: "—" },
      { name: "Diploma in Computer Engineering (DIPC-116)", fee: "₹7,500", type: "Fixed", duration: "3 Months", eligibility: "—" },
      { name: "Diploma in DTP & Tally (DIPC-141)", fee: "₹7,500", type: "Months", duration: "6 Months", eligibility: "—" },
      { name: "Diploma in Computer Hardware and Networking (DIPC-121)", fee: "₹12,500", type: "Fixed", duration: "6 Months", eligibility: "—" },
      { name: "Advance Diploma in Computer Application (ADDC-125)", fee: "₹25,000", type: "Fixed", duration: "1 Year", eligibility: "10+2" },
      { name: "Diploma in DTP & Tally (DDT - Advanced) (ADDC-125)", fee: "₹17,500", type: "Fixed", duration: "1 Year", eligibility: "—" },
      { name: "Diploma in Computer Hardware and Networking (ADDC-127)", fee: "₹25,000", type: "Fixed", duration: "1 Year", eligibility: "10+2" },
      { name: "Advance Diploma in Software Development (ADDC-124)", fee: "₹25,000", type: "Fixed", duration: "2 Years", eligibility: "10+2" },
    ],
  },
  "electrical-mechanical": {
    title: "Electrical & Mechanical",
    icon: Zap,
    feeNote: "Examination & Prospectus fees ₹650/- + ₹100/- per candidate.",
    courses: [
      { name: "Certificate in Consumer Electronics Radio & TV Technology", fee: "₹6,500", type: "Fixed", duration: "1 Month", eligibility: "No Formal Qualification" },
      { name: "Certificate in Electrical Home Appliance Repairs", fee: "₹6,500", type: "Fixed", duration: "3 Months", eligibility: "No Formal Qualification" },
      { name: "Certificate in Industrial Electrician", fee: "₹6,500", type: "Fixed", duration: "3 Months", eligibility: "8th" },
      { name: "Certificate in Four Wheeler Mechanic (CAFW)", fee: "₹7,500", type: "Fixed", duration: "3 Months", eligibility: "8th" },
      { name: "Certificate in Electrician (CE)", fee: "₹6,500", type: "Fixed", duration: "6 Months", eligibility: "10th" },
      { name: "Certificate in Lift Mechanic", fee: "₹6,500", type: "Fixed", duration: "6 Months", eligibility: "8th" },
      { name: "Certificate in Two Wheeler Mechanic", fee: "₹7,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Diploma in Lift Mechanic", fee: "₹7,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Diploma in Two Wheeler Mechanic - DATW", fee: "₹10,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Diploma in Electrician", fee: "₹12,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Diploma in Industrial Electrician", fee: "₹12,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Diploma in Electrical Wiring", fee: "₹12,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Diploma in Electrical Home Appliances", fee: "₹12,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Diploma in Washing Machine and Cooler - DWMC", fee: "₹25,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Diploma in AC and Refrigeration Mechanic - CARC", fee: "₹25,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
    ],
  },
  "fire-safety": {
    title: "Fire & Safety",
    icon: Flame,
    feeNote: "Examination & Prospectus fees ₹650/- + ₹100/- per candidate.",
    courses: [
      { name: "Certificate in Fire Technician", fee: "₹10,000", type: "Fixed", duration: "6 Months", eligibility: "8th" },
      { name: "Certificate in Electrical Safety", fee: "₹10,000", type: "Fixed", duration: "6 Months", eligibility: "8th" },
      { name: "Certificate in Industrial Safety", fee: "₹10,000", type: "Fixed", duration: "6 Months", eligibility: "8th" },
      { name: "Diploma in Fireman", fee: "₹12,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Diploma in Fire and Safety Technician", fee: "₹12,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Diploma in Electrical Safety", fee: "₹20,500", type: "Fixed", duration: "1 Year", eligibility: "10+2" },
      { name: "Diploma in Fire & Safety Engineering Techniques", fee: "₹20,500", type: "Fixed", duration: "1 Year", eligibility: "10+2" },
      { name: "Diploma in Industrial Safety", fee: "₹12,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
    ],
  },
  "teacher-training": {
    title: "Teacher Training",
    icon: BookOpen,
    feeNote: "Examination & Prospectus fees ₹650/- + ₹100/- per candidate.",
    courses: [
      { name: "Diploma in Early Childhood Care and Education (ECCE-01)", fee: "₹12,500", type: "Annual", duration: "1 Year", eligibility: "10th" },
      { name: "Diploma in Yoga Teacher Training (YTT)", fee: "₹12,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Diploma in Physical Teacher Training (PTT)", fee: "₹12,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Diploma in Computer Teacher Training (CTT)", fee: "₹12,500", type: "Fixed", duration: "1 Year", eligibility: "10th" },
      { name: "Advance Diploma in Early Childhood Care and Education (ECCE-02)", fee: "₹25,000", type: "Fixed", duration: "2 Years", eligibility: "10+2" },
    ],
  },
};

const tabs = [
  { id: "paramedical", label: "Paramedical", icon: Stethoscope },
  { id: "computer-it", label: "Computer & IT", icon: Laptop },
  { id: "electrical-mechanical", label: "Electrical & Mechanical", icon: Zap },
  { id: "fire-safety", label: "Fire & Safety", icon: Flame },
  { id: "teacher-training", label: "Teacher Training", icon: BookOpen },
];

const streamIds = tabs.map((tab) => tab.id);

// ─── Row animation variants ──────────────────────────────────────────────────
const rowVariants = {
  hidden: { opacity: 0, x: -24 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.04, duration: 0.35, ease: "easeOut" as const },
  }),
};

// ─── Page Content ────────────────────────────────────────────────────────────
function CoursesPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(() => {
    const streamParam = searchParams.get("stream");
    return streamParam && courseData[streamParam] ? streamParam : "paramedical";
  });
  const streamSectionRef = useRef<HTMLElement>(null);
  const autoAdvancedFromRef = useRef<string | null>(null);

  useEffect(() => {
    const streamParam = searchParams.get("stream");
    if (!streamParam || !courseData[streamParam] || streamParam === activeTab) return;

    const timeoutId = window.setTimeout(() => {
      setActiveTab(streamParam);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [activeTab, searchParams]);

  const handleTabChange = (tabId: string) => {
  setActiveTab(tabId);
  // Scroll to section logic
  const element = document.getElementById(tabId);
  if (element) {
    const yOffset = -180; // Navbar ki height ke hisaab se adjust karein
    const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
  router.push(`/courses?stream=${tabId}`, { scroll: false });
};

  const currentData = courseData[activeTab];
  const IconComp = currentData.icon;

  // Track scroll to make second nav float
  const [tabScrolled, setTabScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setTabScrolled(window.scrollY > 280);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const currentIndex = streamIds.indexOf(activeTab);
      const nextTab = streamIds[currentIndex + 1];

      if (!nextTab || autoAdvancedFromRef.current === activeTab) return;

      const nearBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 180;

      if (nearBottom) {
        autoAdvancedFromRef.current = activeTab;
        setActiveTab(nextTab);
        router.push(`/courses?stream=${nextTab}`, { scroll: false });
        window.setTimeout(() => {
          streamSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [activeTab, router]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-stream");
            if (id) setActiveTab(id);
          }
        });
      },
      { threshold: 0.3 }
    );

    document.querySelectorAll("section[data-stream]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);
  return (
    <main className="min-h-screen bg-[#f5f6f8] text-gray-800">
      <Navbar />

      {/* ── Hero Section ────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden pt-20"
        style={{
          background: "#0a192f",
          minHeight: "320px",
        }}
      >
        {/* Subtle noise/grain overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")" }} />

        {/* Glowing orbs */}
        <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full opacity-20" style={{ background: "radial-gradient(circle, #6d28d9, transparent 70%)" }} />
        <div className="absolute bottom-0 right-1/3 w-56 h-56 rounded-full opacity-20" style={{ background: "radial-gradient(circle, #1d4ed8, transparent 70%)" }} />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          {/* Left content */}
          <div className="flex-1">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-5"
            >
              <span className="flex items-center gap-2 bg-white/10 border border-white/20 text-white text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-[#d61115] animate-pulse" />
                Courses
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight mb-4"
            >
              Certificates &amp; Diplomas
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="text-blue-200/80 text-sm sm:text-base leading-7 mb-8 max-w-lg"
            >
              Browse job-oriented programs across five career-focused streams.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3"
            >
              {[
                { value: "60+", label: "Total Programs" },
                { value: "5", label: "Career Streams" },
                { value: "8th+", label: "Entry Paths" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/10 border border-white/15 backdrop-blur-sm rounded-xl px-4 py-3 sm:px-5 min-w-0 sm:min-w-[120px] text-center"
                >
                  <p className="text-2xl font-black text-white">{stat.value}</p>
                  <p className="text-[10px] font-semibold tracking-widest text-blue-200/70 uppercase mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Decorative Donut Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:flex items-center justify-center flex-shrink-0 w-52 h-52 relative"
          >
            <svg viewBox="0 0 160 160" className="w-full h-full drop-shadow-xl" fill="none">
              {/* Outer donut segments */}
              <circle cx="80" cy="80" r="64" stroke="rgba(255,255,255,0.05)" strokeWidth="28" fill="none" />
              {/* Red segment */}
              <circle
                cx="80" cy="80" r="64"
                stroke="#d61115"
                strokeWidth="28"
                fill="none"
                strokeDasharray="100 302"
                strokeDashoffset="0"
                strokeLinecap="round"
                style={{ transformOrigin: "80px 80px", transform: "rotate(-90deg)" }}
              />
              {/* Purple segment */}
              <circle
                cx="80" cy="80" r="64"
                stroke="#7c3aed"
                strokeWidth="28"
                fill="none"
                strokeDasharray="80 322"
                strokeDashoffset="-100"
                strokeLinecap="round"
                style={{ transformOrigin: "80px 80px", transform: "rotate(-90deg)" }}
              />
              {/* Light gray segment */}
              <circle
                cx="80" cy="80" r="64"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="28"
                fill="none"
                strokeDasharray="122 280"
                strokeDashoffset="-180"
                strokeLinecap="round"
                style={{ transformOrigin: "80px 80px", transform: "rotate(-90deg)" }}
              />
              {/* Inner circle */}
              <circle cx="80" cy="80" r="44" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              <text x="80" y="75" textAnchor="middle" fill="white" fontSize="14" fontWeight="800">60+</text>
              <text x="80" y="92" textAnchor="middle" fill="rgba(200,200,255,0.6)" fontSize="7" fontWeight="600" letterSpacing="1">PROGRAMS</text>
            </svg>
          </motion.div>
        </div>
      </section>

     {/* ── Tab Bar — Sticky & Floating ─────────────────────────────────── */}
<motion.section
  className="sticky top-[70px] md:top-[80px] z-40 transition-all duration-300"
  animate={{
    backgroundColor: tabScrolled
      ? "rgba(255,255,255,0.92)"
      : "rgba(255,255,255,1)",
    boxShadow: tabScrolled
      ? "0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)"
      : "0 1px 0 rgba(0,0,0,0.06)",
    backdropFilter: tabScrolled ? "blur(20px)" : "blur(0px)",
  }}
  transition={{ duration: 0.3 }}
>
  <div className="max-w-6xl mx-auto px-3 sm:px-4">
    {/* Mobile Scrollable */}
    <div className="flex overflow-x-auto whitespace-nowrap gap-2 py-3 no-scrollbar">
      {tabs.map((tab, tabIdx) => {
        const TabIcon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <motion.button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: tabIdx * 0.06, duration: 0.35 }}
            whileHover={{ scale: 1.05, y: -1 }}
            whileTap={{ scale: 0.96 }}
            className={`relative flex-shrink-0 flex items-center gap-2 px-4 md:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 ${
              isActive
                ? "bg-[#d61115] text-white shadow-md shadow-red-300/50"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            }`}
          >
            <TabIcon className="h-4 w-4" />
            {tab.label}

            {isActive && (
              <motion.span
                layoutId="active-pill"
                className="absolute inset-0 rounded-full bg-[#d61115] -z-10"
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 32,
                }}
              />
            )}
          </motion.button>
        );
      })}
    </div>
  </div>
</motion.section>

{/* ── Stream Header Card ───────────────────────────────────────────── */}
{/* ── All Sections Rendered for Infinite Scroll Feel ─────────────────────── */}
<div className="max-w-6xl mx-auto px-4 mt-2 pb-20">
  {tabs.map((tab) => {
    const data = courseData[tab.id];
    const IconComp = tab.icon;

    return (
      <section
        key={tab.id}
        id={tab.id}
        data-stream={tab.id}
        className="scroll-mt-32 mb-16"
      >
        {/* Stream Header Card */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm px-4 sm:px-6 py-5 flex flex-col md:flex-row items-start justify-between gap-5 sticky top-[140px] z-10">
          <div className="flex items-start sm:items-center gap-4 sm:gap-5">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0">
              <IconComp className="h-6 w-6 sm:h-7 sm:w-7 text-[#d61115]" />
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-widest text-[#d61115] uppercase mb-1">
                Stream
              </p>
              <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight">
                {data.title}
              </h1>
            </div>
          </div>
          <p className="text-xs text-gray-500 max-w-[220px]">{data.feeNote}</p>
        </div>

        {/* Table Content */}
        <div className="mt-4 bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm">
          <div className="hidden md:grid grid-cols-[56px_minmax(280px,1fr)_95px_85px_90px_90px] bg-[#0d2040] text-white text-sm font-semibold">
            <div className="px-4 py-4">#</div>
            <div className="px-4 py-4">Course Name</div>
            <div className="px-4 py-4">Fee</div>
            <div className="px-4 py-4">Fee Type</div>
            <div className="px-4 py-4">Duration</div>
            <div className="px-4 py-4">Eligibility</div>
          </div>
          
          <div className="divide-y divide-gray-100">
            {data.courses.map((course: Course, idx: number) => (
              <div key={`${tab.id}-${idx}`} className="grid md:grid-cols-[56px_minmax(280px,1fr)_95px_85px_90px_90px] items-center text-sm p-4 hover:bg-red-50/40">
                <div className="hidden md:block px-4"><span className="w-6 h-6 rounded-full bg-gray-100 text-gray-600 text-xs flex items-center justify-center font-bold">{idx + 1}</span></div>
                <div className="font-medium">{course.name}</div>
                <div className="text-[#d61115] font-semibold md:px-4">{course.fee}</div>
                <div className="hidden md:block px-4">{course.type}</div>
                <div className="hidden md:block px-4">{course.duration}</div>
                <div className="hidden md:block px-4">{course.eligibility}</div>
                
                {/* Mobile View inside map */}
                <div className="md:hidden grid grid-cols-2 gap-2 mt-2 text-xs text-gray-500">
                    <p>Duration: {course.duration}</p>
                    <p>Eligibility: {course.eligibility}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  })}
</div>
      <Footer />
    </main>
  );
}

// ─── Export ──────────────────────────────────────────────────────────────────
export default function CoursesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f6f8]" />}>
      <CoursesPageContent />
    </Suspense>
  );
}
