"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Phone, Mail, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

const footerLinks = [
  {
    heading: "Company",
    links: [
      { label: "About Us",       href: "/about" },
      { label: "Leadership",     href: "/about/leadership" },
      { label: "Service Network",href: "/about/network" },
    ],
  },
  {
    heading: "Operations",
    links: [
      { label: "Products",    href: "/operations/products" },
      { label: "Fuel Cards",  href: "/operations/fuel-cards" },
      { label: "STQ",         href: "/operations/stq" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Sustainability", href: "/sustainability/hsse" },
      { label: "Careers",        href: "/careers" },
      { label: "News",           href: "/media/news" },
      { label: "Contact",        href: "/contact" },
    ],
  },
];

const socials = [
  { icon: Facebook,  href: "https://facebook.com",  label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Linkedin,  href: "https://linkedin.com",  label: "LinkedIn" },
  { icon: Youtube,   href: "https://youtube.com",   label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-[#26282B] border-t border-white/10">
      <div className="container-luxury pt-[70px] pb-[30px]">

        {/* Top: logo + nav grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="block mb-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white/10 border border-white/20 flex items-center justify-center">
                  <span className="text-white font-black text-sm">SP</span>
                </div>
                <span className="text-white font-black text-sm uppercase tracking-[0.12em]">
                  SOCAR<br />
                  <span className="font-light text-white/50 tracking-[0.2em] text-[10px]">PETROLEUM</span>
                </span>
              </div>
            </Link>

            <p className="text-xs text-white/40 font-medium leading-relaxed mb-6 max-w-[200px]">
              Wholesale and retail petroleum distribution across Azerbaijan.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 border border-white/15 flex items-center justify-center
                             text-white/40 hover:text-white hover:border-white/40
                             transition-all duration-300"
                >
                  <Icon size={13} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((col, i) => (
            <div key={i}>
              <div className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-semibold mb-4">
                {col.heading}
              </div>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs text-white/50 hover:text-white font-medium
                                 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="divider mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-white/30 font-medium">
            SOCAR PETROLEUM QSC © 2024 · All rights reserved
          </p>

          <div className="flex items-center gap-6">
            <a
              href="tel:+994125700901"
              className="flex items-center gap-1.5 text-[11px] text-white/40 hover:text-white
                         transition-colors duration-200 font-medium"
            >
              <Phone size={11} />
              +994 (12) 570-09-01
            </a>
            <a
              href="mailto:office@socar-petroleum.az"
              className="flex items-center gap-1.5 text-[11px] text-white/40 hover:text-white
                         transition-colors duration-200 font-medium"
            >
              <Mail size={11} />
              office@socar-petroleum.az
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
