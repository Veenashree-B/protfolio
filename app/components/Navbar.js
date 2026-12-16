"use client";

import { FiDownload } from "react-icons/fi";

export default function Navbar() {

  return (
    <nav className="fixed top-5 left-1/2 z-50 transform -translate-x-1/2 w-[92vw] max-w-6xl bg-white/95 border border-slate-300/70 px-6 sm:px-10 py-3 rounded-full flex items-center justify-between gap-4 text-slate-900 backdrop-blur-lg shadow-lg">
      <div className="flex flex-wrap items-center gap-4 sm:gap-6">
        <a href="#home" className="text-sm sm:text-base font-medium text-slate-800 hover:text-indigo-600 transition">Home</a>
        <a href="#skills" className="text-sm sm:text-base font-medium text-slate-800 hover:text-indigo-600 transition">Skills</a>
        <a href="#experience" className="text-sm sm:text-base font-medium text-slate-800 hover:text-indigo-600 transition">Experience</a>
        <a href="#education" className="text-sm sm:text-base font-medium text-slate-800 hover:text-indigo-600 transition">Education</a>
        <a href="#certifications" className="text-sm sm:text-base font-medium text-slate-800 hover:text-indigo-600 transition">Certifications</a>
        <a href="#projects" className="text-sm sm:text-base font-medium text-slate-800 hover:text-indigo-600 transition">Projects</a>
        <a href="#contact" className="text-sm sm:text-base font-medium text-slate-800 hover:text-indigo-600 transition">Contact</a>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <a
          href="/resume.pdf"
          className="flex items-center gap-2 rounded-full bg-violet-600/95 px-4 py-2 text-sm font-semibold text-white shadow-lg hover:bg-violet-500 transition"
        >
          <FiDownload /> Resume
        </a>
      </div>
    </nav>
  );
}