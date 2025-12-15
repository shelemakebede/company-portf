import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import services from "../data/services.json";
import projects from "../data/projects.json";

export default function Home() {
  return (
    <main className="bg-black text-white overflow-hidden">
      {/* Hero Section */}
      <Hero />

      {/* Services Preview */}
      <section className="relative py-20 sm:py-24 md:py-32 bg-gradient-to-b from-black via-gray-950 to-gray-900 overflow-hidden">
        {/* Subtle background motion */}
        <motion.div
          className="absolute inset-0 -z-10 opacity-30"
          initial={{ backgroundPosition: "0% 50%" }}
          animate={{ backgroundPosition: "100% 50%" }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, rgba(99,102,241,0.2), transparent 60%), radial-gradient(circle at 80% 70%, rgba(236,72,153,0.2), transparent 60%)",
            backgroundSize: "200% 200%",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-12"
          >
            What We <span className="text-indigo-400">Do Best</span>
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.slice(0, 3).map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 0.7 }}
                viewport={{ once: true }}
                className="group relative bg-gray-900/60 backdrop-blur-xl rounded-3xl border border-gray-700/50 p-6 sm:p-8 hover:border-indigo-500/50 hover:shadow-[0_0_35px_rgba(99,102,241,0.25)] transition-all duration-500"
              >
                <div className="text-4xl sm:text-5xl mb-4 sm:mb-6">{s.icon}</div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">
                  {s.title}
                </h3>
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                  {s.description}
                </p>

                {/* Glow line */}
                <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              to="/services"
              className="inline-block px-7 py-3 sm:px-8 sm:py-3 bg-indigo-600 hover:bg-indigo-700 rounded-full text-base sm:text-lg font-semibold transition-transform hover:scale-105"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative py-20 sm:py-24 md:py-32 bg-gradient-to-b from-gray-950 via-black to-gray-900 overflow-hidden text-center">
        <motion.div
          className="absolute inset-0 -z-10 opacity-30"
          animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 20%, rgba(79,70,229,0.25), transparent 60%), radial-gradient(circle at 70% 80%, rgba(219,39,119,0.25), transparent 60%)",
            backgroundSize: "200% 200%",
          }}
        />

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8"
        >
          About <span className="text-indigo-400">ORBIT</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="max-w-3xl mx-auto text-gray-300 text-sm sm:text-lg md:text-xl leading-relaxed px-4"
        >
          ORBIT is a forward-thinking software company shaping the future of web, mobile, and cloud experiences.  
          We blend creativity with technology to deliver scalable solutions that help brands orbit higher in the digital universe.
        </motion.p>
      </section>

      {/* Portfolio Preview */}
      <section className="relative py-20 sm:py-24 md:py-32 bg-gradient-to-b from-black via-gray-950 to-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-12"
          >
            Recent <span className="text-indigo-400">Projects</span>
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects.slice(0, 3).map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15, duration: 0.8 }}
                className="relative group rounded-3xl overflow-hidden border border-gray-700/50 hover:border-indigo-500/60 hover:shadow-[0_0_40px_rgba(99,102,241,0.25)] transition-all duration-500"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 sm:h-64 md:h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition duration-500">
                  <Link
                   // to={`/portfolio/${project.id}`}
                    to = "/portfolio"
                    className="px-7 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-semibold text-base sm:text-lg transition-transform hover:scale-105"
                  >
                    View Project
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              to="/portfolio"
              className="inline-block px-7 py-3 sm:px-8 sm:py-3 bg-indigo-600 hover:bg-indigo-700 rounded-full text-base sm:text-lg font-semibold transition-transform hover:scale-105"
            >
              View Full Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-20 sm:py-24 md:py-32 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
        >
          Ready to <span className="text-white">Build the Future?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-white/90 text-sm sm:text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed px-4"
        >
          Partner with <span className="font-semibold text-white">ORBIT</span> and bring your vision to life.
        </motion.p>

        <motion.div whileHover={{ scale: 1.05 }}>
          <Link
            to="/contact"
            className="inline-block px-8 py-3 sm:px-10 sm:py-3 bg-black hover:bg-gray-900 text-white rounded-full font-semibold text-base sm:text-lg"
          >
            Let’s Talk
          </Link>
        </motion.div>
      </section>
    </main>
  );
}