import { useEffect, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link, NavLink, useLocation } from "react-router";
import Logo from "../Utils/Logo";

const Navbar = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  const menuItems = ["About", "Skills", "Projects", "Contact"];

  return (
    <nav
      className="fixed w-full top-0 z-50 
      bg-white/80 dark:bg-slate-950/70 
      backdrop-blur 
      border-b border-slate-200 dark:border-white/10 
      transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <Logo/>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-slate-600 dark:text-gray-300">

          <NavLink
            to={"/"}
            className={({ isActive }) =>
              `hover:text-cyan-500 transition ${
                isActive ? "text-cyan-500 font-semibold" : ""
              }`
            }
          >
            Home
          </NavLink>

          {menuItems.map((item) => (
            <NavLink
              key={item}
              to={`/${item.toLowerCase()}`}
              className={({ isActive }) =>
                `hover:text-cyan-500 transition ${
                  isActive ? "text-cyan-500 font-semibold" : ""
                }`
              }
            >
              {item}
            </NavLink>
          ))}
        </div>

        {/* Mobile Icon */}
        <div
          className="md:hidden text-xl cursor-pointer text-slate-800 dark:text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </div>

      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden 
            bg-white dark:bg-slate-950 
            text-slate-800 dark:text-white 
            px-6 pb-6 border-t border-slate-200 dark:border-white/10"
          >
            <div className="flex flex-col gap-4 mt-3">

              <NavLink
                to={"/"}
                onClick={() => setOpen(false)}
                className="border-b border-slate-200 dark:border-white/10 pb-2 hover:text-cyan-500 transition"
              >
                Home
              </NavLink>

              {menuItems.map((item) => (
                <Link
                  key={item}
                  to={`/${item.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="border-b border-slate-200 dark:border-white/10 pb-2 hover:text-cyan-500 transition"
                >
                  {item}
                </Link>
              ))}

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
};

export default Navbar;