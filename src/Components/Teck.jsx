import MarqueeModule from "react-fast-marquee";
const Marquee = MarqueeModule.default || MarqueeModule;

import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
  FaGithub,
  FaServer,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMongodb,
  SiFirebase,
  SiJsonwebtokens,
  SiVercel,
  SiPostman,
  SiAxios,
  SiExpress,
  SiTailwindcss,
  SiDaisyui,
} from "react-icons/si";

const techIcons = [
  { icon: <FaHtml5 />, name: "HTML", color: "text-orange-500" },
  { icon: <FaCss3Alt />, name: "CSS", color: "text-blue-500" },
  {
    icon: <SiTailwindcss />,
    name: "Tailwind",
    color: "text-cyan-500 dark:text-cyan-400",
  },
  {
    icon: <SiJavascript />,
    name: "JavaScript",
    color: "text-yellow-500 dark:text-yellow-400",
  },
  { icon: <FaReact />, name: "React", color: "text-sky-500 dark:text-sky-400" },
  {
    icon: <SiDaisyui />,
    name: "DaisyUI",
    color: "text-purple-500 dark:text-purple-400",
  },

  {
    icon: <FaNodeJs />,
    name: "Node.js",
    color: "text-green-600 dark:text-green-500",
  },
  {
    icon: <SiExpress />,
    name: "Express",
    color: "text-gray-600 dark:text-gray-300",
  },
  {
    icon: <SiMongodb />,
    name: "MongoDB",
    color: "text-green-700 dark:text-green-600",
  },
  {
    icon: <FaServer />,
    name: "Server",
    color: "text-indigo-500 dark:text-indigo-400",
  },

  {
    icon: <SiFirebase />,
    name: "Firebase",
    color: "text-orange-500 dark:text-orange-400",
  },
  {
    icon: <SiJsonwebtokens />,
    name: "JWT",
    color: "text-pink-500 dark:text-pink-400",
  },
  {
    icon: <SiAxios />,
    name: "Axios",
    color: "text-violet-500 dark:text-violet-400",
  },
  { icon: <SiPostman />, name: "Postman", color: "text-orange-500" },
  {
    icon: <SiVercel />,
    name: "Vercel",
    color: "text-gray-700 dark:text-white",
  },

  { icon: <FaGitAlt />, name: "Git", color: "text-orange-500" },
  {
    icon: <FaGithub />,
    name: "GitHub",
    color: "text-gray-700 dark:text-white",
  },
];

const TechMark = () => {
  return (
    <section
      className="
      py-20 overflow-hidden border-y

      /* LIGHT */
      bg-linear-to-b from-[#f8fafc] via-[#eef2ff] to-[#f1f5f9]
      border-gray-200

      /* DARK */
      dark:bg-linear-to-b dark:from-[#020617] dark:via-[#0b1220] dark:to-[#020617]
      dark:border-cyan-500/20
    "
    >
      {/* TOP */}
      <Marquee speed={40} gradient={false} pauseOnHover>
        {techIcons.map((item, index) => (
          <div
            key={index}
            className="
            mx-10 flex items-center gap-3 px-5 py-3 rounded-xl transition group

            /* LIGHT */
            bg-white/80 border border-gray-200

            /* DARK */
            dark:bg-white/5 dark:border-white/10

            hover:border-cyan-500
            backdrop-blur-lg
            "
          >
            <span className={`text-3xl ${item.color}`}>{item.icon}</span>

            <span
              className="
              text-sm 
              text-gray-600 dark:text-gray-300 
              group-hover:text-cyan-500 dark:group-hover:text-cyan-400 
              transition
            "
            >
              {item.name}
            </span>
          </div>
        ))}
      </Marquee>

      {/* BOTTOM */}
      <Marquee
        speed={40}
        direction="right"
        gradient={false}
        pauseOnHover
        className="mt-12"
      >
        {techIcons.map((item, index) => (
          <div
            key={index}
            className="
            mx-10 flex items-center gap-3 px-5 py-3 rounded-xl transition group

            /* LIGHT */
            bg-white/80 border border-gray-200

            /* DARK */
            dark:bg-white/5 dark:border-white/10

            hover:border-cyan-500
            backdrop-blur-lg
            "
          >
            <span className={`text-3xl ${item.color}`}>{item.icon}</span>

            <span
              className="
              text-sm 
              text-gray-600 dark:text-gray-300 
              group-hover:text-cyan-500 dark:group-hover:text-cyan-400 
              transition
            "
            >
              {item.name}
            </span>
          </div>
        ))}
      </Marquee>
    </section>
  );
};

export default TechMark;
