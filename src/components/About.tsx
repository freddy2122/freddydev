import Image from "next/image";
import { Code2, Smartphone, Blocks } from "lucide-react";
import { profile, languages } from "@/data/portfolio";
import VectorDecor from "@/components/VectorDecor";

const pillars = [
  {
    icon: Code2,
    title: "Web",
    description: "Applications performantes avec React, Next.js, Laravel et plus.",
  },
  {
    icon: Smartphone,
    title: "Mobile",
    description: "Apps cross-platform avec Flutter et React Native.",
  },
  {
    icon: Blocks,
    title: "Blockchain",
    description: "Smart contracts, DApps et solutions décentralisées.",
  },
];

export default function About() {
  return (
    <section id="apropos" className="relative px-6 py-24">
      <VectorDecor variant="section" />

      <div className="relative mx-auto max-w-6xl">
        <h2 className="mb-2 font-heading text-sm font-medium text-accent">01. À propos</h2>
        <h3 className="mb-12 text-3xl font-bold sm:text-4xl">Qui suis-je ?</h3>

        <div className="grid items-start gap-12 lg:grid-cols-[280px_1fr]">
          <div className="relative mx-auto w-full max-w-[280px] lg:mx-0">
            <div className="overflow-hidden rounded-2xl border border-border shadow-md">
              <Image
                src={profile.photo}
                alt={profile.fullName}
                width={280}
                height={350}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
            <VectorDecor variant="dots" />
          </div>

          <div>
            <p className="text-base leading-[1.8] text-muted sm:text-lg">
              {profile.about}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {pillars.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="glass rounded-xl p-5 transition-all hover:border-night/20"
                >
                  <Icon className="mb-3 text-night" size={24} />
                  <h4 className="mb-1.5 font-semibold">{title}</h4>
                  <p className="text-sm leading-relaxed text-muted">{description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <h4 className="mb-4 font-semibold">Langues</h4>
              <div className="flex flex-wrap gap-3">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="glass rounded-lg px-4 py-2.5 text-sm"
                  >
                    <span className="font-medium text-foreground">{lang.name}</span>
                    <span className="ml-2 text-muted">— {lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
