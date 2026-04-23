import React from "react";
import { motion } from "framer-motion";
import {
  HeartPulse,
  Users,
  ShieldCheck,
  Stethoscope,
  ArrowUpRight,
  CheckCircle2,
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

export default function About() {
  return (
    <div className="bg-[#f6f6f6] min-h-screen font-sans text-[#1a1a1a] antialiased">
      
      {/* ================= HERO SECTION ================= */}
      <section className="pt-32 pb-20 px-6 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT CONTENT */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp}>
              <span className="bg-orange-100 text-[#ff8a00] px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase inline-block mb-6">
                About Us
              </span>
            </motion.div>

            <motion.h1 
              variants={fadeInUp}
              className="text-5xl lg:text-6xl font-bold leading-tight mb-6"
            >
              Redefining <br />
              Modern <span className="text-[#ff8a00]">Healthcare</span>
            </motion.h1>

            <motion.p 
              variants={fadeInUp}
              className="text-[#6b6b6b] text-lg leading-relaxed mb-8 max-w-lg"
            >
              We combine advanced medical technology with compassionate care to create a seamless healthcare experience. Our mission is to make quality healthcare accessible, reliable, and human-centered.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex gap-4">
              <button className="bg-[#ff8a00] text-white px-8 py-3.5 rounded-full font-medium shadow-lg hover:bg-[#ff7a00] hover:scale-105 transition-all">
                Explore Services
              </button>
              <button className="bg-[#f6f6f6] text-[#1a1a1a] px-8 py-3.5 rounded-full font-medium hover:bg-gray-200 transition-all">
                Our Mission
              </button>
            </motion.div>
          </motion.div>

          {/* RIGHT IMAGE COMPOSITION */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] w-full"
          >
            <div className="grid grid-cols-12 gap-4 h-full">
              {/* Main Large Image */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="col-span-8 rounded-[32px] overflow-hidden shadow-xl relative z-10"
              >
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop"
                  className="w-full h-full object-cover"
                  alt="Lab analysis"
                />
              </motion.div>

              {/* Side Column */}
              <div className="col-span-4 flex flex-col gap-4">
                <motion.div 
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="flex-1 rounded-[32px] overflow-hidden shadow-lg"
                >
                  <img
                    src="/images ivf.jpg"
                    className="w-full h-full object-cover"
                    alt="Doctor with patient"
                  />
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="flex-1 bg-[#ff8a00] rounded-[32px] p-8 flex flex-col justify-center items-start text-white relative overflow-hidden shadow-lg group"
                >
                  <div className="absolute right-[-20px] bottom-[-20px] w-32 h-32 bg-white opacity-10 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
                  <p className="text-3xl font-bold mb-1">10+</p>
                  <p className="text-sm font-medium opacity-90">Years of Experience</p>
                </motion.div>
              </div>
            </div>

            {/* Floating Background Blob */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-orange-50 rounded-full blur-[100px] opacity-60"></div>
          </motion.div>
        </div>
      </section>

      {/* ================= VALUES SECTION ================= */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
              <p className="text-[#6b6b6b] max-w-md">
                The principles that guide every decision we make and every patient we treat.
              </p>
            </motion.div>
          </div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                icon: HeartPulse,
                title: "Patient First",
                desc: "Every decision we make is centered around patient well-being and comfort.",
              },
              {
                icon: Users,
                title: "Expert Team",
                desc: "Highly qualified professionals with years of dedicated experience.",
              },
              {
                icon: ShieldCheck,
                title: "Trusted Care",
                desc: "Reliable and transparent healthcare services you can trust implicitly.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                className="bg-white p-10 rounded-[32px] shadow-sm hover:shadow-xl transition-all duration-300 group border border-transparent hover:border-orange-100"
              >
                <div className="w-14 h-14 bg-orange-50 text-[#ff8a00] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#ff8a00] group-hover:text-white transition-colors duration-300">
                  <item.icon size={28} />
                </div>
                <h3 className="font-bold text-xl mb-3">{item.title}</h3>
                <p className="text-[#6b6b6b] leading-relaxed text-sm">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= STORY SECTION ================= */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-[#f6f6f6] rounded-[40px] p-10 md:p-16 grid lg:grid-cols-2 gap-16 items-center overflow-hidden relative"
          >
            {/* Decorative Blur */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-teal-50 rounded-full blur-[80px] -z-10 opacity-60"></div>

            <div>
              <h2 className="text-3xl font-bold mb-6 leading-tight">
                Our Story of Innovation & Compassion
              </h2>

              <div className="space-y-6 text-[#6b6b6b] leading-relaxed">
                <p>
                  Founded with a vision to modernize healthcare, we aim to bridge the gap between cutting-edge technology and genuine human care. Our journey started with a small team and a big mission: to make healthcare less intimidating and more accessible.
                </p>
                <p>
                  Today, we serve thousands of patients, providing seamless healthcare experiences across multiple specialties. We continue to grow, driven by the feedback and health outcomes of our community.
                </p>
              </div>

              <div className="flex gap-8 mt-8">
                <div>
                  <h4 className="text-3xl font-bold text-[#ff8a00]">15k+</h4>
                  <p className="text-sm text-muted font-medium">Happy Patients</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-[#ff8a00]">50+</h4>
                  <p className="text-sm text-muted font-medium">Top Specialists</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#ff8a00] to-teal-400 rounded-[32px] blur-2xl opacity-20"></div>
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop"
                className="rounded-[32px] w-full object-cover h-[400px] shadow-2xl relative z-10 border-4 border-white"
                alt="Medical Team meeting"
              />
              
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3"
              >
                <CheckCircle2 className="text-green-500" size={24} />
                <div>
                  <p className="text-xs text-[#6b6b6b] font-medium">Certified</p>
                  <p className="font-bold text-sm">ISO 9001</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>


    </div>
  );
}