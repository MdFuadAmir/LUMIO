// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import {
  SiReact,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
} from "react-icons/si";

const skills = [
  {
    name: "React",
    level: 90,
    icon: SiReact,
    color: "text-cyan-500 dark:text-cyan-400",
  },
  {
    name: "JavaScript",
    level: 85,
    icon: SiJavascript,
    color: "text-yellow-500 dark:text-yellow-400",
  },
  {
    name: "Node.js",
    level: 80,
    icon: SiNodedotjs,
    color: "text-green-600 dark:text-green-500",
  },
  {
    name: "Express.js",
    level: 75,
    icon: SiExpress,
    color: "text-gray-600 dark:text-gray-300",
  },
  {
    name: "MongoDB",
    level: 78,
    icon: SiMongodb,
    color: "text-green-700 dark:text-green-600",
  },
  {
    name: "Tailwind CSS",
    level: 88,
    icon: SiTailwindcss,
    color: "text-sky-500 dark:text-sky-400",
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="
      relative py-24 md:py-40 px-4 md:px-10 lg:px-20 overflow-hidden
      text-gray-900 dark:text-white transition-colors duration-500

      /* LIGHT */
      bg-linear-to-b from-[#f8fafc] via-[#eef2ff] to-[#f1f5f9]

      /* DARK */
      dark:bg-linear-to-b dark:from-[#020617] dark:via-[#0b1220] dark:to-[#020617]
    "
    >
      {/* GLOW */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-cyan-300/30 dark:bg-cyan-500/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-300/30 dark:bg-purple-500/20 blur-3xl rounded-full"></div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            My{" "}
            <span className="bg-linear-to-r from-cyan-500 to-blue-600 dark:from-cyan-400 dark:to-purple-500 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>

          <p className="mt-6 text-gray-600 dark:text-gray-400 leading-relaxed">
            I specialize in building scalable full-stack applications using the
            MERN stack. My focus is on clean architecture, performance
            optimization, and delivering smooth user experiences.
          </p>

          <p className="mt-4 text-gray-500 dark:text-gray-500">
            I continuously explore modern tools and best practices to stay
            updated with industry standards and improve development quality.
          </p>

          {/* STATS */}
          <div className="mt-8 flex gap-6">
            <div>
              <h3 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">
                2+
              </h3>
              <p className="text-sm text-gray-500">Years Experience</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">
                20+
              </h3>
              <p className="text-sm text-gray-500">Projects</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">
                10+
              </h3>
              <p className="text-sm text-gray-500">Technologies</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT CARD */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="
          p-6 md:p-8 rounded-2xl shadow-xl backdrop-blur-xl transition

          /* LIGHT */
          bg-white/70 border border-gray-200

          /* DARK */
          dark:bg-white/5 dark:border-white/10
        "
        >
          <h3 className="text-xl font-semibold mb-6 text-cyan-600 dark:text-cyan-400">
            Technical Skills
          </h3>

          <div className="space-y-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon;

              return (
                <div key={index}>
                  {/* TOP */}
                  <div className="flex justify-between items-center mb-2 text-sm">
                    <span className="flex items-center gap-2">
                      <Icon className={`text-lg ${skill.color}`} />
                      {skill.name}
                    </span>
                    <span className="text-cyan-600 dark:text-cyan-400">
                      {skill.level}%
                    </span>
                  </div>

                  {/* BAR */}
                  <div className="w-full h-2 rounded-full overflow-hidden bg-gray-300 dark:bg-gray-800">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: index * 0.15 }}
                      viewport={{ once: true }}
                      className="
                      h-full rounded-full
                      bg-linear-to-r 
                      from-cyan-500 to-blue-600 
                      dark:from-cyan-400 dark:to-purple-500
                      "
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
