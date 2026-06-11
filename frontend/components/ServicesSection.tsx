"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { servicesData } from "@/lib/tokens";

export default function ServicesSection() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="bg-[#26282B]">
      <div className="container-luxury py-[80px]">

        {/* Section label */}
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-white/40 font-semibold mb-2">
            Our Operations
          </p>
          <h2 className="text-[2rem] font-[300] text-white/60">
            What we <span className="font-black text-white">offer</span>
          </h2>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {servicesData.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <Link
                href={service.href}
                className="group block h-full p-8 border border-white/10
                           hover:border-white/30 hover:bg-white/3
                           transition-all duration-400"
              >
                {/* Icon */}
                <div className="w-16 h-16 mb-6 flex items-center justify-center
                                border border-white/10 group-hover:border-white/20
                                transition-colors duration-300">
                  <span className="text-3xl">{service.icon}</span>
                </div>

                {/* Text */}
                <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-white/90 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm font-[600] text-white/50 leading-relaxed group-hover:text-white/60 transition-colors">
                  {service.description}
                </p>

                {/* Arrow */}
                <div className="mt-6 flex items-center gap-2 text-xs uppercase tracking-widest text-white/30
                                group-hover:text-white/70 transition-colors duration-300">
                  <span>View</span>
                  <ArrowUpRight
                    size={12}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
