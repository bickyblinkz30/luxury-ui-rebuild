"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import { newsData } from "@/lib/tokens";

export default function NewsSection() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="bg-[#26282B]">
      <div className="container-luxury pt-[120px] pb-[70px]">

        {/* Header row */}
        <motion.div
          className="flex items-end justify-between mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/40 font-semibold mb-2">
              Latest Updates
            </p>
            <h2 className="text-[2.25rem] font-black text-white leading-tight">
              <span className="text-white/40 font-[300]">Recent</span> News
            </h2>
          </div>
          <Link
            href="/media/news"
            className="hidden md:flex items-center gap-2 text-xs uppercase tracking-widest
                       text-white/40 hover:text-white transition-colors duration-300 group"
          >
            All News
            <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newsData.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <Link href={post.href} className="group block">
                {/* Thumbnail */}
                <div className="relative aspect-[3/2] overflow-hidden bg-[#303236] mb-5">
                  {/* Placeholder bg */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#303236] to-[#26282B]
                                  flex items-end p-4">
                    <span className="text-white/10 text-xs uppercase tracking-widest">Image</span>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Date badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5
                                  bg-[#26282B]/80 backdrop-blur-sm px-2.5 py-1.5">
                    <Calendar size={10} className="text-white/50" />
                    <span className="text-[10px] text-white/60 font-semibold tracking-wider">
                      {post.date}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-sm font-semibold text-white leading-snug
                                 group-hover:text-white/80 transition-colors duration-200 line-clamp-3 mb-3">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest
                                  text-white/30 group-hover:text-white/60 transition-colors duration-300">
                    Read More
                    <ArrowUpRight size={11} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* Mobile "all news" link */}
        <div className="mt-10 flex justify-center md:hidden">
          <Link href="/media/news" className="btn-ghost text-xs">
            View All News
          </Link>
        </div>
      </div>
    </section>
  );
}
