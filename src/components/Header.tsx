import React from "react";

export default function Header():React.ReactNode {
  return (
    <header className="fixed w-full top-0 z-40 bg-linear-to-b from-[#0f1214]/60 to-transparent backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-[#111418] flex items-center justify-center text-brand font-bold">VG</div>
          <span className="font-heading text-lg">VyomGarud</span>
        </div>
        <nav className="hidden md:flex gap-6 text-sm text-slate-300">
          <a href="#about" className="hover:text-white">About</a>
          <a href="#products" className="hover:text-white">Capabilities</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>
        <a href="#contact" className="hidden md:inline-block px-4 py-2 rounded-md border border-[#2a2d30] hover:bg-amber-600">Request Demo</a>
      </div>
    </header>
  );
}