import { skills } from "@/data/portfolio";

const categories = [
  { key: "frontend" as const, label: "Frontend", color: "text-accent" },
  { key: "backend" as const, label: "Backend", color: "text-gold" },
  { key: "python" as const, label: "Python", color: "text-accent" },
  { key: "mobile" as const, label: "Mobile", color: "text-gold" },
  { key: "blockchain" as const, label: "Blockchain", color: "text-accent" },
];

export default function Skills() {
  return (
    <section id="competences" className="bg-surface/50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-2 font-heading text-sm text-accent">02. Compétences</h2>
        <h3 className="mb-12 text-3xl font-bold sm:text-4xl">Stack technique</h3>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(({ key, label, color }) => (
            <div key={key} className="glass rounded-xl p-6">
              <h4 className={`mb-4 font-heading text-sm font-semibold ${color}`}>
                {label}
              </h4>
              <div className="flex flex-wrap gap-2">
                {skills[key].map((skill) => (
                  <span
                    key={skill}
                    className="skill-tag rounded-full border border-border bg-background px-4 py-1.5 font-heading text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
