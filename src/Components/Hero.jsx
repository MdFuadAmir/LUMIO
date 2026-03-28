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
      className="text-gray-500 dark:text-gray-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition-all duration-300 hover:scale-125"
    >
      <Icon />
    </Link>
  );
};

const Hero = () => {
  return (
    <section
      className="
  md:min-h-screen px-4 md:px-10 lg:px-20 pt-32 pb-12 
  text-gray-900 dark:text-white 
  transition-colors duration-500 items-center md:flex

  /* LIGHT MODE */
  bg-linear-to-br from-[#f8fafc] via-[#eef2ff] to-[#f1f5f9]

  /* DARK MODE */
  dark:bg-linear-to-br dark:from-[#020617] dark:via-[#0f172a] dark:to-[#020617]
"
    >
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-300/30 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-300/30 blur-3xl rounded-full"></div>
      <div className="w-full flex flex-col-reverse md:flex-row items-center gap-24 justify-around">
        {/* LEFT SIDE */}
        <div className="flex items-center gap-6">
          {/* SOCIAL */}
          <div className="hidden md:flex flex-col items-center gap-4">
            <span className="text-gray-500 dark:text-gray-400 text-sm -rotate-90">
              Follow Me
            </span>

            <div className="w-px h-16 bg-gray-300 dark:bg-gray-600"></div>

            <div className="flex flex-col gap-4 text-xl">
              <CustonLink Icon={FaFacebook} to="/" />
              <CustonLink Icon={FaInstagram} to="/" />
              <CustonLink Icon={FaGithub} to="/" />
              <CustonLink Icon={FaLinkedin} to="/" />
              <CustonLink Icon={FaXTwitter} to="/" />
            </div>
          </div>

          {/* TEXT */}
          <div className="relative">
            {/* NAME */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-7xl font-bold"
            >
              <span
                className="
                bg-linear-to-r 
                from-cyan-500 to-blue-600 
                dark:from-cyan-400 dark:to-blue-500 
                bg-clip-text text-transparent
              "
              >
                I'm LUMIO
              </span>
            </motion.h1>

            {/* ROLE */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-cyan-600 dark:text-cyan-400 text-lg"
            >
              MERN Stack Developer
            </motion.p>

            {/* DESCRIPTION */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-gray-600 dark:text-gray-400 max-w-xl"
            >
              I build modern, scalable and user-friendly web applications with
              clean UI and high performance.
            </motion.p>

            {/* BUTTONS */}
            <motion.div className="mt-8 flex gap-4">
              <Link
                to={"/projects"}
                className="
                px-5 py-2 md:px-6 md:py-3 rounded-lg
                bg-linear-to-r from-cyan-500 to-blue-600
                text-white
                hover:opacity-90 transition
                "
              >
                View Projects
              </Link>

              <Link
                to={"/contact"}
                className="
                px-5 py-2 md:px-6 md:py-3 rounded-lg
                border border-cyan-500 
                text-cyan-600 dark:text-cyan-400
                hover:bg-cyan-500 hover:text-white
                transition
                "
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
          className="relative"
        >
          <div className="relative">
            {/* GLOW */}
            <div
              className="
              absolute inset-0 rounded-full blur-2xl opacity-30
              bg-linear-to-r from-cyan-400 to-blue-500
              dark:from-cyan-500 dark:to-purple-500
            "
            ></div>

            {/* IMAGE */}
            <div className="relative w-56 h-56 md:w-80 md:h-80 rounded-full p-0.5">
              <div
                className="
                absolute inset-0 rounded-full 
                bg-linear-to-r from-cyan-400 via-blue-600 to-purple-600 
                animate-[spin_6s_linear_infinite]
              "
              ></div>

              <div
                className="relative w-full h-full rounded-full overflow-hidden 
              bg-white dark:bg-[#0f172a]"
              >
                <img
                  src={profile}
                  alt="profile"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>

            {/* FLOATING ICONS */}
            {[
              { Icon: SiReact, color: "text-cyan-400", pos: "-top-8 left-1/2" },
              {
                Icon: SiNodedotjs,
                color: "text-green-500",
                pos: "bottom-0 -left-4",
              },
              {
                Icon: SiMongodb,
                color: "text-green-600",
                pos: "bottom-0 -right-4",
              },
              {
                Icon: SiJavascript,
                color: "text-yellow-400",
                pos: "top-8 -left-4",
              },
              {
                Icon: SiExpress,
                color: "text-gray-400",
                pos: "top-8 -right-4",
              },
              {
                Icon: SiFirebase,
                color: "text-orange-400",
                pos: "top-1/2 -left-8",
              },
              {
                Icon: SiGithub,
                color: "text-gray-500 dark:text-white",
                pos: "left-1/2 -bottom-8",
              },
              {
                Icon: SiTailwindcss,
                color: "text-sky-400",
                pos: "top-1/2 -right-8",
              },
            ].map((item, i) => {
              const Icon = item.Icon;
              return (
                <motion.div
                  key={i}
                  className={`absolute ${item.pos} ${item.color} text-xl`}
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 3 + i * 0.3, repeat: Infinity }}
                >
                  <Icon />
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* MOBILE SOCIAL */}
      <div className="flex md:hidden justify-center gap-5 mt-12 text-2xl">
        {[FaFacebook, FaInstagram, FaGithub, FaLinkedin, FaXTwitter].map(
          (Icon, i) => (
            <Icon
              key={i}
              className="text-gray-500 dark:text-gray-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition"
            />
          ),
        )}
      </div>
    </section>
  );
};

export default Hero;
