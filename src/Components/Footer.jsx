import { HiOutlineRocketLaunch } from "react-icons/hi2";
import { MdMarkEmailUnread } from "react-icons/md";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaFacebookF, FaGithub, FaLinkedinIn, FaRocket, FaTwitter } from "react-icons/fa";
import Logo from "../Utils/Logo";

const Footer = () => {
  return (
    <footer className="relative text-gray-400 pt-20 pb-8 px-4 md:px-10 lg:px-20 overflow-hidden bg-linear-to-t from-[#020617] via-[#050a24] to-[#020617]">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-3 gap-10"
      >
        {/* Brand */}
        <div>
          <Logo/>

          <p className="mt-4 text-sm leading-relaxed">
            MERN Stack Developer building modern, scalable & high-performance
            web apps.
          </p>

          <div className="mt-4 px-3 py-1 inline-flex items-center gap-2 text-xs bg-cyan-500/10 text-cyan-400 rounded-full border border-cyan-500/20">
            {/* DOT */}
            <span className="relative flex h-2 w-2">
              {/* ping animation */}
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>

              {/* solid dot */}
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
            </span>
            Available for Freelance <HiOutlineRocketLaunch className="text-purple-400 text-xl" /></div>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Navigation</h3>

          <ul className="space-y-3">
            {["Home", "About", "Projects", "Services", "Contact"].map(
              (item, i) => (
                <li key={i}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="hover:text-cyan-400 transition"
                  >
                    {item}
                  </a>
                </li>
              ),
            )}
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-white font-semibold mb-4">Follow Me</h3>

          <div className="flex gap-4">
            {[FaFacebookF, FaGithub, FaLinkedinIn, FaTwitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-cyan-500 hover:text-black transition"
              >
                <Icon />
              </a>
            ))}
          </div>

          <p className="mt-6 text-sm flex items-center gap-1"><MdMarkEmailUnread/>lumio@gmail.com</p>
        </div>
      </motion.div>

      {/* Bottom */}
      <div className="mt-14 border-t border-white/10 pt-6 text-center text-sm text-gray-500 relative z-10">
        © 2026 Md Fuad Amir — All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
