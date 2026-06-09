import { GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="formation" className="bg-surface/50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-2 font-heading text-sm text-accent">04. Formation</h2>
        <h3 className="mb-12 text-3xl font-bold sm:text-4xl">Éducation</h3>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {education.map((edu) => (
            <div
              key={`${edu.school}-${edu.period}`}
              className="glass group rounded-xl p-6 transition-all hover:border-accent/30"
            >
              <GraduationCap
                className="mb-4 text-accent transition-transform group-hover:scale-110"
                size={28}
              />
              <h4 className="mb-1 font-semibold">{edu.degree}</h4>
              <p className="mb-1 text-sm text-gold">{edu.school}</p>
              <p className="mb-2 text-sm text-muted">{edu.location}</p>
              <span className="font-heading text-sm text-muted">{edu.period}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
