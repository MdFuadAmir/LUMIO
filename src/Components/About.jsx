// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="py-24 px-4 md:px-6 bg-[#020617] text-white overflow-hidden min-h-screen items-center flex">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
        {/* LEFT TEXT */}
        <div>
          <motion.h2
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-cyan-400 leading-snug"
          >
            Crafting Code & Creativity
          </motion.h2>

          <p className="mt-4 md:mt-6 text-sm sm:text-base text-gray-400 leading-relaxed">
            I'm not just a developer — I'm a creator. I combine MERN stack
            development with artistic design thinking to build modern, engaging
            digital experiences.
          </p>

          <p className="mt-3 md:mt-4 text-sm sm:text-base text-gray-500 leading-relaxed">
            From backend architecture to UI animations, I focus on delivering
            both performance and beauty.
          </p>

          {/* Highlights */}
          <div className="mt-6 md:mt-8 space-y-3 md:space-y-4">
            <div className="p-3 md:p-4 bg-[#0f172a] rounded-lg border border-gray-800 text-sm md:text-base hover:scale-105 duration-300">
              🚀 Building scalable full-stack apps
            </div>
            <div className="p-3 md:p-4 bg-[#0f172a] rounded-lg border border-gray-800 text-sm md:text-base hover:scale-105 duration-300">
              🎨 Designing modern UI/UX experiences
            </div>
            <div className="p-3 md:p-4 bg-[#0f172a] rounded-lg border border-gray-800 text-sm md:text-base hover:scale-105 duration-300">
              ⚡ Performance & clean code focused
            </div>
          </div>
        </div>

        {/* RIGHT STATS */}
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:gap-6">
          <div className="p-4 sm:p-6 md:p-8 bg-linear-to-br from-cyan-500/10 to-blue-500/10 rounded-xl hover:scale-105 duration-300">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-cyan-400">
              20+
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-400">
              Projects
            </p>
          </div>

          <div className="p-4 sm:p-6 md:p-8 bg-linear-to-br from-purple-500/10 to-pink-500/10 rounded-xl hover:scale-105 duration-300">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-purple-400">
              1+
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-400">
              Years Experience
            </p>
          </div>

          <div className="p-4 sm:p-6 md:p-8 bg-linear-to-br from-green-500/10 to-emerald-500/10 rounded-xl hover:scale-105 duration-300">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-green-400">
              10+
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-400">
              Technologies
            </p>
          </div>

          <div className="p-4 sm:p-6 md:p-8 bg-linear-to-br from-yellow-500/10 to-orange-500/10 rounded-xl hover:scale-105 duration-300">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-yellow-400">
              5+
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-400">
              Clients
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
