import { motion } from "framer-motion";
import projects from "../data/projects.json";

export default function Portfolio() {
  return (
    <section className="relative w-full min-h-screen bg-gradient-to-b from-gray-950 via-black to-gray-900 text-white py-20 px-4 sm:px-8 md:px-12 lg:px-16 overflow-hidden">

      {/* Header */}
      <div className="max-w-6xl mx-auto text-center mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-extrabold mb-4"
        >
          Our <span className="text-indigo-500">Portfolio</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed"
        >
          Crafted with precision. Engineered for excellence.
          Explore some of our finest work — designed with precision, built for performance,
//           and driven by innovation.
        </motion.p>
      </div>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.8 }}
            whileHover={{ scale: 1.03 }}
            className="group bg-gray-900/60 rounded-3xl border border-gray-800 hover:border-indigo-500/60 shadow-lg hover:shadow-indigo-500/30 transition-all duration-500 overflow-hidden text-center p-6"
          >
            {/* Image with reflection & hover zoom */}
            <div className="relative overflow-hidden rounded-2xl mb-6">
              <motion.img
                src={project.image}
                alt={project.title}
                className="w-full h-[260px] object-cover rounded-2xl transition-transform duration-700 group-hover:scale-110"
              />

              {/* Subtle reflection overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
            </div>

            {/* Details */}
            <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
            <p className="text-indigo-400 text-sm mb-5">{project.category}</p>

            {/* Live Demo Button */}
            <motion.a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm rounded-full font-semibold shadow-md hover:shadow-indigo-500/40 transition-all"
            >
                Live Demo
            </motion.a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
