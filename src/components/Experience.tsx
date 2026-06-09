import { Briefcase } from "lucide-react";
import { experiences } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-2 font-heading text-sm text-accent">03. Expérience</h2>
        <h3 className="mb-12 text-3xl font-bold sm:text-4xl">Parcours professionnel</h3>

        <div className="relative space-y-8">
          {experiences.map((exp) => (
            <div key={`${exp.company}-${exp.period}`} className="relative pl-8 timeline-line">
              <div className="absolute left-0 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-background">
                {exp.current && (
                  <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
                )}
              </div>

              <div className="glass rounded-xl p-6 transition-all hover:border-accent/30">
                <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Briefcase size={18} className="text-accent" />
                    <h4 className="font-semibold">{exp.role}</h4>
                    {exp.current && (
                      <span className="rounded-full bg-accent/20 px-2 py-0.5 font-heading text-xs text-accent">
                        En cours
                      </span>
                    )}
                  </div>
                  <span className="font-heading text-xs text-muted">{exp.period}</span>
                </div>
                <p className="mb-1 text-sm font-medium text-gold">{exp.company}</p>
                <p className="mb-2 text-sm text-muted">{exp.location}</p>
                <p className="text-[15px] leading-relaxed text-muted">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
