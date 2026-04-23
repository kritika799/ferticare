"use client";

import React, { useState } from "react";
import { Menu, X, Activity, Phone, Search, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        {/* LOGO */}
        <div className="flex items-center gap-2.5 cursor-pointer group">
          <div className="w-10 h-10 bg-[#ff8a00] rounded-xl flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
            <Activity size={22} />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#1a1a1a]">
            FertiCare
          </span>
        </div>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex gap-8 text-sm font-medium text-[#6b6b6b]">
          {[
            { label: "Home", href: "/" },
            { label: "About", href: "/about" },
            { label: "IVF Centers", href: "/centers" },
            { label: "Blog", href: "/blog" },
            { label: "Contact", href: "/contact" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="hover:text-[#ff8a00] transition-colors relative py-2 group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#ff8a00] transition-all group-hover:w-full rounded-full" />
            </a>
          ))}
        </nav>

        {/* DESKTOP CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button className="flex items-center gap-2 text-[#1a1a1a] text-sm font-semibold hover:text-[#ff8a00] transition-colors">
            <Phone size={16} />{" "}
            <span className="hidden lg:inline">+1 (555) 000-0000</span>
          </button>
          <button className="bg-[#ff8a00] text-white px-6 py-2.5 rounded-full text-sm font-semibold shadow-md hover:bg-[#ff7a00] hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2">
            Find IVF Centers <ArrowRight size={16} />
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <X size={24} className="text-[#1a1a1a]" />
          ) : (
            <Menu size={24} className="text-[#1a1a1a]" />
          )}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden shadow-xl"
          >
            <div className="flex flex-col px-6 py-8 gap-6">
              {/* Mobile Nav Links */}
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "IVF Centers", href: "/centers" },
                { label: "Blog", href: "/blog" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-[#1a1a1a] text-lg font-medium hover:text-[#ff8a00] transition-colors flex justify-between items-center"
                >
                  {item.label}
                  <ArrowRight
                    size={18}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </a>
              ))}

              <div className="w-full h-[1px] bg-gray-100 my-2" />

              {/* Mobile CTA */}
              <button className="w-full bg-[#ff8a00] text-white py-3.5 rounded-xl font-semibold shadow-md hover:bg-[#ff7a00] transition-colors">
                Find IVF Centers
              </button>

              <button className="w-full border border-gray-200 text-[#1a1a1a] py-3.5 rounded-xl font-semibold hover:border-[#ff8a00] transition-colors flex items-center justify-center gap-2">
                <Phone size={18} /> Contact Support
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
