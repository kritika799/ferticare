import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  ArrowRight,
  Star,
  CalendarDays,
  CheckCircle,
  ShieldCheck,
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
      staggerChildren: 0.15,
    },
  },
};

export default function Center() {
  const centers = [
    {
      name: "Patna IVF Center",
      location: "Bailey Road, Patna",
      success: "78%",
      experience: "15+ Years",
      image:
        "https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=800&auto=format&fit=crop",
    },
    {
      name: "Delhi Fertility Hub",
      location: "South Delhi",
      success: "82%",
      experience: "18+ Years",
      image:
        "/images ivf.jpg",
    },
    {
      name: "Mumbai IVF Institute",
      location: "Bandra, Mumbai",
      success: "80%",
      experience: "20+ Years",
      image:
        "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop",
    },
  ];

  return (
    <div className="bg-[#f6f6f6] min-h-screen font-sans text-[#1a1a1a]">
      
      {/* ================= HERO SECTION ================= */}
      <motion.section 
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="bg-white pt-32 pb-16 px-6 border-b border-gray-100"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-10">
          <div className="max-w-2xl">
            <motion.div variants={fadeInUp}>
              <span className="bg-orange-100 text-[#ff8a00] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-4 inline-block">
                Locations
              </span>
            </motion.div>
            <motion.h1 
              variants={fadeInUp}
              className="text-5xl md:text-6xl font-bold leading-tight mb-6"
            >
              Explore Our <span className="text-[#ff8a00]">Premium IVF</span> Centers
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-[#6b6b6b] text-lg leading-relaxed max-w-xl"
            >
              Discover world-class fertility centers designed with cutting-edge technology, personalized care, and exceptional success rates tailored to your needs.
            </motion.p>
          </div>
          
          <motion.div 
            variants={fadeInUp}
            className="hidden md:block"
          >
             <div className="bg-orange-50 p-6 rounded-2xl flex items-center gap-4">
                <div className="bg-white p-3 rounded-full text-[#ff8a00] shadow-sm">
                   <ShieldCheck size={32} />
                </div>
                <div>
                   <h4 className="font-bold text-lg">Accredited Labs</h4>
                   <p className="text-sm text-[#6b6b6b]">ISO Certified Facilities</p>
                </div>
             </div>
          </motion.div>
        </div>
      </motion.section>

      {/* ================= FILTER BAR ================= */}
      <section className="max-w-7xl mx-auto px-6 py-8 sticky top-20 z-40 bg-[#f6f6f6]/95 backdrop-blur-sm">
        <div className="flex flex-wrap gap-4 items-center">
          <span className="text-sm font-bold text-[#6b6b6b] mr-2">Filter by City:</span>
          {["All Cities", "Patna", "Delhi", "Mumbai", "Bangalore"].map((city, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 border ${
                i === 0
                  ? "bg-[#ff8a00] text-white border-[#ff8a00] shadow-md"
                  : "bg-white text-[#6b6b6b] border-gray-200 hover:border-[#ff8a00] hover:text-[#ff8a00]"
              }`}
            >
              {city}
            </motion.button>
          ))}
        </div>
      </section>

      {/* ================= CENTERS GRID ================= */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {centers.map((center, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col h-full border border-transparent hover:border-orange-100"
            >
              {/* IMAGE CONTAINER */}
              <div className="relative h-[260px] overflow-hidden">
                <img
                  src={center.image}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  alt={center.name}
                />
                <div className="absolute top-4 left-4">
                   <div className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#ff8a00] flex items-center gap-1">
                     <Star size={12} fill="currentColor" /> Premium Center
                   </div>
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* CONTENT */}
              <div className="p-8 flex-1 flex flex-col">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2 leading-tight group-hover:text-[#ff8a00] transition-colors">
                    {center.name}
                  </h3>
                  <div className="flex items-center gap-2 text-[#6b6b6b] font-medium">
                    <MapPin size={16} className="text-gray-400" />
                    {center.location}
                  </div>
                </div>

                {/* STATS GRID */}
                <div className="grid grid-cols-2 gap-4 mb-8 bg-[#f9f9f9] p-4 rounded-2xl">
                  <div className="text-center border-r border-gray-100">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <p className="text-2xl font-bold text-[#ff8a00]">
                        {center.success}
                      </p>
                      <CheckCircle size={16} className="text-green-500 mt-1" />
                    </div>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Success Rate</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#0d9488] mb-1">
                      {center.experience}
                    </p>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Experience</p>
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
                  <button className="text-[#1a1a1a] font-bold flex items-center gap-2 hover:text-[#ff8a00] transition-colors text-sm">
                    View Details <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="bg-[#ff8a00] text-white p-3 rounded-xl hover:bg-[#ff7a00] transition-colors shadow-lg shadow-orange-200">
                    <CalendarDays size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ================= CTA BANNER ================= */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-[40px] overflow-hidden shadow-2xl"
        >
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200&auto=format&fit=crop" 
              className="w-full h-full object-cover" 
              alt="Consultation"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#ff8a00] to-orange-600 mix-blend-multiply opacity-90"></div>
          </div>

          <div className="relative z-10 p-12 md:p-16 text-white flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left max-w-xl">
              <h3 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                Start Your Fertility Journey Today
              </h3>
              <p className="text-white/90 text-lg">
                Book a consultation with our top IVF specialists and take the first step towards parenthood.
              </p>
            </div>

            <motion.button 
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
               className="bg-white text-[#ff8a00] px-8 py-4 rounded-full font-bold text-lg shadow-lg flex items-center gap-2 hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              Book Appointment <ArrowRight size={20} />
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}