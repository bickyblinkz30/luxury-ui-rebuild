"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import { navItems } from "@/lib/tokens";

export default function Navbar() {
  const [scrolled, setScrolled]         = useState(false);
  const [mobileOpen, setMobileOpen]     = useState(false);
  const [activeDropdown, setActiveDrop] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navBg = scrolled
    ? "bg-[#26282B]/95 backdrop-blur-md shadow-2xl"
    : "bg-black/70";

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* ── Top utility bar ── */}
      <div className="border-b border-white/10">
        <div className="container-luxury flex items-center justify-between py-2">
          <div className="flex items-center gap-5 text-xs text-white/60 font-medium">
            <a
              href="tel:+994125700901"
              className="flex items-center gap-1.5 hover:text-white transition-colors duration-200"
            >
              <Phone size={11} />
              +994 12 570 09 01
            </a>
            <a
              href="mailto:office@socar-petroleum.az"
              className="flex items-center gap-1.5 hover:text-white transition-colors duration-200"
            >
              <Mail size={11} />
              office@socar-petroleum.az
            </a>
          </div>

          <a
            href="https://www.s-p.az/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold uppercase tracking-widest text-white/70
                       border border-white/20 px-4 py-1.5
                       hover:bg-white hover:text-[#26282B] hover:border-white
                       transition-all duration-300"
          >
            Customer Portal
          </a>
        </div>
      </div>

      {/* ── Main navigation bar ── */}
      <div className="container-luxury flex items-center justify-between py-4">
        {/* Logo */}
        <Link href="/" className="group">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/10 border border-white/20 flex items-center justify-center
                            group-hover:bg-white/20 transition-all duration-300">
              <span className="text-white font-black text-sm tracking-tight">SP</span>
            </div>
            <span className="text-white font-black text-sm uppercase tracking-[0.12em]">
              SOCAR<br />
              <span className="font-light text-white/70 tracking-[0.2em] text-[10px]">PETROLEUM</span>
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => "children" in item ? setActiveDrop(item.label) : undefined}
              onMouseLeave={() => setActiveDrop(null)}
            >
              {"children" in item ? (
                <>
                  <button
                    className="flex items-center gap-1 px-4 py-2 text-nav text-white/70 uppercase tracking-[0.07em]
                               hover:text-white transition-colors duration-200 group text-xs font-medium"
                  >
                    {item.label}
                    <ChevronDown
                      size={12}
                      className={`transition-transform duration-200 ${
                        activeDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {activeDropdown === item.label && (
                      <motion.ul
                        className="absolute top-full left-0 min-w-[200px] py-2
                                   bg-[#1a1c1f]/95 backdrop-blur-md
                                   border border-white/10 shadow-2xl"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                      >
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link
                              href={child.href}
                              className="block px-5 py-2.5 text-xs text-white/60 uppercase tracking-wider
                                         hover:text-white hover:bg-white/5
                                         transition-all duration-200 border-l-2 border-transparent
                                         hover:border-white/40 font-medium"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <Link
                  href={item.href}
                  className="px-4 py-2 text-xs text-white/70 uppercase tracking-[0.07em] font-medium
                             hover:text-white transition-colors duration-200"
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 text-white hover:text-white/70 transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="lg:hidden bg-[#1a1c1f]/98 backdrop-blur-md border-t border-white/10"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container-luxury py-6 space-y-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  <div className="text-xs font-semibold uppercase tracking-widest text-white/40 px-3 py-2">
                    {item.label}
                  </div>
                  {"children" in item &&
                    item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block px-5 py-2 text-sm text-white/70 hover:text-white
                                   border-l border-white/10 hover:border-white/40
                                   transition-all duration-200"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
