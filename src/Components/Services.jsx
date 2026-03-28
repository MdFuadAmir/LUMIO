// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import {
  FaCode,
  FaLaptopCode,
  FaServer,
  FaBug,
} from "react-icons/fa";

const services = [
  {
    title: "Full Stack Web Development",
    desc: "End-to-end web application development using MERN stack with scalable architecture and modern UI.",
    icon: FaCode,
    color: "text-cyan-400",
  },
  {
    title: "Frontend UI Development",
    desc: "Pixel-perfect, responsive and animated UI using React, Tailwind CSS and modern design principles.",
    icon: FaLaptopCode,
    color: "text-purple-400",
  },
  {
    title: "Backend API Development",
    desc: "Robust REST APIs with Node.js, Express and MongoDB including authentication and security.",
    icon: FaServer,
    color: "text-green-400",
  },
  {
    title: "Bug Fixing & Optimization",
    desc: "Improve performance, fix issues and optimize code for faster and smoother user experience.",
    icon: FaBug,
    color: "text-yellow-400",
  },
];

const Services = () => {
  return (
    <section className="py-24 px-4 md:px-10 lg:px-20 bg-linear-to-br from-[#020617] via-[#0f172a] to-[#020617] text-white">
      <div className="max-w-6xl mx-auto">

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-bold text-center text-cyan-400 mb-16"
        >
          My Services
        </motion.h2>

        {/* SERVICES GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">

          {services.map((service, i) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="group p-6 rounded-2xl bg-white/5 backdrop-blur border border-white/10 hover:border-cyan-400 transition duration-300"
              >

                {/* ICON */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                  className={`text-3xl mb-4 ${service.color}`}
                >
                  <Icon />
                </motion.div>

                {/* TITLE */}
                <h3 className="text-xl font-semibold text-white group-hover:text-cyan-300 transition">
                  {service.title}
                </h3>

                {/* DESC */}
                <p className="text-gray-400 mt-3 text-sm leading-relaxed">
                  {service.desc}
                </p>

                {/* HOVER LINE EFFECT */}
                <div className="mt-5 h-0.5 w-0 bg-cyan-400 group-hover:w-full transition-all duration-500"></div>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default Services;