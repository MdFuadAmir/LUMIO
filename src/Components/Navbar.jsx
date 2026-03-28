import { useEffect, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import textlogo from "../assets/logo/darktext.png";
import { Link, NavLink, useLocation } from "react-router";

const Navbar = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  const [open, setOpen] = useState(false);

  const menuItems = ["About", "Skills", "Projects", "Contact"];

  return (
    <nav className="fixed w-full top-0 z-50 bg-[#0f172a]/80 backdrop-blur border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4 text-white">
        {/* Logo */}

        <Link to={"/"}>
          <img src={textlogo} alt="" className="w-24 cursor-pointer" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-gray-300">
          <NavLink to={"/"} className="hover:text-cyan-400 transition">Home</NavLink>
          {menuItems.map((item) => (
            <NavLink
              key={item}
              to={`/${item.toLowerCase()}`}
              className="hover:text-cyan-400 transition"
            >
              {item}
            </NavLink>
          ))}
        </div>

        {/* Mobile Icon */}
        <div
          className="md:hidden text-xl cursor-pointer"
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
            className="md:hidden bg-[#020617] text-white px-6 pb-6"
          >
            <div className="flex flex-col gap-4">
              <NavLink
                to={"/"}
                className="border-b border-gray-700 pb-2 hover:text-cyan-400 transition mt-3"
              >
                Home
              </NavLink>
              {menuItems.map((item) => (
                <Link
                  key={item}
                  to={`/${item.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="border-b border-gray-700 pb-2 hover:text-cyan-400 transition"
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
