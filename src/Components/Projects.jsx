// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    name: "E-Commerce Platform",
    desc: "Full-stack MERN app with authentication, cart & payment.",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
    github: "#",
    live: "#",
  },
  {
    name: "Portfolio Website",
    desc: "Modern animated portfolio with SEO optimization.",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    github: "#",
    live: "#",
  },
  {
    name: "Dashboard UI",
    desc: "Admin dashboard with charts & analytics system.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    github: "#",
    live: "#",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="
      relative py-24 md:py-44 px-4 md:px-10 lg:px-20 
      bg-linear-to-b from-[#f8fafc] via-[#eef2ff] to-[#f1f5f9] 
      dark:bg-linear-to-b dark:from-[#020617] dark:via-[#0f172a] dark:to-[#020617]
      text-gray-900 dark:text-white 
      overflow-hidden transition-colors duration-500
      "
    >
      {/* BG Glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-400/20 dark:bg-purple-500/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-cyan-400/20 dark:bg-cyan-500/20 blur-3xl rounded-full"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-bold text-center mb-16"
        >
          My{" "}
          <span className="
            bg-linear-to-r 
            from-cyan-500 to-purple-500 
            dark:from-cyan-400 dark:to-purple-500 
            bg-clip-text text-transparent
          ">
            Projects
          </span>
        </motion.h2>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              viewport={{ once: true }}
              className="
              group relative rounded-2xl overflow-hidden 
              border border-gray-200 dark:border-white/10 
              bg-white dark:bg-white/5 
              backdrop-blur-xl 
              shadow-md dark:shadow-none
              "
            >

              {/* Glow Border */}
              <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-cyan-500 to-purple-500 opacity-0 group-hover:opacity-20 blur-xl transition"></div>

              {/* IMAGE */}
              <div className="h-56 overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* OVERLAY */}
              <div className="
              absolute inset-0 
              bg-white/90 dark:bg-black/70 
              opacity-0 group-hover:opacity-100 
              transition duration-500 
              flex flex-col justify-center items-center text-center px-6
              ">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {p.name}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 text-sm mt-2">
                  {p.desc}
                </p>

                {/* BUTTONS */}
                <div className="flex gap-4 mt-4">
                  <a
                    href={p.github}
                    target="_blank"
                    className="p-3 bg-gray-200 dark:bg-white/10 rounded-full hover:bg-cyan-500 hover:text-white transition"
                  >
                    <FaGithub />
                  </a>

                  <a
                    href={p.live}
                    target="_blank"
                    className="p-3 bg-gray-200 dark:bg-white/10 rounded-full hover:bg-purple-500 hover:text-white transition"
                  >
                    <FaExternalLinkAlt />
                  </a>
                </div>
              </div>

              {/* BOTTOM CONTENT */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-cyan-600 dark:text-cyan-300">
                  {p.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  {p.desc}
                </p>
              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;