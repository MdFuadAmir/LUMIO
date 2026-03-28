// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import profile from "../assets/images/profile.jpg";
import { Link } from "react-router";
import {
  SiReact,
  SiMongodb,
  SiNodedotjs,
  SiExpress,
  SiFirebase,
  SiGithub,
  SiJavascript,
  SiTailwindcss,
} from "react-icons/si";
import {
  FaFacebook,
  FaInstagram,
  FaGithub,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";

// eslint-disable-next-line no-unused-vars
const CustonLink = ({ Icon, to }) => {
  return (
    <Link
      to={to}
      target="_blank"
      rel="noopener noreferrer"
      className="text-gray-400 hover:text-cyan-400 transition-transform duration-300 hover:scale-125 active:scale-110 cursor-pointer"
    >
      <Icon />
    </Link>
  );
};

const Hero = () => {
  return (
    <section className=" md:min-h-screen px-4 items-center md:flex md:px-10 lg:px-20 pt-32 pb-12 bg-[#0f172a] text-white">
      <div className="w-full flex flex-col-reverse md:flex-row items-center gap-24 justify-around">
        {/* LEFT CONTENT */}

        <div className="flex items-center gap-6">
          {/* LEFT: Follow Me + Icons */}
          <div className="hidden md:flex flex-col items-center gap-4">
            <span className="text-gray-400 text-sm -rotate-90 whitespace-nowrap">
              Follow Me
            </span>

            <div className="w-0.5 h-16 bg-gray-600"></div>

            {/* Icons */}
            <div className="flex flex-col gap-4 text-xl">
              <CustonLink Icon={FaFacebook} to="/" />
              <CustonLink Icon={FaInstagram} to="/" />
              <CustonLink Icon={FaGithub} to="/" />
              <CustonLink Icon={FaLinkedin} to="/" />
              <CustonLink Icon={FaXTwitter} to="/" />
            </div>
          </div>

          {/* RIGHT: Content */}
          <div className="text-left relative">
            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-7xl font-bold"
            >
              <span className="bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                I'm LUMIO
              </span>
            </motion.h1>

            {/* Role */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-4 text-cyan-400 text-lg"
            >
              MERN Stack Developer
            </motion.p>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-4 text-gray-400 max-w-xl"
            >
              I build modern, scalable and user-friendly web applications with
              clean UI and high performance.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-8 flex justify-center md:justify-start gap-4"
            >
              <Link
                to={"/projects"}
                className="px-4 py-2 md:px-6 md:py-3 bg-linear-to-r from-cyan-500 to-blue-500 rounded-lg hover:opacity-90 transition"
              >
                View Projects
              </Link>

              <Link
                to={"/contact"}
                className="px-4 py-2 md:px-6 md:py-3 border border-cyan-500 text-cyan-400 rounded-lg hover:bg-cyan-500 hover:text-black transition"
              >
                Contact Me
              </Link>
            </motion.div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center relative"
        >
          <div className="relative">
            {/* Glow */}
            <div className="absolute inset-0 bg-linear-to-r from-cyan-500 to-blue-500 blur-2xl opacity-30 rounded-full"></div>

            {/* Profile Image */}
            <div className="relative w-56 h-56 md:w-80 md:h-80 rounded-full p-1">
              {/* Animated Border */}

              <div className="absolute inset-0 rounded-full bg-linear-to-r from-cyan-400 via-blue-600 to-purple-600 animate-[spin_6s_linear_infinite]"></div>

              {/* Inner Image */}
              <div className="relative w-full h-full rounded-full overflow-hidden bg-[#0f172a]">
                <img
                  src={profile}
                  alt="profile"
                  className="w-full h-full object-cover rounded-full bg-[#0f172a]"
                />
              </div>
            </div>
            <motion.div
              className="absolute -top-8 left-1/2 -translate-x-1/2 text-xl text-cyan-400"
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              <SiReact />
            </motion.div>

            <motion.div
              className="absolute bottom-0 -left-4 text-xl text-green-600"
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
            >
              <SiNodedotjs />
            </motion.div>

            <motion.div
              className="absolute bottom-0 -right-4 text-xl text-green-500"
              animate={{ y: [0, -18, 0] }}
              transition={{ repeat: Infinity, duration: 3.5 }}
            >
              <SiMongodb />
            </motion.div>

            <motion.div
              className="absolute top-8 -left-4 text-xl text-yellow-400"
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 2.8 }}
            >
              <SiJavascript />
            </motion.div>

            <motion.div
              className="absolute top-8 -right-4 text-xl text-gray-300"
              animate={{ y: [0, -14, 0] }}
              transition={{ repeat: Infinity, duration: 3.6 }}
            >
              <SiExpress />
            </motion.div>
            <motion.div
              className="absolute top-1/2 -left-8 text-xl text-gray-300"
              animate={{ y: [0, -14, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
            >
              <SiFirebase />
            </motion.div>
            <motion.div
              className="absolute  left-1/2 -bottom-8 text-xl text-gray-300"
              animate={{ y: [0, -14, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <SiGithub />
            </motion.div>
            <motion.div
              className="absolute  top-1/2 -right-8 text-xl text-cyan-400"
              animate={{ y: [0, -14, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <SiTailwindcss />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="flex md:hidden justify-center gap-5 mt-12 text-2xl">
        <FaFacebook className="text-gray-400 hover:text-cyan-400 transition" />
        <FaInstagram className="text-gray-400 hover:text-cyan-400 transition" />
        <FaGithub className="text-gray-400 hover:text-cyan-400 transition" />
        <FaLinkedin className="text-gray-400 hover:text-cyan-400 transition" />
        <FaXTwitter className="text-gray-400 hover:text-cyan-400 transition" />
      </div>
    </section>
  );
};

export default Hero;
