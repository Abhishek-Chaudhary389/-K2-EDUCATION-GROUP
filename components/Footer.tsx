"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Phone, MapPin, GraduationCap } from "lucide-react";

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#0d1b2a] border-t border-white/8 text-white">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#d61115] to-blue-700 flex items-center justify-center shadow-lg">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-lg leading-tight text-white">K2 Education Group</p>
              <p className="text-[0.6rem] text-blue-300/60 uppercase tracking-widest">Rehablito Charitable Foundation</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            Job-oriented certificate and diploma programs across Paramedical,
            Computer &amp; IT, Electrical &amp; Mechanical, Fire &amp; Safety, and Teacher
            Training disciplines.
          </p>
        </motion.div>

        {/* Explore */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#d61115] mb-5">Explore</h4>
          <ul className="space-y-3">
            {footerLinks.map((link) => (
              <motion.li key={link.href} whileHover={{ x: 6 }} transition={{ type: "spring", stiffness: 400, damping: 20 }}>
                <Link
                  href={link.href}
                  className="text-gray-400 text-sm hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#d61115] mb-5">Contact</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <motion.li whileHover={{ x: 6 }} transition={{ type: "spring", stiffness: 400, damping: 20 }} className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#d61115] flex-shrink-0" />
              info@k2educationgroup.org
            </motion.li>
            <motion.li whileHover={{ x: 6 }} transition={{ type: "spring", stiffness: 400, damping: 20 }} className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#d61115] flex-shrink-0" />
              +91 00000 00000
            </motion.li>
            <motion.li whileHover={{ x: 6 }} transition={{ type: "spring", stiffness: 400, damping: 20 }} className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-[#d61115] flex-shrink-0 mt-0.5" />
              Rehablito Charitable Foundation, India
            </motion.li>
          </ul>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8 py-5 px-6 text-center">
        <p className="text-xs text-gray-500">
          © 2026 K2 Education Group. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
