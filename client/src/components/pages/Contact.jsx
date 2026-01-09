import React, { useState } from "react";
import { motion } from "framer-motion";
import { MdEmail } from "react-icons/md";
import { Toaster, toast } from "react-hot-toast";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // ✅ Updated handleSubmit to use EmailJS
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const toastId = toast.loading("Sending message...");

    try {
      const serviceID =
        import.meta.env.VITE_EMAILJS_SERVICE_ID || process.env.REACT_APP_EMAILJS_SERVICE_ID;
      const templateID =
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID || process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
      const publicKey =
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY || process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
      };

      await emailjs.send(serviceID, templateID, templateParams, publicKey);

      toast.success("Message sent successfully!", { id: toastId });

      // Reset form
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("Email send error:", error);
      toast.error("Failed to send message.", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0a0f1b] text-white px-8 py-16">
      <Toaster position="top-right" reverseOrder={false} />

      {/* Floating Gradient Circles */}
      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 opacity-20 animate-bounce-slow"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 opacity-20 animate-bounce-slow delay-2000"></div>

      {/* Section Heading */}
      <motion.h2
        className="text-5xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Contact
      </motion.h2>

      <motion.div
        className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 relative z-10 flex-grow"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {/* Contact Form */}
        <motion.form
          className="flex flex-col gap-5 bg-[#1e293b] p-8 rounded-xl shadow-lg hover:shadow-amber-400 transition-all"
          onSubmit={handleSubmit}
          variants={itemVariants}
        >
          {["name", "email", "subject"].map((field, idx) => (
            <input
              key={idx}
              type={field === "email" ? "email" : "text"}
              name={field}
              placeholder={`Your ${field.charAt(0).toUpperCase() + field.slice(1)}`}
              value={formData[field]}
              onChange={handleChange}
              required={field !== "subject"}
              className="p-3 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
            />
          ))}
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
            className="p-3 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
          />
          <button
            type="submit"
            disabled={loading}
            className={`relative overflow-hidden px-6 py-3 rounded-full font-semibold text-black transition-all duration-300 
              ${
                loading
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-amber-400 via-pink-400 to-purple-500 hover:scale-105 hover:shadow-xl"
              }`}
          >
            {!loading && (
              <span className="absolute inset-0 rounded-full bg-white opacity-10 blur-lg animate-pulse"></span>
            )}
            <span className="relative z-10 flex items-center justify-center gap-2">
              {loading ? "Sending..." : "Send Message"}
            </span>
          </button>
        </motion.form>

        {/* Contact Info */}
        <motion.div
          className="relative flex flex-col gap-6 bg-[#1e293b] p-8 rounded-xl shadow-lg overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-amber-400/50 transition-all duration-300"
          variants={itemVariants}
        >
          <span className="absolute inset-0 bg-gradient-to-r from-amber-400 via-pink-400 to-purple-500 opacity-10 blur-2xl scale-110 transition-all duration-500 pointer-events-none hover:opacity-30"></span>

          <motion.h3 className="text-2xl font-semibold mb-3 relative z-10 text-amber-300">
            Contact Info
          </motion.h3>

          <motion.p className="text-gray-400 relative z-10" variants={itemVariants}>
            Feel free to get in touch. I'm open to new projects, ideas, or collaboration opportunities.
          </motion.p>

          {[
            { icon: <FaEnvelope className="text-amber-400 text-xl" />, text: "sheikhshifa@gmail.com" },
            { icon: <FaPhoneAlt className="text-amber-400 text-xl" />, text: "+91 6265672254" },
            { icon: <FaMapMarkerAlt className="text-amber-400 text-xl" />, text: "Bhopal, India" },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-3 relative z-10"
              variants={itemVariants}
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              {item.icon}
              <p>{item.text}</p>
            </motion.div>
          ))}

          <motion.div
            className="flex gap-5 mt-4 relative z-10"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
          >
            {[
              { href: "https://www.linkedin.com/in/shifa-khan-450b50271/", icon: <FaLinkedin /> },
              { href: "https://github.com/Shifak2005", icon: <FaGithub /> },
              { href: "mailto:sheikhshifa748@email.com", icon: <MdEmail /> },
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-2xl text-gray-300 hover:text-amber-400 transition"
                whileHover={{ scale: 1.3, rotate: 10, y: -2 }}
                whileTap={{ scale: 0.9 }}
                variants={itemVariants}
              >
                {social.icon}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Contact;
