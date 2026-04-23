import React from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";

export default function Footer() {
  const socials = [
    {
      name: "Facebook",
      path: "M22 12a10 10 0 1 0-11.5 9.9v-7H7.9V12h2.6V9.8c0-2.6 1.5-4 3.8-4 1.1 0 2.2.2 2.2.2v2.4h-1.3c-1.3 0-1.7.8-1.7 1.6V12h2.9l-.5 2.9h-2.4v7A10 10 0 0 0 22 12z",
    },
    {
      name: "Twitter",
      path: "M22 5.9c-.7.3-1.5.5-2.3.6a4 4 0 0 0 1.8-2.2c-.8.5-1.7.9-2.6 1.1A4 4 0 0 0 12 8.8c0 .3 0 .6.1.8A11.3 11.3 0 0 1 3 5.1a4 4 0 0 0 1.2 5.3c-.6 0-1.2-.2-1.7-.5v.1c0 2 1.4 3.6 3.2 4-.3.1-.7.2-1 .2-.2 0-.5 0-.7-.1.5 1.6 2.1 2.7 3.9 2.7A8 8 0 0 1 2 19.5a11.3 11.3 0 0 0 6.1 1.8c7.3 0 11.3-6.1 11.3-11.3v-.5c.8-.6 1.5-1.3 2-2.1z",
    },
    {
      name: "Instagram",
      path: "M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm5 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm6.5-.8a1.2 1.2 0 1 1 -2.4 0 1.2 1.2 0 0 1 2.4 0z",
    },
    {
      name: "LinkedIn",
      path: "M6.9 6.5A1.9 1.9 0 1 1 6.9 2.7a1.9 1.9 0 0 1 0 3.8zM4.5 8.5h4.8V21H4.5V8.5zM13.5 8.5h4.6v1.7h.1c.6-1.1 2-2.3 4.2-2.3 4.5 0 5.3 3 5.3 6.8V21h-4.8v-5.6c0-1.3 0-3-1.9-3s-2.2 1.5-2.2 2.9V21h-4.8V8.5z",
    },
  ];

  return (
    <footer className="bg-[#f6f6f6] text-[#1a1a1a] pt-20 pb-10 mt-20 rounded-t-[40px] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* ================= TOP GRID ================= */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* BRAND COLUMN */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 bg-[#ff8a00] rounded-xl flex items-center justify-center text-white">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                </svg>
              </div>
              <span className="text-2xl font-bold tracking-tight">FertiCare</span>
            </div>

            <p className="text-sm text-[#6b6b6b] leading-relaxed max-w-xs">
              Providing modern healthcare solutions with advanced technology and trusted professionals. Your health is our priority.
            </p>

            {/* SOCIAL SVG LINKS */}
            <div className="flex gap-3">
              {socials.map((social, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 text-[#6b6b6b] hover:text-white hover:bg-[#ff8a00] hover:border-[#ff8a00] transition-all duration-300"
                  aria-label={social.name}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d={social.path} />
                  </svg>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* COMPANY LINKS */}
          <div>
            <h3 className="text-lg font-bold mb-6">Company</h3>
            <ul className="space-y-4">
              {["About Us", "Careers", "Press", "Blog"].map((item, i) => (
                <li key={i}>
                  <a href="#" className="text-sm text-[#6b6b6b] hover:text-[#ff8a00] transition-colors flex items-center gap-2 group">
                    {item} <ArrowRight size={12} className="opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES LINKS */}
          <div>
            <h3 className="text-lg font-bold mb-6">Services</h3>
            <ul className="space-y-4">
              {["IVF Treatments", "Genetic Screening", "Fertility Preservation", "Telehealth"].map((item, i) => (
                <li key={i}>
                  <a href="#" className="text-sm text-[#6b6b6b] hover:text-[#ff8a00] transition-colors flex items-center gap-2 group">
                    {item} <ArrowRight size={12} className="opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT INFO */}
          <div>
            <h3 className="text-lg font-bold mb-6">Get in Touch</h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#ff8a00] shadow-sm shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs text-[#6b6b6b] mb-1 font-medium">Call Us</p>
                  <p className="text-sm font-bold leading-tight">+1 (555) 000-0000</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#ff8a00] shadow-sm shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs text-[#6b6b6b] mb-1 font-medium">Email Us</p>
                  <p className="text-sm font-bold leading-tight">support@ferticare.com</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#ff8a00] shadow-sm shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs text-[#6b6b6b] mb-1 font-medium">Location</p>
                  <p className="text-sm font-bold leading-tight">100 Smith Street, VIC 3066 AU</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* ================= NEWSLETTER ================= */}
        <div className="bg-white rounded-3xl p-8 md:p-10 mb-16 shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="md:w-1/2">
            <h3 className="text-xl font-bold mb-2">Subscribe to our newsletter</h3>
            <p className="text-sm text-[#6b6b6b]">Get the latest fertility tips, news, and updates delivered to your inbox.</p>
          </div>
          <div className="w-full md:w-1/2 flex gap-3">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 bg-[#f6f6f6] px-5 py-3 rounded-xl outline-none border border-transparent focus:bg-white focus:border-[#ff8a00] transition-all text-sm"
            />
            <button className="bg-[#ff8a00] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#ff7a00] transition-colors shadow-lg shadow-orange-200 flex items-center gap-2">
              Subscribe <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* ================= BOTTOM COPYRIGHT ================= */}
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p className="text-[#6b6b6b]">
            © {new Date().getFullYear()} FertiCare. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[#6b6b6b] hover:text-[#ff8a00] transition-colors">Privacy Policy</a>
            <a href="#" className="text-[#6b6b6b] hover:text-[#ff8a00] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}