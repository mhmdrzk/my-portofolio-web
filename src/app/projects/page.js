"use client";

import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Movie App",
    description:
      "Movie App is a movie management application built with Next.js, TailwindCSS, and REST API. It allows users to add, edit, and remove movies from their list with a responsive and modern interface.",
    github: "https://github.com/mhmdrzk/Mission-Advanced-BE",
  },
  {
    title: "Portfolio Website",
    description:
      "Portfolio Website is a personal website built with Next.js and TailwindCSS. It showcases your skills, projects, and experience with a sleek, responsive design, providing a seamless user experience for visitors.",
    github: "https://github.com/mhmdrzk/my-portofolio-web.git",
  },
];

export default function ProjectPage() {
  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-10 text-center">My Projects</h1>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="flex flex-col border border-[#121212] rounded-2xl p-6 shadow hover:shadow-lg transition-shadow bg-[#252525] h-full"
            >
              <h2 className="text-2xl font-semibold mb-2">{project.title}</h2>
              <p className="text-gray-300 mb-4 flex-grow">
                {project.description}
              </p>
              <div className="flex mt-auto">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white px-6 py-2 rounded bg-gray-800 hover:bg-gray-700 transition"
                >
                  <FaGithub /> GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
