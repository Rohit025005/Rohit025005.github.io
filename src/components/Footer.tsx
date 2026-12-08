"use client";

import { Copy, Github, Linkedin } from "lucide-react";
import { useRef, useState } from "react";

const EMAIL = "rohitsarwadikar@gmail.com";

export default function Footer() {
  const [toastVisible, setToastVisible] = useState(false);
  const timer = useRef<number | null>(null);

  const copyEmail = async () => {
    const show = () => {
      setToastVisible(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setToastVisible(false), 2400);
    };

    try {
      await navigator.clipboard.writeText(EMAIL);
      show();
    } catch {
      const el = document.createElement("textarea");
      el.value = EMAIL;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand("copy");
      } catch {
        // no-op
      }
      document.body.removeChild(el);
      show();
    }
  };

  return (
    <footer id="contact" className="py-16 border-t border-[#222228] bg-[#070709]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <h2 className="font-serif text-3xl text-[#f4f4f0]">Let&apos;s build resilient systems.</h2>
          <p className="text-sm text-[#9898a3]">
            Pune, India &bull; Open to Pune, Bengaluru, and remote engineering roles.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-[#e5a93c]/40 bg-[#e5a93c]/10 text-[#e5a93c] hover:bg-[#e5a93c] hover:text-[#0a0a0c] text-xs font-mono transition-colors cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            {EMAIL}
          </button>
          <a
            href="https://github.com/Rohit025005"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded border border-[#222228] bg-[#111114] text-[#9898a3] hover:text-[#f4f4f0] hover:border-[#9898a3]"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/rohit-sarwadikar-117234331/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded border border-[#222228] bg-[#111114] text-[#9898a3] hover:text-[#f4f4f0] hover:border-[#9898a3]"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div
        className={`fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded border border-[#e5a93c]/50 bg-[#111114] text-[#e5a93c] text-xs font-mono shadow-lg transition-opacity duration-200 ${
          toastVisible ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        role="status"
        aria-live="polite"
      >
        Copied {EMAIL}
      </div>
    </footer>
  );
}
