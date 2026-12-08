"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const NAV_ITEMS = [
  { href: "#achievements", label: "01. Impact" },
  { href: "#projects", label: "02. Systems" },
  { href: "#experience", label: "03. Background" },
  { href: "#skills", label: "04. Stack" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-[#222228] bg-[#0a0a0c]/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 font-mono text-xs tracking-widest uppercase text-[#f4f4f0]">
          <span className="w-2 h-2 rounded-full bg-[#e5a93c]" />
          <span>Rohit Sarwadikar</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 font-mono text-xs tracking-wider uppercase text-[#9898a3]">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-[#f4f4f0] transition-colors">
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="px-3.5 py-1.5 rounded border border-[#e5a93c]/50 text-[#e5a93c] hover:bg-[#e5a93c] hover:text-[#0a0a0c] transition-colors"
          >
            Contact
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 rounded text-[#9898a3] hover:text-[#f4f4f0] hover:bg-[#16161b] focus:outline-none"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#222228] bg-[#0a0a0c] px-5 py-4 space-y-3 font-mono text-xs uppercase tracking-wider">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-1.5 text-[#9898a3] hover:text-[#f4f4f0]"
            >
              {item.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="block py-1.5 text-[#e5a93c]">
            Contact
          </a>
        </div>
      )}
    </header>
  );
}
