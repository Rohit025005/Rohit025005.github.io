const ITEMS = [
  {
    period: "Industry Internship",
    title: "Front End Developer Intern",
    org: "Usability Designs",
    description:
      "Built production web interfaces and integrated real-time backend data flows using React, Next.js, TypeScript, and Firebase.",
  },
  {
    period: "Oct 2024 – Oct 2025",
    title: "Cloud Computing Member",
    org: "GDG SKNCOE",
    description:
      "Organized and managed technical cloud computing seminars, developer workshops, and campus tech fests.",
  },
  {
    period: "2023 – 2027 • 8.52 CGPA",
    title: "B.E. Computer Engineering",
    org: "SKNCOE, SPPU",
    description:
      "Smt. Kashibai Navale College of Engineering, Pune. Core coursework in Distributed Systems, Operating Systems, Software Testing & QA, and Machine Learning.",
  },
] as const;

export default function Experience() {
  return (
    <section id="experience" className="py-20 max-w-6xl mx-auto px-5 sm:px-8 border-b border-[#222228]">
      <div className="mb-12">
        <span className="font-mono text-xs uppercase tracking-widest text-[#e5a93c]">03 // Background</span>
        <h2 className="font-serif text-3xl sm:text-5xl text-[#f4f4f0] mt-2">Experience &amp; Education</h2>
      </div>

      <div className="divide-y divide-[#222228] border-t border-b border-[#222228]">
        {ITEMS.map((item) => (
          <div key={item.title} className="py-7 grid md:grid-cols-12 gap-4 items-start">
            <div className="md:col-span-4 font-mono text-xs uppercase tracking-wider text-[#9898a3]">{item.period}</div>
            <div className="md:col-span-8 space-y-2">
              <h3 className="text-lg font-semibold text-[#f4f4f0]">
                {item.title} &mdash; <span className="text-[#e5a93c]">{item.org}</span>
              </h3>
              <p className="text-sm text-[#9898a3] leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
