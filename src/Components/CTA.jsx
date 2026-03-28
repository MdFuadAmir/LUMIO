// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Link } from "react-router";
import { HiOutlineRocketLaunch } from "react-icons/hi2";


const CTA = () => {
  return (
    <section className="relative py-24 px-4 md:px-10 lg:px-20 bg-[#020617] text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-4xl mx-auto text-center p-8 md:p-12 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10"
      >
        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-bold leading-tight">
          Let’s Build Something{" "}
          <span className="bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Amazing Together
          </span>
        </h2>

        {/* Subtitle */}
        <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
          I help businesses and startups create high-performance, scalable and
          visually stunning web applications. Let’s turn your idea into reality.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          {/* Primary */}
          <Link
            to={"/contact"}
            className="px-6 py-3 rounded-lg bg-linear-to-r flex justify-center gap-1 items-center from-cyan-500 to-blue-500 hover:opacity-90 transition transform hover:scale-105"
          >
            Hire Me
            <HiOutlineRocketLaunch className="text-purple-600 text-sm" />
          </Link>

          {/* Secondary */}
          <Link
            to="/projects"
            className="px-6 py-3 rounded-lg border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black transition transform hover:scale-105"
          >
            View Projects
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default CTA;
