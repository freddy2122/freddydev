"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { projects, type Project } from "@/data/portfolio";
import ProjectModal from "@/components/ProjectModal";
import VectorDecor from "@/components/VectorDecor";

function ProjectImage({
  title,
  image,
  imageType,
}: {
  title: string;
  image: string;
  imageType: "logo" | "cover";
}) {
  if (imageType === "logo") {
    return (
      <div className="relative flex h-44 items-center justify-center overflow-hidden border-b border-border bg-background p-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={`Logo ${title}`}
          className="max-h-full max-w-[65%] object-contain"
        />
      </div>
    );
  }

  return (
    <div className="relative h-44 overflow-hidden border-b border-border bg-surface">
      <Image
        src={image}
        alt={`Aperçu du projet ${title}`}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projets" className="relative px-6 py-24">
      <VectorDecor variant="section" />

      <div className="relative mx-auto max-w-6xl">
        <h2 className="mb-2 font-heading text-sm font-medium text-accent">05. Projets</h2>
        <h3 className="mb-4 text-3xl font-bold sm:text-4xl">Réalisations</h3>
        <p className="mb-12 max-w-2xl text-base leading-relaxed text-muted">
          Cliquez sur un projet pour voir le détail de mes contributions.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.url}
              onClick={() => setSelected(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected(project);
                }
              }}
              role="button"
              tabIndex={0}
              className="glass group flex cursor-pointer flex-col overflow-hidden rounded-xl transition-all hover:-translate-y-1 hover:border-night/20 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-night"
            >
              <ProjectImage
                title={project.title}
                image={project.image}
                imageType={project.imageType ?? "cover"}
              />

              <div className="flex flex-1 flex-col p-6">
                <h4 className="mb-2 text-lg font-bold">{project.title}</h4>
                <p className="mb-4 flex-1 text-[15px] leading-relaxed text-muted line-clamp-3">
                  {project.description}
                </p>

                <div className="mb-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-background px-3 py-1 font-heading text-xs text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="btn-primary inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                >
                  <ExternalLink size={16} />
                  Visiter le site
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
