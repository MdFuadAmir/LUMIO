// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const About = () => {
  return (
    <section
    id="about"
      className="
      py-24 md:py-44 px-4 md:px-6 
      bg-linear-to-b from-[#f8fafc] via-[#eef2ff] to-[#f1f5f9] 
      dark:bg-linear-to-b dark:from-[#020617] dark:via-[#0b1220] dark:to-[#020617]
      text-gray-900 dark:text-white 
      overflow-hidden flex items-center transition-colors duration-500
      "
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
        {/* LEFT TEXT */}
        <div>
          <motion.h2
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="
            text-2xl sm:text-3xl md:text-4xl font-bold leading-snug
            text-cyan-600 dark:text-cyan-400
            "
          >
            Crafting Code & Creativity
          </motion.h2>

          <p className="mt-4 md:mt-6 text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
            I'm not just a developer — I'm a creator. I combine MERN stack
            development with artistic design thinking to build modern, engaging
            digital experiences.
          </p>

          <p className="mt-3 md:mt-4 text-sm sm:text-base text-gray-500 dark:text-gray-500 leading-relaxed">
            From backend architecture to UI animations, I focus on delivering
            both performance and beauty.
          </p>

          {/* Highlights */}
          <div className="mt-6 md:mt-8 space-y-3 md:space-y-4">
            {[
              "🚀 Building scalable full-stack apps",
              "🎨 Designing modern UI/UX experiences",
              "⚡ Performance & clean code focused",
            ].map((item, i) => (
              <div
                key={i}
                className="
                p-3 md:p-4 rounded-lg border text-sm md:text-base
                bg-white dark:bg-[#0f172a]
                border-gray-200 dark:border-gray-800
                hover:scale-105 transition duration-300
                shadow-sm dark:shadow-none
                "
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT STATS */}
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:gap-6">
          {/* CARD 1 */}
          <div className="p-4 sm:p-6 md:p-8 bg-linear-to-r from-cyan-500/10 to-blue-500/10 rounded-xl hover:scale-105 transition">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-cyan-600 dark:text-cyan-400">
              20+
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-400">
              Projects
            </p>
          </div>

          {/* CARD 2 */}
          <div className="p-4 sm:p-6 md:p-8 bg-linear-to-r from-purple-500/10 to-pink-500/10 rounded-xl hover:scale-105 transition">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-purple-500">
              1+
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-400">
              Years Experience
            </p>
          </div>

          {/* CARD 3 */}
          <div className="p-4 sm:p-6 md:p-8 bg-linear-to-r from-green-500/10 to-emerald-500/10 rounded-xl hover:scale-105 transition">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-green-600">
              10+
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-400">
              Technologies
            </p>
          </div>

          {/* CARD 4 */}
          <div className="p-4 sm:p-6 md:p-8 bg-linear-to-r from-yellow-500/10 to-orange-500/10 rounded-xl hover:scale-105 transition">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-yellow-500">
              5+
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-400">
              Clients
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
