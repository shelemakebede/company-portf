import { motion } from "framer-motion";
import teamData from "../data/team.json";

export default function About() {
  return (
    <section className="relative w-full min-h-screen bg-gradient-to-b from-gray-950 via-black to-gray-900 text-white py-20 sm:py-28 px-4 sm:px-8 md:px-12 overflow-hidden">
      {/* Animated gradient background glow */}
      <motion.div
        className="absolute inset-0 -z-10 opacity-40"
        initial={{ backgroundPosition: "0% 50%" }}
        animate={{ backgroundPosition: "100% 50%" }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(99,102,241,0.15), transparent 70%), radial-gradient(circle at 80% 70%, rgba(236,72,153,0.15), transparent 70%)",
          backgroundSize: "200% 200%",
        }}
      />

      {/* Header Section */}
      <div className="max-w-6xl mx-auto text-center mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight"
        >
          About <span className="text-indigo-500">ORBIT</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="max-w-3xl mx-auto text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed"
        >
          ORBIT is a global software solutions company creating next-generation web, mobile, and AI-driven
          applications. We bring innovation and precision together to empower human creativity and business growth
          in the digital world.
        </motion.p>
      </div>

      {/* Mission & Vision Section */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 mb-24">
        {[
          {
            title: "Our Mission",
            text: "To help businesses thrive in the digital era by building reliable, scalable, and user-focused products that create real-world impact.",
          },
          {
            title: "Our Vision",
            text: "To become the most trusted global partner in technology innovation — where design, performance, and purpose unite.",
          },
        ].map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative bg-gray-900/60 p-8 sm:p-10 rounded-3xl border border-gray-800 hover:border-indigo-500/50 hover:shadow-[0_0_30px_rgba(99,102,241,0.3)] transition-all duration-500 text-center"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-pink-500/10 opacity-0 hover:opacity-100 blur-xl transition"></div>
            <h3 className="text-2xl sm:text-3xl font-semibold mb-4 text-indigo-400 relative z-10">{card.title}</h3>
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base md:text-lg relative z-10">
              {card.text}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Team Section */}
      <div className="max-w-6xl mx-auto text-center">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl font-bold mb-14"
        >
          Meet the <span className="text-indigo-400">Team</span>
        </motion.h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-4 sm:px-0">
          {teamData.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="relative bg-gray-900/50 rounded-2xl p-5 border border-gray-800 hover:border-indigo-500/50 hover:shadow-indigo-500/20 transition-all duration-500 overflow-hidden group"
            >
              {/* Image Container */}
              <div className="overflow-hidden rounded-xl mb-4 aspect-[3/4] sm:aspect-[4/5] md:aspect-[5/6]">
                <motion.img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full object-cover object-top rounded-xl transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Info */}
              <div className="relative z-10">
                <h4 className="text-lg sm:text-xl font-semibold text-white">{member.name}</h4>
                <p className="text-indigo-400 text-sm sm:text-base">{member.title}</p>
              </div>

              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
