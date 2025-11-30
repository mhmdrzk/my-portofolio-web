"use client";

import { motion } from "framer-motion";
import { IoMdDownload } from "react-icons/io";
import { MdEmail } from "react-icons/md";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-16 bg-[#0F0F0F] text-white">
      <motion.img
        src="avatar.jpg"
        alt="Profile"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="w-64 h-64 rounded-full object-cover mb-8 md:mb-0 md:mr-12"
      />

      <motion.div
        className="text-center md:text-left max-w-xl"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4 text-white">
          Turning Vision <br /> Into Reality.
        </h1>
        <p className="text-lg mb-6 text-gray-300">
          Graduated Full-Stack Web Developer bootcamp program from harisenin.com
          for deepening skills in Web Developer. Explore my latest projects,
          showcasing my expertise in web development.
        </p>
        <div className="flex justify-center md:justify-start gap-4">
          <a
            href="https://drive.google.com/drive/folders/1SR0MEiuTAPW3mbWGyjZr4PYL_Q7tM6y6?usp=drive_link"
            download
            className="bg-black text-white px-6 py-3 rounded-md flex items-center gap-2 hover:bg-gray-800 transition"
          >
            <span>CV</span>
            <IoMdDownload className="text-lg" />
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=mhmdrzk2708@gmail.com"
            download
            className="bg-black text-white px-6 py-3 rounded-md flex items-center gap-2 hover:bg-gray-800 transition"
          >
            <span>Contact me</span>
            <MdEmail className="text-lg" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
