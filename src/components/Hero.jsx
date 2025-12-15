import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { useRef } from "react";
import heroBg from "../assets/hero-bg.jpg"; // 
import teamImage from "../assets/team1.jpg"; // 

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({utarget: ref,
    offset: ["start start", "end start"],
  });

  // Smooth parallax
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <section
      ref={ref}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden text-white bg-black"
    >
      {/* ✅ Background image — dark but visible */}
      <motion.div
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          y,
        }}
        className="absolute inset-0 -z-20 opacity-90"
      />

      {/* ✅ Soft dark overlay (keeps the dark look but doesn’t hide image) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80 -z-10"></div>

      {/* ✅ Animated color glow */}
      <motion.div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[130vw] h-[130vw] bg-gradient-to-r from-indigo-500/15 via-purple-500/10 to-pink-500/15 rounded-full blur-[120px] -z-10"
        animate={{
          scale: [1, 1.05, 1],
          rotate: [0, 25, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* ✅ Content Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-10 mt-16">
        {/* Left Side — Text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="max-w-xl"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight text-white drop-shadow-lg">
            Building Scalable <br /> Digital Experiences that Inspire.
          </h1>

          <p className="mt-5 text-lg text-gray-200 max-w-md leading-relaxed">
            ORBIT helps businesses launch, scale, and transform through powerful
            web, mobile, and AI-driven software solutions.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
            <Link
              to="/contact"
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-indigo-500/30 transition-transform hover:scale-105"
            >
              Start Your Project
            </Link>

            <Link
              to="/portfolio"
              className="px-6 py-3 border border-white/60 text-white rounded-full font-semibold text-lg hover:bg-white/10 transition"
            >
              See Our Work
            </Link>
          </div>
        </motion.div>

        {/* Right Side — Floating Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="relative w-full md:w-[45%] rounded-3xl overflow-hidden shadow-2xl border border-white/10"
        >
          <motion.img
            src={teamImage}
            alt="Our Team"
            className="w-full h-[350px] sm:h-[400px] object-cover object-center"
            animate={{
              scale: [1, 1.03, 1],
              y: [0, -10, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end justify-start p-6">
            <p className="text-white text-sm sm:text-base font-medium">
              <span className="font-semibold">Innovation in Motion</span> — Powered by Team ORBIT
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}