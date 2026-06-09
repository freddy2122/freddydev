"use client";

import { useEffect } from "react";
import { X, ExternalLink, CheckCircle2 } from "lucide-react";
import type { Project } from "@/data/portfolio";

type Props = {
  project: Project | null;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Fermer"
      />

      <div className="relative z-10 w-full max-w-lg animate-modal-in rounded-2xl border border-border bg-background shadow-2xl">
        <div className="flex items-start justify-between border-b border-border px-6 py-5">
          <div>
            <p className="mb-1 font-heading text-xs text-accent">Mes contributions</p>
            <h3 id="project-modal-title" className="text-xl font-bold">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="Fermer la fenêtre"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-6 py-5">
          <p className="mb-5 text-base leading-relaxed text-muted">
            {project.description}
          </p>

          <h4 className="mb-3 text-sm font-semibold text-foreground">
            Ce que j&apos;ai réalisé
          </h4>
          <ul className="space-y-3">
            {project.contributions.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-foreground">
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-night"
                  aria-hidden
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-3 border-t border-border px-6 py-5">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            <ExternalLink size={16} />
            Visiter le site
          </a>
          <button
            type="button"
            onClick={onClose}
            className="btn-outline rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
