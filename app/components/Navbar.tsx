"use client";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["About", "Projects", "Skills", "Contact"];

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-900/90 backdrop-blur border-b border-slate-800">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="font-bold text-blue-400 text-lg">bintang.dev</span>
        <div className="hidden md:flex gap-8">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-slate-300 hover:text-blue-400 transition-colors text-sm font-medium">
              {l}
            </a>
          ))}
        </div>
        <a href="#contact" className="hidden md:block bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
          Hire Me
        </a>
        <button className="md:hidden text-slate-300" onClick={() => setOpen(!open)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-4 bg-slate-900">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="text-slate-300 hover:text-blue-400 text-sm font-medium">
              {l}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
