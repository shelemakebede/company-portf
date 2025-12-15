import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import logo from "/logo.jpg"; // ✅ Your logo path

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-gray-950 via-black to-gray-900 text-white py-16 px-6 overflow-hidden">
      {/* ✅ Glow background effect */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.15),transparent_70%)] pointer-events-none"
        animate={{
          opacity: [0.6, 1, 0.6],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      ></motion.div>

      <div className="relative z-10 max-w-7xl mx-auto grid gap-12 md:grid-cols-4 text-center md:text-left">
        {/* Company Info */}
        <div>
          <div className="flex justify-center md:justify-start items-center gap-3 mb-4">
            <img src={logo} alt="ORBIT Logo" className="w-10 h-10 object-contain" />
            <h2 className="text-2xl font-bold text-indigo-400">ORBIT</h2>
          </div>
          <p className="text-gray-400 leading-relaxed text-sm max-w-sm mx-auto md:mx-0">
            ORBIT builds scalable software solutions that help businesses grow
            and innovate with confidence — from concept to deployment.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-indigo-400">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="text-gray-400 hover:text-white transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-gray-400 hover:text-white transition">
                About
              </Link>
            </li>
            <li>
              <Link to="/services" className="text-gray-400 hover:text-white transition">
                Services
              </Link>
            </li>
            <li>
              <Link to="/portfolio" className="text-gray-400 hover:text-white transition">
                Portfolio
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-gray-400 hover:text-white transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-indigo-400">Contact</h3>
          <p className="text-gray-400 text-sm">
            Addis Ababa, Ethiopia Dire Dawa, Ethiopia<br />
            <a href="Orbit1122@gmail.com" className="hover:text-white transition">
              Orbit1122@gmail.com
            </a>
            <br />
            <a href="tel:+251 987792401" className="hover:text-white transition">
              +251 987792401
            </a>
            <a href="tel:+251 948325511" className="hover:text-white transition">
              +251 948325511
            </a>
          </p>
        </div>

                {/* ✅ Social Media Section */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-indigo-400">Follow Us</h3>
          <div className="flex justify-center md:justify-start gap-5">
            {[
              {
                Icon: Facebook,
                link: "https://www.facebook.com/orbittech",
                color: "#1877F2",
              },
              
              {
                Icon: Linkedin,
                link: "https://www.linkedin.com/company/orbittech",
                color: "#0077B5",
              },
              {
                Icon: Instagram,
                link: "https://www.instagram.com/orbittech",
                color: "#E4405F",
              },
            ].map(({ Icon, link, color }, index) => (
              <motion.a
                key={index}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-gray-800/40 rounded-full border border-gray-700/40 hover:border-indigo-500/60 hover:bg-indigo-500/10 transition relative group"
              >
                <Icon
                  className="w-5 h-5 text-gray-300 group-hover:text-indigo-400 transition"
                  style={{ color }}
                />
                {/* Soft Glow Effect on Hover */}
                <span
                  className="absolute inset-0 rounded-full bg-indigo-500/10 opacity-0 group-hover:opacity-100 blur-md transition"
                ></span>
              </motion.a>
            ))}
          </div>
        </div>

      </div>

      {/* Divider */}
      <div className="relative z-10 mt-16 border-t border-gray-800/60 pt-6 text-center text-gray-500 text-sm">
        <p>
          © {new Date().getFullYear()} <span className="text-indigo-400 font-semibold">ORBIT</span>. All Rights Reserved.
        </p>
        <p className="mt-1 text-gray-500">
          Designed with 💙 by <span className="text-indigo-400 font-semibold">Team ORBIT</span>.
        </p>
      </div>
    </footer>
  );
}
