"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  ArrowRight,
  Mail,
  Phone,
  Clock,
  MessageSquare,
  Navigation,
  // Facebook,
  // Twitter,
  // Linkedin,
  
} from "lucide-react";

// --- Animation Variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function ContactPage() {
  return (
    <div className="bg-[#f6f6f6] min-h-screen font-sans text-[#1a1a1a] antialiased">
      {/* ================= HERO SECTION ================= */}
      <section className="pt-32 pb-20 px-6 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT TEXT */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp}>
              <span className="bg-orange-100 text-[#ff8a00] px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide mb-6 inline-block">
                Communication Portal
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl lg:text-6xl font-bold leading-tight mb-6"
            >
              Get in Touch <br /> With Our{" "}
              <span className="text-[#ff8a00]">Experts</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-[#6b6b6b] text-lg leading-relaxed max-w-lg mb-8"
            >
              We are here to ensure your health journey is seamless. Reach out
              for appointments, inquiries, or feedback—our dedicated team is
              ready to support you.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#ff8a00] rounded-full flex items-center justify-center text-white shadow-lg">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-sm text-[#6b6b6b] font-medium">
                  24/7 Support Line
                </p>
                <p className="text-xl font-bold">+1 (555) 123-4567</p>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT IMAGE GRID */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[500px] w-full"
          >
            <div className="grid grid-cols-12 gap-4 h-full">
              {/* Large Image */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="col-span-8 rounded-[32px] overflow-hidden shadow-xl relative z-10"
              >
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop"
                  className="w-full h-full object-cover"
                  alt="Medical Staff"
                />
              </motion.div>

              {/* Side Column */}
              <div className="col-span-4 flex flex-col gap-4">
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex-1 rounded-[32px] overflow-hidden shadow-lg"
                >
                  <img
                    src="/doctor ivf.jpg"
                    className="w-full h-full object-cover"
                    alt="Doctor"
                  />
                </motion.div>

                {/* Floating Badge */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex-1 bg-[#ff8a00] rounded-[32px] p-6 flex flex-col justify-center items-start text-white relative overflow-hidden shadow-lg"
                >
                  <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white opacity-10 rounded-full"></div>
                  <Clock size={32} className="mb-2" />
                  <p className="text-lg font-bold">24/7</p>
                  <p className="text-sm opacity-90">Patient Support</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= FORM + INFO SECTION ================= */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[40px] p-8 md:p-12 lg:p-16 shadow-xl grid lg:grid-cols-12 gap-12 overflow-hidden"
          >
            {/* DECORATIVE BACKGROUND SHAPE */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-orange-50 rounded-full blur-[80px] -z-10 opacity-60"></div>

            {/* FORM (LEFT - COL SPAN 7) */}
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-bold mb-4">Send a Message</h2>
              <p className="text-[#6b6b6b] mb-8 max-w-md">
                Complete the form below and our care team will respond within 24
                hours.
              </p>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#1a1a1a]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full bg-[#f7f7f7] px-5 py-3.5 rounded-xl outline-none border border-transparent focus:bg-white focus:border-[#ff8a00] focus:ring-4 focus:ring-orange-50 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#1a1a1a]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full bg-[#f7f7f7] px-5 py-3.5 rounded-xl outline-none border border-transparent focus:bg-white focus:border-[#ff8a00] focus:ring-4 focus:ring-orange-50 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#1a1a1a]">
                    Topic
                  </label>
                  <div className="relative">
                    <select className="w-full bg-[#f7f7f7] px-5 py-3.5 rounded-xl outline-none border border-transparent focus:bg-white focus:border-[#ff8a00] focus:ring-4 focus:ring-orange-50 transition-all appearance-none cursor-pointer">
                      <option>General Inquiry</option>
                      <option>Appointment Scheduling</option>
                      <option>Billing Questions</option>
                      <option>Feedback & Suggestions</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#1a1a1a]">
                    Message
                  </label>
                  <textarea
                    rows="5"
                    placeholder="How can we help you today?"
                    className="w-full bg-[#f7f7f7] px-5 py-3.5 rounded-xl outline-none border border-transparent focus:bg-white focus:border-[#ff8a00] focus:ring-4 focus:ring-orange-50 transition-all resize-none"
                  />
                </div>

                <button className="bg-[#ff8a00] text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:bg-[#ff7a00] hover:shadow-xl transition-all w-fit flex items-center gap-2">
                  Send Message <ArrowRight size={18} />
                </button>
              </form>
            </div>

            {/* INFO (RIGHT - COL SPAN 5) */}
            <div className="lg:col-span-5 bg-[#1a1a1a] text-white rounded-[32px] p-8 flex flex-col justify-between relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-8">
                  Other Ways to Connect
                </h3>

                <div className="space-y-8">
                  <div className="flex gap-4 items-start">
                    <div className="bg-white/10 p-3 rounded-lg text-[#ff8a00]">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-1">
                        Primary Hotline
                      </p>
                      <p className="text-lg font-bold">+1 (555) 000-1234</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="bg-white/10 p-3 rounded-lg text-[#ff8a00]">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-1">
                        Email Address
                      </p>
                      <p className="text-lg font-bold">support@vitalcare.com</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="bg-white/10 p-3 rounded-lg text-red-400">
                      <MessageSquare size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-1">Emergency</p>
                      <p className="text-base font-medium text-gray-300">
                        Dial 911 immediately for urgent care
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* SOCIAL & FOOTER */}
              {/* <div className="relative z-10 mt-12">
                <p className="text-sm text-gray-400 mb-4">Follow Our Journey</p>
                <div className="flex gap-4">
                  {[Facebook, Twitter, Linkedin].map((Icon, i) => (
                    <button
                      key={i}
                      className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#ff8a00] transition-colors"
                    >
                      <Icon size={18} />
                    </button>
                  ))}
                </div>
              </div> */}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= LOCATIONS SECTION ================= */}
      <section className="py-24 px-6 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold mb-4">Our Clinic Locations</h2>
              <p className="text-[#6b6b6b]">
                Find the branch closest to you. All our locations are designed
                with patient accessibility and comfort in mind.
              </p>
            </div>
            <button className="text-[#ff8a00] font-bold flex items-center gap-2 hover:gap-3 transition-all">
              View All Locations <ArrowRight size={18} />
            </button>
          </div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* LOCATION CARD 1 */}
            <motion.div
              variants={fadeInUp}
              className="bg-white p-8 rounded-[32px] shadow-sm hover:shadow-xl transition-all duration-300 group border border-transparent hover:border-orange-100"
            >
              <div className="flex justify-between items-start mb-6">
                <span className="text-xs font-bold text-[#ff8a00] bg-orange-50 px-3 py-1 rounded-full uppercase tracking-wider">
                  Main Campus
                </span>
                <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 group-hover:bg-[#ff8a00] group-hover:text-white transition-colors">
                  <MapPin size={18} />
                </div>
              </div>

              <h4 className="text-xl font-bold mb-2 group-hover:text-[#ff8a00] transition-colors">
                VitalCare Central
              </h4>
              <p className="text-[#6b6b6b] text-sm mb-6 leading-relaxed">
                123 Health Plaza, Suite 500
                <br />
                Downtown District
              </p>

              <button className="w-full border border-[#ff8a00] text-[#ff8a00] py-3 rounded-xl font-semibold text-sm hover:bg-[#ff8a00] hover:text-white transition-all flex justify-center items-center gap-2">
                Get Directions <Navigation size={16} />
              </button>
            </motion.div>

            {/* LOCATION CARD 2 */}
            <motion.div
              variants={fadeInUp}
              className="bg-white p-8 rounded-[32px] shadow-sm hover:shadow-xl transition-all duration-300 group border border-transparent hover:border-orange-100"
            >
              <div className="flex justify-between items-start mb-6">
                <span className="text-xs font-bold text-[#ff8a00] bg-orange-50 px-3 py-1 rounded-full uppercase tracking-wider">
                  West Wing
                </span>
                <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 group-hover:bg-[#ff8a00] group-hover:text-white transition-colors">
                  <MapPin size={18} />
                </div>
              </div>

              <h4 className="text-xl font-bold mb-2 group-hover:text-[#ff8a00] transition-colors">
                VitalCare West
              </h4>
              <p className="text-[#6b6b6b] text-sm mb-6 leading-relaxed">
                450 Maple Avenue
                <br />
                Westside District
              </p>

              <button className="w-full border border-[#ff8a00] text-[#ff8a00] py-3 rounded-xl font-semibold text-sm hover:bg-[#ff8a00] hover:text-white transition-all flex justify-center items-center gap-2">
                Get Directions <Navigation size={16} />
              </button>
            </motion.div>

            {/* MAP PLACEHOLDER */}
            <motion.div
              variants={fadeInUp}
              className="bg-[#e2e8f0] rounded-[32px] h-[300px] relative overflow-hidden group cursor-pointer"
            >
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop"
                className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-500"
                alt="Map"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
                <h4 className="text-white text-xl font-bold mb-2">
                  Interactive Map
                </h4>
                <p className="text-white/80 text-sm mb-4">
                  View all locations on the map
                </p>
                <button className="w-full bg-white text-dark py-3 rounded-xl font-semibold text-sm hover:bg-[#ff8a00] hover:text-white transition-colors">
                  Open Map View
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
