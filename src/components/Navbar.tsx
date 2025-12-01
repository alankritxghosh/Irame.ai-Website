"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const navLinks = ["Platform", "Solutions", "Resources", "Company"];

export function Navbar() {
  const [activeLink, setActiveLink] = useState<string | null>(null);

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 glass-panel border-b border-white/20 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="font-bold tracking-tight text-slate-900 text-xl">
              irame.ai
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1 relative">
            {navLinks.map((link) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`relative px-4 py-2 text-sm font-medium transition-colors z-10 ${
                  activeLink === link ? "text-brand-core" : "text-slate-600"
                }`}
                onMouseEnter={() => setActiveLink(link)}
                onMouseLeave={() => setActiveLink(null)}
              >
                {activeLink === link && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-slate-100/80 rounded-md"
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 30,
                    }}
                  />
                )}
                <span className="relative z-10">{link}</span>
              </motion.a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <a
              href="#signin"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Sign In
            </a>
            <motion.button
              className="bg-brand-deep hover:bg-brand-core text-white text-sm font-medium px-4 py-2 rounded-lg shadow-lg shadow-brand-core/20"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Book Demo
            </motion.button>
          </div>
        </div>
      </div>
    </nav>
  );
}

