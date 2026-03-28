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
  { icon: <SiTailwindcss />, name: "Tailwind", color: "text-cyan-400" },
  { icon: <SiJavascript />, name: "JavaScript", color: "text-yellow-400" },
  { icon: <FaReact />, name: "React", color: "text-sky-400" },
  { icon: <SiDaisyui />, name: "DaisyUI", color: "text-purple-400" },

  { icon: <FaNodeJs />, name: "Node.js", color: "text-green-500" },
  { icon: <SiExpress />, name: "Express", color: "text-gray-300" },
  { icon: <SiMongodb />, name: "MongoDB", color: "text-green-600" },
  { icon: <FaServer />, name: "Server", color: "text-indigo-400" },

  { icon: <SiFirebase />, name: "Firebase", color: "text-orange-400" },
  { icon: <SiJsonwebtokens />, name: "JWT", color: "text-pink-400" },
  { icon: <SiAxios />, name: "Axios", color: "text-violet-400" },
  { icon: <SiPostman />, name: "Postman", color: "text-orange-500" },
  { icon: <SiVercel />, name: "Vercel", color: "text-white" },

  { icon: <FaGitAlt />, name: "Git", color: "text-orange-500" },
  { icon: <FaGithub />, name: "GitHub", color: "text-white" },
];

const TechMark = () => {
  return (
    <section className="py-20 bg-[#020617] border-y border-cyan-500/20 overflow-hidden">
      {/* TOP */}
      <Marquee speed={40} gradient={false} pauseOnHover>
        {techIcons.map((item, index) => (
          <div
            key={index}
            className="mx-12 flex items-center gap-3 bg-[#0f172a] px-5 py-3 rounded-xl border border-gray-800 hover:border-cyan-500 transition group"
          >
            <span className={`text-3xl ${item.color}`}>{item.icon}</span>
            <span className="text-sm text-gray-300 group-hover:text-cyan-400 transition">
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
            className="mx-12 flex items-center gap-3 bg-[#0f172a] px-5 py-3 rounded-xl border border-gray-800 hover:border-cyan-500 transition group"
          >
            <span className={`text-3xl ${item.color}`}>{item.icon}</span>
            <span className="text-sm text-gray-300 group-hover:text-cyan-400 transition">
              {item.name}
            </span>
          </div>
        ))}
      </Marquee>
    </section>
  );
};

export default TechMark;
