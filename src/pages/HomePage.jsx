import React from "react";
import ToothIcon from "../components/icons/ToothIcon";
import SmileIcon from "../components/icons/SmileIcon";
import DoctorIcon from "../components/icons/DoctorIcon";
import CalendarIcon from "../components/icons/CalendarIcon";
import PhoneIcon from "../components/icons/PhoneIcon";
import StethoscopeIcon from "../components/icons/StethoscopeIcon";
import MailIcon from "../components/icons/MailIcon"; 
import { motion } from "framer-motion";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const HomePage = () => {
    <style>
  {`
    @keyframes blob {
      0%, 100% { transform: translate(0px, 0px) scale(1); }
      33% { transform: translate(30px, -50px) scale(1.1); }
      66% { transform: translate(-20px, 20px) scale(0.9); }
    }
    .animate-blob {
      animation: blob 8s infinite;
    }
    .animation-delay-2000 {
      animation-delay: 2s;
    }
  `}
</style>
  return (
    <div className="bg-[#F9FAFB] text-gray-800">
    

{/* import { motion } from "framer-motion"; */}

{/* Hero Section v2 */}
<section className="relative min-h-screen flex flex-col items-center justify-center text-center px-8 lg:px-20 py-20 bg-gradient-to-br from-teal-50 via-white to-emerald-50 overflow-hidden">

  {/* Animated Background Blobs */}
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 0.6, scale: 1 }}
    transition={{ duration: 2, repeat: Infinity, repeatType: "mirror" }}
    className="absolute top-10 left-10 w-72 h-72 bg-teal-200 rounded-full blur-[120px]"
  />
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 0.6, scale: 1 }}
    transition={{ duration: 2, delay: 1, repeat: Infinity, repeatType: "mirror" }}
    className="absolute bottom-10 right-10 w-80 h-80 bg-emerald-200 rounded-full blur-[140px]"
  />

  {/* Hero Content */}
  <div className="relative z-10 max-w-3xl">
    <motion.h1
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-snug"
    >
      Your Smile, Our <span className="text-teal-600">Priority</span>
    </motion.h1>

    <motion.p
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.3 }}
      className="mt-6 text-lg md:text-xl text-gray-600"
    >
      Get world-class dental care with painless treatments, modern technology,
      and expert doctors. Book your consultation today.
    </motion.p>

    {/* CTA Buttons */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.6, duration: 1 }}
      className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
    >
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="px-8 py-4 rounded-xl bg-teal-600 text-white font-semibold shadow-lg hover:bg-teal-700 transition"
      >
        Book Appointment
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="px-8 py-4 rounded-xl bg-white border border-gray-200 text-gray-200 font-semibold shadow hover:shadow-md transition"
      >
        Call Us
      </motion.button>
    </motion.div>
  </div>

  {/* Floating Dentist Illustration */}
  <motion.div
    initial={{ scale: 0.8, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 1, delay: 0.5 }}
    className="relative mt-12 lg:mt-16"
  >
    <img
      src="https://i.pinimg.com/474x/c6/12/ac/c612ac447dff18c445897fb2130cc3fa.jpg"
      alt="Dentist Illustration"
      className="w-72 lg:w-[420px] drop-shadow-2xl"
    />
    {/* Floating Badge */}
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 1 }}
      className="absolute -top-6 -right-6 bg-white shadow-lg rounded-2xl px-5 py-3 flex items-center gap-3"
    >
      <img
        src="https://cdn-icons-png.flaticon.com/512/3774/3774299.png"
        alt="tooth"
        className="w-8"
      />
      <p className="text-gray-800 font-medium">Trusted by 10k+ patients</p>
    </motion.div>
  </motion.div>
</section>


     {/* Services Section */}
<section className="relative py-24 px-8 lg:px-28 bg-gradient-to-br from-white via-teal-50 to-emerald-50 overflow-hidden">
  {/* Decorative Glow */}
  <div className="absolute -top-20 -left-20 w-96 h-96 bg-teal-200/30 blur-[160px] rounded-full"></div>
  <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200/40 blur-[160px] rounded-full"></div>

  <motion.h2
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
    className="text-3xl md:text-4xl font-extrabold text-center mb-16 text-gray-900"
  >
    Our Dental <span className="text-teal-600">Services</span>
  </motion.h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative z-10">
    {[
      {
        icon: <ToothIcon size={55} color="#14b8a6" />,
        title: "General Dentistry",
        desc: "Comprehensive care to keep your teeth strong and healthy.",
      },
      {
        icon: <SmileIcon size={55} color="#14b8a6" />,
        title: "Cosmetic Dentistry",
        desc: "Enhance your smile with whitening, veneers, and more.",
      },
      {
        icon: <StethoscopeIcon size={55} color="#14b8a6" />,
        title: "Dental Checkups",
        desc: "Regular checkups to maintain lifelong dental health.",
      },
    ].map((service, idx) => (
      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: idx * 0.2 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.05, y: -6 }}
        className="group bg-white/70 backdrop-blur-lg rounded-2xl shadow-md p-10 text-center border border-gray-100 hover:shadow-2xl transition cursor-pointer"
      >
        <motion.div
          whileHover={{ rotate: 10, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="flex justify-center mb-5"
        >
          <div className="w-20 h-20 flex items-center justify-center bg-teal-100 rounded-2xl group-hover:bg-teal-200 transition">
            {service.icon}
          </div>
        </motion.div>
        <h3 className="text-xl font-semibold text-gray-800">{service.title}</h3>
        <p className="mt-3 text-gray-600">{service.desc}</p>
      </motion.div>
    ))}
  </div>
</section>
    {/* About */}
<section className="relative py-28 px-8 lg:px-28 bg-gradient-to-br from-white via-teal-50 to-emerald-50 overflow-hidden">
  {/* Decorative Glow */}
  <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-200/40 blur-[180px] rounded-full"></div>
  <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-200/40 blur-[180px] rounded-full"></div>

  <div className="relative flex flex-col lg:flex-row items-center gap-20 z-10">
    {/* Image Side */}
    <motion.div
      initial={{ opacity: 0, x: -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="lg:w-1/2 flex justify-center"
    >
      <div className="relative">
        {/* Glow Effect */}
        <div className="absolute -top-6 -left-6 w-40 h-40 bg-teal-200/40 rounded-full blur-3xl"></div>
        <img
          src="https://cdn-icons-png.flaticon.com/512/3774/3774299.png"
          alt="Dentist"
          className="w-full max-w-md mx-auto relative drop-shadow-2xl"
        />
      </div>
    </motion.div>

    {/* Content Side */}
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      viewport={{ once: true }}
      className="lg:w-1/2"
    >
      <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
        About{" "}
        <span className="bg-gradient-to-r from-teal-500 to-emerald-500 bg-clip-text text-transparent">
          Our Clinic
        </span>
      </h2>
      <p className="text-gray-600 mb-8 leading-relaxed text-lg">
        At <span className="font-semibold text-teal-600">DentalCare</span>, we
        combine cutting-edge technology with compassionate service. Our
        experienced team ensures a painless, stress-free, and comfortable
        dental experience for every patient.
      </p>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-10 py-4 rounded-xl shadow-lg hover:shadow-2xl transition"
      >
        Learn More
      </motion.button>
    </motion.div>
  </div>
</section>


   <section className="relative py-20 px-8 lg:px-28 overflow-hidden bg-gradient-to-b from-white via-teal-50 to-emerald-50 text-center">
  {/* Floating glow blobs */}
  <div className="absolute top-0 left-1/4 w-72 h-72 bg-teal-300/30 rounded-full filter blur-3xl animate-blob"></div>
  <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-emerald-300/30 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>

  <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-10">
    {/* Image with glow + drop shadow, slide in from left */}
    {/* <motion.div 
      initial={{ x: -100, opacity: 0 }} 
      animate={{ x: 0, opacity: 1 }} 
      transition={{ duration: 1 }}
      className="max-w-md rounded-xl shadow-2xl overflow-hidden"
    >
      <img 
       src="https://i.pinimg.com/474x/c6/12/ac/c612ac447dff18c445897fb2130cc3fa.jpg"
        className="rounded-xl shadow-lg shadow-teal-200/50"
      />
    </motion.div> */}

    {/* Text content, slide in from right */}
    <motion.div 
      initial={{ x: 100, opacity: 0 }} 
      animate={{ x: 0, opacity: 1 }} 
      transition={{ duration: 1 }}
      className="max-w-xl"
    >
      <CalendarIcon size={65} color="#10B981" className="mx-auto mb-6" />

      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Schedule Your <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-emerald-400">Appointment Today</span>
      </h2>

      <p className="mb-10 text-lg text-gray-700">
        Don’t wait until it hurts — get your dental checkup now!
      </p>

      <button className="bg-gradient-to-r from-teal-400 to-emerald-400 text-white px-10 py-4 rounded-xl font-semibold shadow-lg transform transition-transform hover:scale-105 hover:shadow-2xl">
        Book Now
      </button>
    </motion.div>
  </div>
</section>

{/* Contact Variant 2 - Modern Gradient + Glow Blobs */}
<section className="relative py-24 px-8 lg:px-28 overflow-hidden bg-gradient-to-b from-white via-teal-50 to-emerald-50">
  {/* Floating glow blobs */}
  <div className="absolute top-0 left-1/4 w-72 h-72 bg-teal-300/30 rounded-full filter blur-3xl animate-blob"></div>
  <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-emerald-300/30 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>

  <motion.h2 
    initial={{ opacity: 0, y: -30 }} 
    whileInView={{ opacity: 1, y: 0 }} 
    transition={{ duration: 1 }}
    className="text-3xl md:text-4xl font-bold text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-emerald-400"
  >
    Get In Touch
  </motion.h2>

  <div className="flex flex-col lg:flex-row gap-12 items-center justify-between relative z-10">
    {/* Info card */}
<motion.div 
  initial={{ x: -100, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  transition={{ duration: 1 }}
  className="flex-1 space-y-6 bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-2xl"
>
  <h3 className="text-xl font-semibold mb-2">Address</h3>
  <p className="text-gray-700">123 Smile Street, Dental City, State, 456789</p>

  <h3 className="text-xl font-semibold mt-6 mb-2">Phone</h3>
  <div className="flex items-center gap-3 text-gray-700">
    <PhoneIcon size={22} color="#14b8a6" />
    <span>+91 98765 43210</span>
  </div>

  <h3 className="text-xl font-semibold mt-6 mb-2">Email</h3>
  <div className="flex items-center gap-3 text-gray-700">
    <MailIcon size={22} color="#14b8a6" />
    <span>contact@smiledental.com</span>
  </div>

  <h3 className="text-xl font-semibold mt-6 mb-2">Working Hours</h3>
  <p className="text-gray-700">Mon - Fri: 9:00 AM - 6:00 PM</p>
  <p className="text-gray-700">Sat: 10:00 AM - 4:00 PM</p>

  <h3 className="text-xl font-semibold mt-6 mb-2">Follow Us</h3>
  <div className="flex items-center gap-4 text-gray-700">
    <p href="https://facebook.com" target="_blank" className="hover:text-teal-500 transition">
      <FaFacebookF size={22} />
    </p>
    <p href="https://instagram.com" target="_blank" className="hover:text-teal-500 transition">
      <FaInstagram size={22} />
    </p>
    <p href="https://twitter.com" target="_blank" className="hover:text-teal-500 transition">
      <FaTwitter size={22} />
    </p>
  </div>
</motion.div>

    {/* Form card */}
    <motion.form 
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      className="flex-1 bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-2xl space-y-4"
    >
      <input
        type="text"
        placeholder="Your Name"
        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:outline-none"
      />
      <input
        type="email"
        placeholder="Your Email"
        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:outline-none"
      />
      <textarea
        rows="4"
        placeholder="Your Message"
        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:outline-none"
      ></textarea>
      <button
        type="submit"
        className="w-full bg-gradient-to-r from-teal-400 to-emerald-400 text-white py-3 rounded-xl font-semibold shadow-lg transform transition-transform hover:scale-105 hover:shadow-2xl"
      >
        Send Message
      </button>
    </motion.form>
  </div>

  {/* Tailwind animation for blobs */}
  <style>
    {`
      @keyframes blob {
        0%,100% { transform: translate(0px,0px) scale(1); }
        33% { transform: translate(30px,-50px) scale(1.1); }
        66% { transform: translate(-20px,20px) scale(0.9); }
      }
      .animate-blob { animation: blob 8s infinite; }
      .animation-delay-2000 { animation-delay: 2s; }
    `}
  </style>
</section>
    </div>
  );
};

export default HomePage;
