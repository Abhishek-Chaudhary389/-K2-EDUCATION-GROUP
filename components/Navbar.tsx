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

  // Handle Scroll efficiently
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu instantly on route change (without setTimeout)
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#e31c23] border-b border-white/20 shadow-lg shadow-[#e31c23]/30"
          : "bg-[#e31c23]/95 backdrop-blur-xl border-b border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-3 group" onClick={() => setIsOpen(false)}>
            <div className="relative transition-transform duration-300 hover:scale-105">
              <div className="absolute inset-0 rounded-full bg-white/30 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <img
                src="/logo.png"
                alt="K2 Education Group Logo"
                className="h-12 w-12 sm:h-14 sm:w-14 rounded-full object-cover relative z-10 border-2 border-white/20 shadow-lg"
              />
            </div>
            <div className="text-white font-bold leading-tight">
              <div className="text-base sm:text-lg lg:text-xl tracking-wider">K2 EDUCATION GROUP</div>
              <div className="text-[0.5rem] sm:text-[0.55rem] text-white/70 uppercase tracking-widest hidden sm:block">
                Unit of Rehablito Charitable Foundation
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2 lg:gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3 lg:px-4 py-2 rounded-lg text-sm lg:text-base font-medium transition-colors duration-200 group ${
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
              <button className="ml-2 lg:ml-4 bg-white text-[#e31c23] hover:bg-gray-100 px-5 lg:px-6 py-2.5 rounded-full font-semibold transition-transform hover:scale-105 active:scale-95 text-sm lg:text-base shadow-lg hover:shadow-white/20">
                Apply Now →
              </button>
            </Link>
          </div>

          {/* Mobile Hamburger (Optimized with CSS instead of Framer Motion) */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2 focus:outline-none transition-transform active:scale-95"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden fixed top-20 left-0 w-full bg-[#e31c23] border-t border-white/10 overflow-y-auto pb-24"
          >
            <div className="flex flex-col px-4 pt-6 space-y-4">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)} // Instant close on click
                    className={`flex items-center px-4 py-4 rounded-xl text-lg font-medium transition-all duration-200 ${
                      pathname === link.href
                        ? "bg-white/20 text-white font-bold"
                        : "text-white/90 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {link.label}
                    {pathname === link.href && (
                      <span className="ml-auto w-2.5 h-2.5 rounded-full bg-white shadow-sm" />
                    )}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="pt-4 mt-2 border-t border-white/10"
              >
                <Link href="/apply" onClick={() => setIsOpen(false)}>
                  <button className="w-full bg-white text-[#e31c23] px-6 py-4 rounded-xl font-bold text-lg shadow-lg active:scale-95 transition-transform">
                    Apply Now →
                  </button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}