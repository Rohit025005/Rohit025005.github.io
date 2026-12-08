const GROUPS = [
  {
    title: "Languages",
    items: ["Python", "Java", "TypeScript", "JavaScript", "C++"],
  },
  {
    title: "Backend & Web",
    items: ["FastAPI", "Node.js / Express", "Spring Boot", "React / Next.js"],
  },
  {
    title: "Data & Infra",
    items: ["PostgreSQL / MySQL", "MongoDB / SQLite", "Firebase", "Docker"],
  },
  {
    title: "AI & Systems",
    items: ["Agentic AI / RAG", "MITRE ATT&CK / Sigma", "Distributed Storage", "HTTP Reverse Proxies"],
  },
] as const;

export default function Skills() {
  return (
    <section id="skills" className="py-20 max-w-6xl mx-auto px-5 sm:px-8">
      <div className="mb-12">
        <span className="font-mono text-xs uppercase tracking-widest text-[#e5a93c]">04 // Capabilities</span>
        <h2 className="font-serif text-3xl sm:text-5xl text-[#f4f4f0] mt-2">Technical Matrix</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 border border-[#222228] divide-y sm:divide-y-0 sm:divide-x divide-[#222228] bg-[#111114]/60">
        {GROUPS.map((group) => (
          <div key={group.title} className="p-6 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#e5a93c]">{group.title}</h3>
            <ul className="space-y-2 text-sm text-[#f4f4f0] font-mono">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
