import React from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Stethoscope,
  CalendarCheck,
  ShoppingCart,
  ArrowUpRight,
  Activity,
  Users,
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
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

// --- Sub-Components ---

const Navbar = () => (
  <motion.nav
    initial={{ y: -50, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100"
  >
    <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-[#ff8a00] rounded-xl flex items-center justify-center text-white">
          <Activity size={24} />
        </div>
        <span className="text-xl font-bold tracking-tight text-[#1a1a1a]">
          MediCare
        </span>
      </div>
      <div className="hidden md:flex gap-8 text-sm font-medium text-[#6b6b6b]">
        <a href="#" className="hover:text-[#ff8a00] transition">
          Home
        </a>
        <a href="#services" className="hover:text-[#ff8a00] transition">
          Services
        </a>
        <a href="#about" className="hover:text-[#ff8a00] transition">
          About
        </a>
        <a href="#contact" className="hover:text-[#ff8a00] transition">
          Contact
        </a>
      </div>
      <button className="bg-[#1a1a1a] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#ff8a00] transition-colors duration-300">
        Patient Portal
      </button>
    </div>
  </motion.nav>
);

const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-6 bg-[#f7f7f7] overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.h1
            variants={fadeInUp}
            className="text-5xl lg:text-6xl font-bold leading-[1.15] mb-6 text-[#1a1a1a]"
          >
            Our Healthcare <br />
            <span className="text-[#ff8a00]">Solutions</span> Meet <br />
            Every Need
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-[#6b6b6b] text-lg mb-8 max-w-md leading-relaxed"
          >
            With a team of experienced professionals and cutting-edge
            technology, we empower individuals to live healthier, happier lives.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex gap-4 mb-12">
            <button className="bg-[#ff8a00] text-white px-8 py-3.5 rounded-full font-medium shadow-lg hover:bg-[#ff7a00] transition-all hover:scale-105">
              Get Started
            </button>
            <button className="bg-white text-[#1a1a1a] border border-gray-200 px-8 py-3.5 rounded-full font-medium hover:border-[#ff8a00] hover:text-[#ff8a00] transition-all">
              Learn More
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeInUp}
            className="flex gap-12 border-t border-gray-200 pt-8"
          >
            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a]">400+</h2>
              <p className="text-sm text-[#6b6b6b] mt-1">Expert Doctors</p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a]">10k+</h2>
              <p className="text-sm text-[#6b6b6b] mt-1">Patients Recovered</p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a]">98%</h2>
              <p className="text-sm text-[#6b6b6b] mt-1">Satisfaction Rate</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Image Composition */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={scaleIn}
          className="relative h-[500px] w-full flex items-center justify-center"
        >
          {/* Background Blobs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-100 rounded-full blur-[80px] opacity-50 -z-10 animate-pulse"></div>
          <div className="absolute bottom-0 left-10 w-72 h-72 bg-orange-100 rounded-full blur-[80px] opacity-50 -z-10"></div>

          <div className="relative w-[480px] h-[450px]">
            {/* Main Image (Center Pill) */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 w-[280px] h-[350px] rounded-[160px] overflow-hidden shadow-2xl border-4 border-white z-20"
            >
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea86a4c5?q=80&w=1000&auto=format&fit=crop"
                className="w-full h-full object-cover"
                alt="Doctor"
              />
            </motion.div>

            {/* Secondary Image 1 (Top Left) */}
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute top-0 left-0 w-[200px] h-[140px] rounded-full overflow-hidden shadow-lg border-4 border-white z-10"
            >
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=600&auto=format&fit=crop"
                className="w-full h-full object-cover"
                alt="Medical Lab"
              />
            </motion.div>

            {/* Secondary Image 2 (Bottom Right) */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="absolute bottom-0 right-0 w-[240px] h-[160px] rounded-[100px] overflow-hidden shadow-lg border-4 border-white z-10"
            >
              <img
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=600&auto=format&fit=crop"
                className="w-full h-full object-cover"
                alt="Consultation"
              />
            </motion.div>

            {/* Floating Badge */}
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute bottom-20 left-[-20px] bg-white p-4 rounded-2xl shadow-soft z-30 flex items-center gap-3"
            >
              <div className="bg-green-100 p-2 rounded-full text-green-600">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <p className="text-xs text-[#6b6b6b]">Appointments</p>
                <p className="text-sm font-bold">Confirmed</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Stethoscope className="text-[#ff8a00]" size={32} />,
      title: "Virtual Consultation",
      desc: "Connect with top specialists from the comfort of your home via secure video calls.",
      img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=400&auto=format&fit=crop",
    },
    {
      icon: <CalendarCheck className="text-[#ff8a00]" size={32} />,
      title: "Easy Appointment",
      desc: "Book, reschedule, or cancel appointments instantly with our real-time scheduling system.",
      img: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=400&auto=format&fit=crop",
    },
    {
      icon: <ShoppingCart className="text-[#ff8a00]" size={32} />,
      title: "Online Pharmacy",
      desc: "Order prescriptions and health products with fast, discreet delivery to your door.",
      img: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=400&auto=format&fit=crop",
    },
  ];

  return (
    <section id="services" className="py-24 px-6 bg-[#ebe7e2] relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <h2 className="text-3xl font-bold mb-4 text-[#1a1a1a]">
              We Offer a Wide Range of{" "}
              <span className="text-[#ff8a00]">Unique Services</span>
            </h2>
            <p className="text-[#6b6b6b] leading-relaxed">
              Journey to better health with our comprehensive care ecosystem.
              From prevention to treatment, we cover every step.
            </p>
          </motion.div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#ff8a00] text-white px-8 py-3 rounded-full font-medium shadow-lg hover:bg-[#ff7a00] transition-colors"
          >
            View All Services
          </motion.button>
        </div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer border border-transparent hover:border-orange-100"
            >
              <div className="mb-6 p-4 bg-orange-50 w-fit rounded-2xl group-hover:bg-[#ff8a00] transition-colors duration-300">
                <div className="group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
              </div>

              <h3 className="font-bold text-xl mb-3 text-[#1a1a1a]">
                {service.title}
              </h3>
              <p className="text-[#6b6b6b] text-sm mb-8 leading-relaxed">
                {service.desc}
              </p>

              <div className="flex justify-between items-center pt-6 border-t border-gray-100">
                <img
                  src={service.img}
                  className="rounded-xl w-28 h-20 object-cover shadow-sm"
                  alt={service.title}
                />
                <ArrowUpRight className="text-[#ff8a00] bg-white p-2 rounded-full shadow-md border border-gray-100 group-hover:bg-[#ff8a00] group-hover:text-white transition-all duration-300" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Image Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <img
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=600&auto=format&fit=crop"
              className="w-full h-64 object-cover rounded-[32px] mt-8 shadow-lg"
              alt="Lab"
            />
            <img
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=600&auto=format&fit=crop"
              className="w-full h-64 object-cover rounded-full shadow-lg border-4 border-white"
              alt="Doctor"
            />
            <img
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=600&auto=format&fit=crop"
              className="w-full h-48 object-cover rounded-[24px] shadow-lg"
              alt="Surgery"
            />
            <img
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=600&auto=format&fit=crop"
              className="w-full h-48 object-cover rounded-[24px] shadow-lg"
              alt="Pills"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6 leading-tight">
              Care Tools That <br /> Are Innovative & Smart
            </h2>
            <p className="text-[#6b6b6b] text-lg mb-10 leading-relaxed">
              We leverage the latest medical technologies to ensure precise
              diagnostics and effective treatments, making your healthcare
              journey seamless.
            </p>

            <div className="space-y-6 mb-10">
              {[
                "Modern Healthcare Facilities",
                "State-of-the-art Medical Devices",
                "AI-Driven Diagnostic Support",
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="bg-teal-50 p-2 rounded-lg text-[#0d9488] mt-1">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-[#1a1a1a]">{item}</h4>
                    <p className="text-sm text-[#6b6b6b] mt-1">
                      Our commitment to innovation ensures you receive the best
                      possible care outcomes.
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button className="bg-[#1a1a1a] text-white px-8 py-3.5 rounded-full font-medium hover:bg-[#ff8a00] transition-colors duration-300">
              Explore Technology
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ClinicSection = () => {
  return (
    <section className="py-24 px-6 bg-[#f7f7f7]">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-[40px] p-10 md:p-16 shadow-lg grid lg:grid-cols-2 gap-16 items-center overflow-hidden relative">
          {/* Decorative Circle */}
          <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-96 h-96 bg-orange-50 rounded-full blur-3xl -z-10"></div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-8">
              Healthier with Our <br /> Specialized Clinic
            </h2>
            <div className="space-y-4">
              {[
                {
                  title: "Pediatrics",
                  desc: "Compassionate care for infants, children, and adolescents.",
                },
                {
                  title: "Cardiology",
                  desc: "Advanced heart care with preventative screenings and treatment.",
                },
                {
                  title: "Neurology",
                  desc: "Expert diagnosis and treatment for nervous system disorders.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-[#f7f7f7] p-5 rounded-2xl border border-gray-100 hover:border-[#ff8a00]/30 transition-colors cursor-default"
                >
                  <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                  <p className="text-sm text-[#6b6b6b]">{item.desc}</p>
                </div>
              ))}
            </div>
            <button className="mt-8 text-[#ff8a00] font-bold flex items-center gap-2 hover:gap-3 transition-all">
              Learn More About Departments <ArrowUpRight size={18} />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#ff8a00] to-[#0d9488] rounded-full blur opacity-20 animate-pulse"></div>
              <div className="relative p-3 rounded-full border-[8px] border-white shadow-2xl bg-white">
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop"
                  className="w-[320px] h-[320px] object-cover rounded-full"
                  alt="Specialist"
                />
              </div>
              {/* Floating Card Overlay */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-4 -left-8 bg-white p-4 rounded-xl shadow-xl border border-gray-50 flex items-center gap-3"
              >
                <Users
                  className="text-[#0d9488] bg-teal-50 p-2 rounded-full"
                  size={32}
                />
                <div>
                  <p className="text-xs text-[#6b6b6b] font-medium">
                    Specialists
                  </p>
                  <p className="font-bold text-[#1a1a1a]">50+ Experts</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 max-w-2xl"
          >
            Let us Know What <br /> You Think
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[#6b6b6b] text-lg max-w-xl"
          >
            Have questions about our services or need assistance? Our support
            team is ready to help you with your healthcare journey.
          </motion.p>
        </div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Card 1 */}
          <motion.div
            variants={fadeInUp}
            className="p-8 rounded-3xl bg-gradient-to-br from-purple-50 to-indigo-50 hover:shadow-lg transition-all duration-300 group"
          >
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-500 mb-6 shadow-sm group-hover:scale-110 transition-transform">
              <Phone size={24} />
            </div>
            <h4 className="font-bold text-lg mb-2 text-[#1a1a1a]">Call Us</h4>
            <p className="text-sm text-[#6b6b6b] mb-6">
              Mon-Fri from 8am to 5pm.
            </p>
            <p className="font-medium text-[#1a1a1a] flex items-center gap-2">
              <span className="text-sm opacity-50">+1 (555)</span> 000-0000
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            variants={fadeInUp}
            className="p-8 rounded-3xl bg-gradient-to-br from-teal-50 to-cyan-50 hover:shadow-lg transition-all duration-300 group"
          >
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#0d9488] mb-6 shadow-sm group-hover:scale-110 transition-transform">
              <Mail size={24} />
            </div>
            <h4 className="font-bold text-lg mb-2 text-[#1a1a1a]">Email Us</h4>
            <p className="text-sm text-[#6b6b6b] mb-6">
              We reply within 24 hours.
            </p>
            <p className="font-medium text-[#1a1a1a] truncate">
              support@medicare.com
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            variants={fadeInUp}
            className="p-8 rounded-3xl bg-gradient-to-br from-orange-50 to-amber-50 hover:shadow-lg transition-all duration-300 group"
          >
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#ff8a00] mb-6 shadow-sm group-hover:scale-110 transition-transform">
              <MapPin size={24} />
            </div>
            <h4 className="font-bold text-lg mb-2 text-[#1a1a1a]">Visit Us</h4>
            <p className="text-sm text-[#6b6b6b] mb-6">
              Come see our facilities.
            </p>
            <p className="font-medium text-[#1a1a1a] text-sm">
              100 Smith Street, VIC 3066
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-[#1a1a1a] text-white py-12 px-6 border-t border-gray-800">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-[#ff8a00] rounded-lg flex items-center justify-center">
          <Activity size={18} />
        </div>
        <span className="font-bold text-lg">MediCare</span>
      </div>
      <p className="text-sm text-gray-400">
        © 2023 MediCare Inc. All rights reserved.
      </p>
      <div className="flex gap-6 text-sm font-medium text-gray-300">
        <a href="#" className="hover:text-[#ff8a00] transition">
          Privacy Policy
        </a>
        <a href="#" className="hover:text-[#ff8a00] transition">
          Terms of Service
        </a>
      </div>
    </div>
  </footer>
);

export default function Home() {
  return (
    <div className="font-sans text-[#1a1a1a] bg-white antialiased overflow-x-hidden">
      {/* <Navbar /> */}
      <main>
        <Hero />
        <Services />
        <Features />
        <ClinicSection />
        <Contact />
      </main>
      {/* <Footer /> */}
    </div>
  );
}
