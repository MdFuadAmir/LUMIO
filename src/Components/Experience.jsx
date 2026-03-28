// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaBriefcase, FaCode, FaUsers } from "react-icons/fa";

const stats = [
  {
    label: "Projects Completed",
    value: "20+",
    icon: FaCode,
    color: "text-cyan-400",
  },
  {
    label: "Clients Worked",
    value: "10+",
    icon: FaUsers,
    color: "text-green-400",
  },
  {
    label: "Years Experience",
    value: "2+",
    icon: FaBriefcase,
    color: "text-yellow-400",
  },
];

const experiences = [
  {
    role: "MERN Stack Developer",
    company: "Freelance",
    time: "2024 - Present",
    desc: "Building scalable full-stack applications with React, Node.js, Express, and MongoDB.",
  },
  {
    role: "Frontend Developer",
    company: "Personal Projects",
    time: "2023 - 2024",
    desc: "Designed and developed modern UI with animations and responsive layouts.",
  },
];

const Experience = () => {
  return (
    <section className="py-24 px-4 md:px-10 lg:px-20 bg-linear-to-br from-[#020617] via-[#0f172a] to-[#020617] text-white">
      <div className="max-w-6xl mx-auto">
        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-bold text-center text-cyan-400 mb-16"
        >
          Experience & Achievements
        </motion.h2>

        {/* STATS */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {stats.map((s, i) => {
            const Icon = s.icon;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className="p-6 rounded-2xl bg-white/5 backdrop-blur border border-white/10 text-center hover:scale-105 transition"
              >
                <div className={`text-3xl mb-3 ${s.color}`}>
                  <Icon />
                </div>

                <h3 className="text-3xl font-bold text-white">{s.value}</h3>

                <p className="text-gray-400 mt-2 text-sm">{s.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* TIMELINE */}
        <div className="relative border-l border-gray-700 pl-6 space-y-10">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              className="relative"
            >
              {/* DOT */}
              <div className="absolute -left-8.5 top-1 w-4 h-4 bg-cyan-400 rounded-full"></div>

              {/* CONTENT */}
              <div className="bg-white/5 backdrop-blur border border-white/10 p-5 rounded-xl">
                <h3 className="text-lg font-semibold text-cyan-300">
                  {exp.role}
                </h3>

                <p className="text-sm text-gray-400">
                  {exp.company} • {exp.time}
                </p>

                <p className="text-gray-400 mt-3 text-sm leading-relaxed">
                  {exp.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
