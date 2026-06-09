"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { projects, PROJECTS_PER_PAGE, type Project } from "@/data/portfolio";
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
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(projects.length / PROJECTS_PER_PAGE);
  const start = page * PROJECTS_PER_PAGE;
  const visibleProjects = projects.slice(start, start + PROJECTS_PER_PAGE);

  const goToPage = (nextPage: number) => {
    setSelected(null);
    setPage(nextPage);
    document.getElementById("projets")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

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
          {visibleProjects.map((project) => (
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

        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => goToPage(page - 1)}
              disabled={page === 0}
              aria-label="Page précédente"
              className="btn-outline inline-flex h-10 w-10 items-center justify-center rounded-full disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goToPage(i)}
                  aria-label={`Page ${i + 1}`}
                  aria-current={page === i ? "page" : undefined}
                  className={`h-2.5 rounded-full transition-all ${
                    page === i ? "w-8 bg-night" : "w-2.5 bg-border hover:bg-muted"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goToPage(page + 1)}
              disabled={page === totalPages - 1}
              aria-label="Page suivante"
              className="btn-outline inline-flex h-10 w-10 items-center justify-center rounded-full disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
