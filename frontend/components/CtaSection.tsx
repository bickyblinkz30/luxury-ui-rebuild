"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function CtaSection() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="bg-[#303031] relative overflow-hidden my-[80px]">
      {/* Decorative grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Large decorative letter */}
      <div className="absolute right-16 top-1/2 -translate-y-1/2 text-[200px] font-black text-white/[0.03] select-none pointer-events-none leading-none">
        SP
      </div>

      <div className="container-luxury py-[100px] relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-white/40 font-semibold mb-4">
              Fuel Card Solutions
            </p>
            <h2 className="text-[clamp(2rem,5vw,3rem)] font-black leading-[1.1] text-white mb-4">
              SOCAR<br />
              <span className="font-[300] text-white/60">Fuel Cards</span>
            </h2>
            <p className="text-sm font-semibold text-white/50 mb-8 max-w-sm leading-relaxed">
              Professional fuel card management for corporate clients.
              Monitor usage, set limits, and simplify fleet operations.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://www.s-p.az/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury group"
              >
                Customer Portal
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <Link href="/operations/fuel-cards" className="btn-ghost">
                Learn More
              </Link>
            </div>
          </motion.div>

          {/* Feature list */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {[
              { title: "Real-time tracking",     desc: "Monitor every transaction as it happens" },
              { title: "Spend controls",          desc: "Set daily, weekly, or monthly limits per card" },
              { title: "Multi-station access",    desc: "Valid across all 56+ SOCAR stations" },
              { title: "Detailed reporting",      desc: "Monthly statements and custom CSV exports" },
            ].map((feat, i) => (
              <motion.div
                key={feat.title}
                className="flex items-start gap-4 p-4 border border-white/10 hover:border-white/20
                           transition-all duration-300 group"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.5 }}
              >
                <div className="w-1 h-8 bg-white/20 flex-shrink-0 group-hover:bg-white/50 transition-colors" />
                <div>
                  <div className="text-sm font-semibold text-white mb-0.5">{feat.title}</div>
                  <div className="text-xs text-white/40 font-medium">{feat.desc}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
