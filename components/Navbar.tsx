"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setIsOpen(false);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [pathname]);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#e31c23] border-b border-white/20 shadow-lg shadow-[#e31c23]/30"
          : "bg-[#e31c23]/95 backdrop-blur-xl border-b border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo — clicking goes to home */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: [0, -5, 5, 0], scale: 1.08 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              {/* Glow ring on hover */}
              <div className="absolute inset-0 rounded-full bg-white/30 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <img
                src="/logo.png"
                alt="K2 Education Group Logo"
                className="h-14 w-14 rounded-full object-cover relative z-10 border-2 border-white/20 shadow-lg"
              />
            </motion.div>
            <div className="text-white font-bold leading-tight">
              <div className="text-lg sm:text-xl tracking-wider">K2 EDUCATION GROUP</div>
              <div className="text-[0.55rem] text-white/70 uppercase tracking-widest hidden sm:block">
                Unit of Rehablito Charitable Foundation
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 group ${
                  pathname === link.href
                    ? "text-white font-bold"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
                {/* Animated underline */}
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-white rounded-full transition-all duration-300 ${
                    pathname === link.href ? "w-4/5" : "w-0 group-hover:w-4/5"
                  }`}
                />
              </Link>
            ))}

            <Link href="/apply">
  <motion.button
    whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255,255,255,0.3)" }}
    whileTap={{ scale: 0.96 }}
    className="ml-3 bg-white text-[#e31c23] hover:bg-gray-100 px-6 py-2.5 rounded-full font-semibold transition-all duration-300 text-sm shadow-lg"
  >
    Apply Now →
  </motion.button>
</Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex md:hidden">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-gray-200 p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <X size={24} />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Menu size={24} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-[#e31c23]/98 backdrop-blur-xl border-t border-white/10"
          >
            <div className="px-4 pt-3 pb-5 space-y-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    href={link.href}
                    className={`flex items-center px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${
                      pathname === link.href
                        ? "bg-white/20 text-white font-bold"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {link.label}
                    {pathname === link.href && (
                      <span className="ml-auto w-2 h-2 rounded-full bg-white" />
                    )}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.07 }}
                className="pt-2"
              >
               <Link href="/apply" className="block">
  <motion.button
    whileTap={{ scale: 0.97 }}
    className="w-full bg-white text-[#e31c23] px-6 py-3.5 rounded-xl font-bold text-base shadow-lg transition-all"
  >
    Apply Now →
  </motion.button>
</Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}