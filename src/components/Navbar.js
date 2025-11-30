"use client";

import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <header className="bg-[#0F0F0F] text-white py-4 px-6 shadow-md">
      <nav className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-bold text-sm">
          MRF
        </div>

        <ul className="flex gap-6 font-medium text-sm">
          <li>
            <Link
              href="/"
              className={`transition border-white ${
                pathname === "/" ? "border-b-2" : "hover:border-b-2"
              }`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className={`transition border-white ${
                pathname === "/about" ? "border-b-2" : "hover:border-b-2"
              }`}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/projects"
              className={`transition border-white ${
                pathname === "/projects" ? "border-b-2" : "hover:border-b-2"
              }`}
            >
              Projects
            </Link>
          </li>
        </ul>

        <div className="flex gap-4 text-xl items-center">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=mhmdrzk2708@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-500 cursor-pointer"
          >
            <FaEnvelope size={22} />
          </a>
          <a
            href="https://github.com/mhmdrzk"
            rel="noopener noreferrer"
            className="hover:text-pink-500"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/muhammad-rizky-fathurrahman-990a5b32a?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500"
          >
            <FaLinkedin />
          </a>
        </div>
      </nav>
    </header>
  );
}
