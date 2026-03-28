// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaUser } from "react-icons/fa";
import { HiOutlineRocketLaunch } from "react-icons/hi2";
import { toast } from "react-toastify";

const Contact = () => {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    console.log(data);

    // fake submit (demo)
    toast.success("Message sent successfully 🚀");

    reset();
  };

  return (
    <section id="contact" className="py-24 md:py-44 px-4 md:px-10 lg:px-20 text-white relative overflow-hidden bg-linear-to-br from-[#020617] via-[#0a0f2c] to-[#020617]">
      {/* Animated Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/20 blur-3xl rounded-full animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/20 blur-3xl rounded-full animate-pulse"></div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold">
            Let’s <span className="text-cyan-400">Connect</span>
          </h2>

          <p className="mt-6 text-gray-400">
            Got an idea? Let’s turn it into reality. I’m open to freelance,
            collaborations, or full-time opportunities.
          </p>

          <div className="mt-8 space-y-6 text-sm md:text-base">
            <div className="flex gap-4 items-center">
              <FaUser className="text-cyan-400" />
              LM Lumio
            </div>

            <div className="flex gap-4 items-center">
              <FaPhoneAlt className="text-cyan-400" />
              01*********
            </div>

            <div className="flex gap-4 items-center">
              <FaEnvelope className="text-cyan-400" />
              lumio@gmail.com
            </div>

            <div className="flex gap-4 items-center">
              <FaMapMarkerAlt className="text-cyan-400" />
              United Kingdom
            </div>
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="p-6 md:p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <input
              {...register("name", { required: true })}
              placeholder="Your Name"
              className="w-full p-3 bg-[#020617] border border-gray-700 rounded-lg focus:border-cyan-400 outline-none"
            />

            <input
              {...register("email", { required: true })}
              placeholder="Your Email"
              className="w-full p-3 bg-[#020617] border border-gray-700 rounded-lg focus:border-cyan-400 outline-none"
            />

            <textarea
              {...register("message", { required: true })}
              placeholder="Your Message"
              rows="4"
              className="w-full p-3 bg-[#020617] border border-gray-700 rounded-lg focus:border-cyan-400 outline-none"
            />

            <button className="w-full py-3 rounded-lg bg-linear-to-r from-cyan-500 to-blue-500 hover:scale-[1.02] transition flex items-center gap-2 justify-center">Send Message <HiOutlineRocketLaunch className="text-purple-600 text-xl" /></button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
