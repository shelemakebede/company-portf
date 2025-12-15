import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import projects from "../data/projects.json";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project)
    return (
      <div className="text-center text-white py-24">
        <h2 className="text-3xl font-bold mb-4">Project Not Found</h2>
        <Link to="/portfolio" className="text-indigo-400 hover:underline">
          ← Back to Portfolio
        </Link>
      </div>
    );

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-b from-black via-gray-950 to-gray-900 text-white py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-[400px] object-cover rounded-2xl mb-8 shadow-2xl border border-gray-700"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-4 text-indigo-400"
        >
          {project.title}
        </motion.h2>
        <p className="text-gray-300 text-lg leading-relaxed mb-8">
          {project.description}
        </p>
        <Link
          to="/portfolio"
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-full text-white font-semibold transition"
        >
          ← Back to Portfolio
        </Link>
      </div>
    </section>
  );
}
