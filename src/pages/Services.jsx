import { motion } from "framer-motion";
import servicesData from "../data/services.json";
import * as Icons from "lucide-react";

export default function Services() {
  return (
    <section className="relative w-full min-h-screen bg-gradient-to-b from-gray-950 via-black to-gray-900 text-white py-20 sm:py-24 px-4 sm:px-8 md:px-12 lg:px-16 overflow-hidden">
      {/* Floating gradient animation background */}
      <motion.div
        className="absolute inset-0 -z-10 opacity-40"
        initial={{ backgroundPosition: "0% 50%" }}
        animate={{ backgroundPosition: "100% 50%" }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(99,102,241,0.2), transparent 70%), radial-gradient(circle at 80% 70%, rgba(236,72,153,0.2), transparent 70%)",
          backgroundSize: "200% 200%",
        }}
      />

      {/* Header */}
      <div className="max-w-6xl mx-auto text-center mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight"
        >
          Our <span className="text-indigo-500">Services</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="max-w-3xl mx-auto text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed"
        >
          At <span className="text-indigo-400 font-semibold">ORBIT</span>, we create
          transformative digital products that scale with your vision — crafted with precision,
          powered by innovation, and designed for impact.
        </motion.p>
      </div>

      {/* Service Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {servicesData.map((service, index) => {
          const LucideIcon = Icons[service.icon] || Icons.Zap;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
              className="group relative bg-gray-900/60 backdrop-blur-xl rounded-3xl border border-gray-800 hover:border-indigo-500/50 shadow-lg hover:shadow-indigo-500/30 transition-all duration-500 overflow-hidden text-center p-8 sm:p-10"
            >
              {/* Animated background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-pink-500/10 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-700"></div>

              <div className="relative z-10 flex flex-col items-center justify-center">
                {/* Icon */}
                <motion.div
                  className="flex items-center justify-center w-16 h-16 rounded-full bg-indigo-500/20 mb-6"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                >
                  <LucideIcon className="w-8 h-8 text-indigo-400" />
                </motion.div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-semibold mb-3 text-white">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-sm">
                  {service.description}
                </p>
              </div>

              {/* Glow border on hover */}
              <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
