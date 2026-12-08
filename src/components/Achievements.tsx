import { Award, GitBranch, GraduationCap, Trophy } from "lucide-react";

const ITEMS = [
  {
    label: "HACKATHON",
    icon: Trophy,
    value: "#395",
    valueSuffix: "/ 1,983",
    title: "HackerRank AI Orchestrate",
    description:
      "Top 20% globally in 24-hour AI Orchestrate hackathon for building an autonomous WhatsApp Message Notification Router.",
  },
  {
    label: "CERTIFICATION",
    icon: Award,
    value: "Oracle",
    title: "Agentic AI Certified",
    description:
      "Verified expertise in tool-calling agents, multi-step orchestration, and RAG-grounded LLM architectures.",
  },
  {
    label: "ACADEMICS",
    icon: GraduationCap,
    value: "8.52",
    valueSuffix: "CGPA",
    title: "B.E. Computer Engineering",
    description:
      "SKNCOE, Savitribai Phule Pune University (2023–2027), maintaining consistent standing through Semester 7.",
  },
  {
    label: "OPEN SOURCE",
    icon: GitBranch,
    value: "17+",
    valueSuffix: "Repos",
    title: "Systems & AI Tooling",
    description:
      "Public repositories in Python, Java, and TypeScript spanning distributed storage, HTTP proxies, and CTI agents.",
  },
] as const;

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 max-w-6xl mx-auto px-5 sm:px-8 border-b border-[#222228]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#e5a93c]">01 // Credentials &amp; Impact</span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#f4f4f0] mt-2">Verified Milestones</h2>
        </div>
        <p className="text-sm text-[#9898a3] max-w-sm">
          Competitive engineering benchmarks, industry certifications, and academic rigor.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 border border-[#222228] divide-y sm:divide-y-0 sm:divide-x divide-[#222228] bg-[#111114]/60">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="p-6 space-y-3">
              <div className="flex items-center justify-between font-mono text-xs text-[#e5a93c]">
                <span>{item.label}</span>
                <Icon className="w-4 h-4" />
              </div>
              <div className="font-serif text-4xl text-[#f4f4f0]">
                {item.value}{" "}
                {"valueSuffix" in item && item.valueSuffix ? (
                  <span className="text-xl text-[#9898a3]">{item.valueSuffix}</span>
                ) : null}
              </div>
              <h3 className="text-sm font-semibold text-[#f4f4f0]">{item.title}</h3>
              <p className="text-xs text-[#9898a3] leading-relaxed">{item.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
