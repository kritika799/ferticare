"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, ArrowRight, Calendar, User, Mail, Clock } from "lucide-react";

// --- Animation Variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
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

export default function Blog() {
  const categories = ["All", "Nutrition", "Mental Health", "Medical Tech", "Wellness"];
  
  const posts = [
    {
      id: 1,
      title: "Mastering the Morning Routine for Better Health",
      category: "Wellness",
      date: "Oct 12, 2023",
      image: "https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=800&auto=format&fit=crop",
      excerpt: "Small daily habits can transform your long-term health outcomes."
    },
    {
      id: 2,
      title: "Understanding the Gut-Brain Connection",
      category: "Nutrition",
      date: "Oct 10, 2023",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop",
      excerpt: "How your digestive health directly impacts your mental clarity and mood."
    },
    {
      id: 3,
      title: "The Rise of Telemedicine in 2024",
      category: "Medical Tech",
      date: "Oct 08, 2023",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop",
      excerpt: "Exploring the benefits and future trends of remote healthcare."
    },
    {
      id: 4,
      title: "Managing Stress: A Doctor's Perspective",
      category: "Mental Health",
      date: "Oct 05, 2023",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop",
      excerpt: "Practical strategies for maintaining balance in a fast-paced world."
    }
  ];

  return (
    <div className="bg-[#f6f6f6] min-h-screen font-sans text-[#1a1a1a] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* ================= HERO SECTION ================= */}
        <motion.section 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="grid lg:grid-cols-3 gap-8 mb-16"
        >
          {/* FEATURED POST (2/3) */}
          <motion.div variants={fadeInUp} className="lg:col-span-2 relative rounded-[32px] overflow-hidden group h-[480px] shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea86a4c5?q=80&w=1200&auto=format&fit=crop"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              alt="Featured Post"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-10 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-[#ff8a00] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Featured
                </span>
                <span className="text-white/80 text-sm flex items-center gap-1">
                  <Clock size={14} /> 8 min read
                </span>
              </div>

              <h1 className="text-white text-3xl md:text-4xl font-bold leading-tight mb-3 max-w-[90%] group-hover:text-[#ff8a00] transition-colors">
                Advancing Cardiac Care: The Future of Remote Monitoring
              </h1>

              <p className="text-gray-200 text-sm md:text-base max-w-[60%] mb-6 line-clamp-2">
                Discover how wearable technology and AI are transforming patient care and preventing heart disease before it starts.
              </p>

              <button className="bg-white text-dark px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#ff8a00] hover:text-white transition-all w-fit flex items-center gap-2 group/btn">
                Read Full Article <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform"/>
              </button>
            </div>
          </motion.div>

          {/* SUBSCRIBE CARD (1/3) */}
          <motion.div 
            variants={fadeInUp}
            className="bg-[#ff8a00] rounded-[32px] p-8 text-white flex flex-col justify-center relative overflow-hidden shadow-xl"
          >
            {/* Decorative Pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10 blur-2xl"></div>

            <div className="relative z-10">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-6">
                <Mail size={24} />
              </div>
              
              <h3 className="text-2xl font-bold mb-2">Weekly Wellness</h3>
              <p className="text-white/90 text-sm mb-6 leading-relaxed">
                Join 25,000+ subscribers getting curated health insights delivered to their inbox every Sunday.
              </p>

              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-5 py-3.5 rounded-xl text-dark outline-none placeholder-gray-400 font-medium"
                />
                <button className="w-full bg-dark text-white py-3.5 rounded-xl font-semibold hover:bg-gray-800 transition-colors shadow-lg flex justify-center items-center gap-2">
                  Subscribe Now <ArrowRight size={16} />
                </button>
              </div>
              <p className="text-xs text-white/60 mt-4 text-center">No spam. Unsubscribe anytime.</p>
            </div>
          </motion.div>
        </motion.section>

        {/* ================= CATEGORY FILTER ================= */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-12 no-scrollbar">
          {categories.map((cat, i) => (
            <button
              key={i}
              className={`px-6 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all border ${
                i === 0 
                  ? "bg-[#ff8a00] text-white border-[#ff8a00] shadow-md" 
                  : "bg-white text-[#6b6b6b] border-gray-200 hover:border-[#ff8a00] hover:text-[#ff8a00]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ================= MAIN CONTENT ================= */}
        <div className="grid lg:grid-cols-4 gap-10">
          
          {/* BLOG GRID (3/4) */}
          <div className="lg:col-span-3">
            <motion.div 
              className="grid md:grid-cols-2 gap-8"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {posts.map((post) => (
                <motion.article
                  key={post.id}
                  variants={fadeInUp}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full border border-transparent hover:border-orange-100"
                >
                  <div className="relative overflow-hidden h-[220px]">
                    <img
                      src={post.image}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      alt={post.title}
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 backdrop-blur-sm text-dark text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-4 text-xs text-[#6b6b6b] mb-3 font-medium">
                      <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                      <span className="flex items-center gap-1"><User size={12} /> Dr. Smith</span>
                    </div>

                    <h3 className="text-xl font-bold mb-3 leading-snug group-hover:text-[#ff8a00] transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-sm text-[#6b6b6b] mb-6 leading-relaxed flex-1">
                      {post.excerpt}
                    </p>

                    <button className="flex items-center gap-2 text-[#ff8a00] font-semibold text-sm hover:gap-3 transition-all w-fit mt-auto">
                      Read Article <ArrowRight size={16} />
                    </button>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            {/* LOAD MORE */}
            <div className="flex justify-center mt-16">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-full border-2 border-[#ff8a00] text-[#ff8a00] font-semibold hover:bg-[#ff8a00] hover:text-white transition-colors"
              >
                Load More Articles
              </motion.button>
            </div>
          </div>

          {/* SIDEBAR (1/4) */}
          <div className="lg:col-span-1 space-y-8">
            
            {/* SEARCH WIDGET */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-3xl shadow-sm"
            >
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  className="w-full bg-[#f6f6f6] px-5 py-3.5 pl-12 rounded-xl outline-none focus:ring-2 focus:ring-[#ff8a00]/50 transition-all"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              </div>
            </motion.div>

            {/* POPULAR POSTS */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-3xl shadow-sm"
            >
              <h4 className="font-bold text-lg mb-6">Trending Now</h4>
              <div className="space-y-5">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex gap-4 items-start group cursor-pointer">
                    <span className="text-3xl font-bold text-gray-200 group-hover:text-[#ff8a00] transition-colors leading-none">
                      0{item}
                    </span>
                    <div>
                      <h5 className="font-semibold text-sm leading-snug mb-1 group-hover:text-[#ff8a00] transition-colors">
                        Best Superfoods for Heart Health
                      </h5>
                      <span className="text-xs text-[#6b6b6b]">Nutrition • 5k views</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* DOCTOR CARD */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-[#1a1a1a] text-white p-8 rounded-3xl shadow-xl relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#ff8a00] rounded-full blur-[60px] opacity-20"></div>

              <div className="relative z-10 text-center">
                <div className="w-24 h-24 mx-auto rounded-full p-1 border-2 border-[#ff8a00] mb-4">
                  <img
                    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=200&auto=format&fit=crop"
                    className="w-full h-full object-cover rounded-full"
                    alt="Dr. Elena"
                  />
                </div>
                <h4 className="font-bold text-xl mb-1">Dr. Elena R.</h4>
                <p className="text-white/60 text-sm mb-6">Chief Cardiologist</p>
                
                <button className="w-full bg-[#ff8a00] text-white py-3 rounded-xl font-semibold hover:bg-[#ff7a00] transition-colors flex items-center justify-center gap-2">
                  Book Consultation <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </div>
  );
}