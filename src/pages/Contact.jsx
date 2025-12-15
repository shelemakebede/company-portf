import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-950 via-black to-gray-900 text-white px-6 py-20 overflow-hidden">
      {/* ✅ Soft glowing background animation */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(99,102,241,0.15),transparent_60%)]"
        animate={{
          opacity: [0.6, 0.9, 0.6],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      ></motion.div>

      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* ✅ Left Side - Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-indigo-400 drop-shadow-md">
            Let’s Build Something <span className="text-white">Amazing</span> Together.
          </h2>
          <p className="text-gray-300 leading-relaxed max-w-md">
            We’d love to hear from you. Whether you’re starting a new project,
            need support, or just want to say hello — reach out anytime.
          </p>

          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-600/20 rounded-full">
                <Mail className="w-5 h-5 text-indigo-400" />
              </div>
              <a href="mailto:Orbit1122@gmail.com" className="text-gray-300 hover:text-white transition">
                Orbit1122@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-600/20 rounded-full">
                <Phone className="w-5 h-5 text-indigo-400" />
              </div>
              <a href="tel:+251948325511" className="text-gray-300 hover:text-white transition">
                +251 948325511
              </a>
              <a href="tel:+251987792401" className="text-gray-300 hover:text-white transition">
                +251 987792401
              </a>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-600/20 rounded-full">
                <MapPin className="w-5 h-5 text-indigo-400" />
              </div>
              <p className="text-gray-300">Dire Dawa, Ethiopia</p>
              <p className="text-gray-300">Addis Ababa, Ethiopia</p>
            </div>
          </div>
        </motion.div>

        {/* ✅ Right Side - Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-white/5 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/10"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <h3 className="text-2xl font-semibold text-indigo-400 mb-2">Thank You!</h3>
              <p className="text-gray-300">
                Your message has been sent successfully. We’ll get back to you soon.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-gray-300 mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-900/40 border border-gray-700/40 rounded-lg px-4 py-3 text-gray-200 focus:border-indigo-500 outline-none"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-900/40 border border-gray-700/40 rounded-lg px-4 py-3 text-gray-200 focus:border-indigo-500 outline-none"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full bg-gray-900/40 border border-gray-700/40 rounded-lg px-4 py-3 text-gray-200 focus:border-indigo-500 outline-none"
                  placeholder="Write your message..."
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-full shadow-lg hover:shadow-indigo-500/30 transition"
              >
                Send Message
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
