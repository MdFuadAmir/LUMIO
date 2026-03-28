// /* eslint-disable react-hooks/set-state-in-effect */
// import { useEffect, useState } from "react";
// import { CiLight } from "react-icons/ci";
// import { MdModeNight } from "react-icons/md";
// const DarkMood = () => {
//   const [theme, setTheme] = useState("light");

//   const toggleTheme = () => {
//     const newTheme = theme === "light" ? "dark" : "light";
//     setTheme(newTheme);
//     document.documentElement.classList.toggle("dark", newTheme === "dark");
//     localStorage.setItem("theme", newTheme);
//   };

//   useEffect(() => {
//     const storedTheme = localStorage.getItem("theme") || "light";
//     setTheme(storedTheme);
//     document.documentElement.classList.toggle("dark", storedTheme === "dark");
//   }, []);

//   return (
//     <button
//       onClick={toggleTheme}
//       className="
//        text-sky-500 fixed bottom-24 right-4 z-50
//     flex items-center justify-center
//     w-12 h-12
//     rounded-full
//     bg-white dark:bg-gray-900/70
//     backdrop-blur-md
//     shadow-lg shadow-black/20
//     hover:scale-110 hover:shadow-xl
//     transition-all
//       "
//     >
//       {theme === "dark" ? <CiLight size={22} /> : <MdModeNight size={20} />}
//     </button>
//   );
// };

// export default DarkMood;

/* eslint-disable react-hooks/set-state-in-effect */
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { CiLight } from "react-icons/ci";
import { MdModeNight } from "react-icons/md";

const DarkMood = () => {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") || "light";
    setTheme(storedTheme);
    document.documentElement.classList.toggle("dark", storedTheme === "dark");
  }, []);

  return (
    <motion.button
      onClick={toggleTheme}
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.1 }}
      className="
        fixed bottom-24 right-4 z-50
        w-14 h-14
        flex items-center justify-center
        rounded-full
        bg-linear-to-br from-cyan-400/20 to-blue-500/20
        dark:from-purple-500/20 dark:to-pink-500/20
        backdrop-blur-xl
        border border-white/10
        shadow-lg shadow-black/30
        transition-all duration-300
      "
    >
      {/* Glow Effect */}
      <span className="absolute inset-0 rounded-full bg-cyan-400/20 blur-xl opacity-40 dark:bg-purple-500/20"></span>

      {/* ICON ANIMATION */}
      <AnimatePresence mode="wait">
        {theme === "dark" ? (
          <motion.div
            key="light"
            initial={{ rotate: -180, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 180, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.4 }}
            className="text-yellow-300 text-xl z-10"
          >
            <CiLight />
          </motion.div>
        ) : (
          <motion.div
            key="dark"
            initial={{ rotate: 180, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -180, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.4 }}
            className="text-sky-400 text-xl z-10"
          >
            <MdModeNight />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

export default DarkMood;