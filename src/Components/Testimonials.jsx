// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "John Smith",
    role: "Startup Founder",
    review:
      "Outstanding developer! Delivered exactly what I needed with clean code and modern UI.",
    rating: 5,
  },
  {
    name: "Sarah Lee",
    role: "Product Manager",
    review:
      "Very professional and responsive. Communication was smooth and work quality was top-notch.",
    rating: 5,
  },
  {
    name: "David Khan",
    role: "Entrepreneur",
    review:
      "Highly recommended! Built my full-stack app perfectly with great performance.",
    rating: 4,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 px-4 md:px-10 lg:px-20 bg-white dark:bg-slate-950 text-slate-900 dark:text-white relative overflow-hidden transition-colors duration-500">
      {/* BG Glow (only visible in dark) */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full "></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full "></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold">
            What Clients <span className="text-cyan-500">Say</span>
          </h2>

          <p className="text-slate-600 dark:text-gray-400 mt-4">
            Real feedback from people I’ve worked with
          </p>
        </motion.div>

        {/* CARDS */}
        <div className="mt-16 grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="relative p-6 rounded-2xl 
              border border-slate-200 dark:border-white/10 
              bg-slate-100 dark:bg-white/5 
              backdrop-blur-xl 
              hover:bg-slate-200 dark:hover:bg-white/10 
              transition"
            >
              {/* Gradient Glow */}
              <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-cyan-500 to-purple-500 opacity-0 hover:opacity-20 blur-xl transition"></div>

              {/* Stars */}
              <div className="flex gap-1 text-yellow-400 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              {/* Review */}
              <p className="text-slate-600 dark:text-gray-300 text-sm leading-relaxed">
                "{t.review}"
              </p>

              {/* User */}
              <div className="mt-6 flex items-center gap-3">
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-linear-to-r from-cyan-400 to-blue-500 flex items-center justify-center font-bold text-white">
                  {t.name.charAt(0)}
                </div>

                <div>
                  <h4 className="text-sm font-semibold">{t.name}</h4>
                  <p className="text-xs text-slate-500 dark:text-gray-400">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
