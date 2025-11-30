"use client";
import Skills from "@/components/Skills";
import { motion } from "framer-motion";

export default function about() {
  return (
    <main className="bg-[#0F0F0F] text-white min-h-screen">
      <motion.section
        className="py-20 px-6 max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true, amount: "some" }}
      >
        <h2 className="text-3xl font-semibold mb-4">About Me</h2>
        <p className="text-gray-300 leading-loose">
          I'm a Junior Full Stack Developer with a strong interest in building
          modern and user-focused web applications. I recently graduated from
          Harisenin.com Full Stack Bootcamp, where I gained hands-on experience
          in both front-end and back-end development. I work with technologies
          like HTML, CSS, JavaScript, React, and Node.js to create responsive,
          scalable, and dynamic web solutions. During my time at the bootcamp, I
          collaborated on several real-world projects that helped sharpen my
          skills and problem-solving mindset. I'm always eager to learn, explore
          new tools, and contribute to innovative tech projects. Currently, I'm
          looking for opportunities to grow professionally and work with teams
          that value clean code, creativity, and continuous improvement. Let’s
          connect and build something amazing!
        </p>
      </motion.section>

      <Skills />
    </main>
  );
}
