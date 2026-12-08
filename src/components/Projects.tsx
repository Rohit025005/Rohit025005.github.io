"use client";

import { ExternalLink, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { FILTERS, PROJECTS, type Filter, type Project } from "@/data/projects";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section id="projects" className="py-20 max-w-6xl mx-auto px-5 sm:px-8 border-b border-[#222228]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#e5a93c]">02 // Selected Systems</span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#f4f4f0] mt-2">Engineering Architecture</h2>
        </div>

        <div className="flex flex-wrap gap-2" aria-label="Project filters">
          {FILTERS.map((filter) => {
            const active = filter === activeFilter;
            const count = filter === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === filter).length;
            const label = filter === "All" ? `All (${count})` : filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={
                  active
                    ? "px-3.5 py-1.5 rounded text-xs font-mono bg-[#e5a93c] text-[#0a0a0c] font-semibold transition-colors"
                    : "px-3.5 py-1.5 rounded text-xs font-mono bg-[#111114] text-[#9898a3] border border-[#222228] hover:text-[#f4f4f0] transition-colors"
                }
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {filtered.map((p, idx) => (
          <article key={p.id} className="hairline-card rounded p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                <span className="text-[#e5a93c]">
                  {String(idx + 1).padStart(2, "0")} // {p.category.toUpperCase()}
                </span>
                <span className="text-[#9898a3]">{p.badge}</span>
              </div>
              <h3 className="text-xl font-semibold text-[#f4f4f0] tracking-tight">{p.name}</h3>
              <p className="text-sm text-[#9898a3] leading-relaxed">{p.description}</p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap gap-2">
                {p.tags.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded bg-[#0a0a0c] border border-[#222228] text-[11px] font-mono text-[#9898a3]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[#222228]">
                <button
                  type="button"
                  onClick={() => setSelected(p)}
                  className="text-xs font-mono text-[#e5a93c] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  Inspect Architecture &rarr;
                </button>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[#9898a3] hover:text-[#f4f4f0]"
                >
                  GitHub &nearr;
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selected.name}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="bg-[#111114] border border-[#222228] rounded max-w-lg w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#e5a93c]">
                  {selected.category} • {selected.language}
                </span>
                <h3 className="font-serif text-3xl text-[#f4f4f0] mt-1">{selected.name}</h3>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelected(null)}
                className="p-1.5 rounded text-[#9898a3] hover:text-[#f4f4f0] hover:bg-[#1c1c21]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#9898a3] leading-relaxed">{selected.description}</p>
            <div className="space-y-2 text-xs text-[#f4f4f0] bg-[#0a0a0c] rounded p-4 border border-[#222228]">
              {selected.highlights.map((h) => (
                <div key={h} className="flex items-start gap-2.5">
                  <span className="text-[#e5a93c] mt-0.5">&rarr;</span>
                  <span>{h}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {selected.tags.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded bg-[#0a0a0c] border border-[#222228] text-xs font-mono text-[#9898a3]"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="pt-2 flex justify-end">
              <a
                href={selected.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#e5a93c] hover:bg-[#eab85c] text-[#0a0a0c] font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                View Repository
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
