import { Download, ExternalLink } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function CVSection() {
  return (
    <section id="cv" className="bg-surface/50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-2 font-heading text-sm font-medium text-accent">06. CV</h2>
        <h3 className="mb-4 text-3xl font-bold sm:text-4xl">Mon curriculum vitae</h3>
        <p className="mb-8 max-w-xl text-base leading-relaxed text-muted">
          Téléchargez ou consultez mon CV complet au format PDF.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href={profile.cvPath}
            download
            className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
          >
            <Download size={18} />
            Télécharger le PDF
          </a>
          <a
            href={profile.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
          >
            <ExternalLink size={18} />
            Ouvrir dans un nouvel onglet
          </a>
        </div>
      </div>
    </section>
  );
}
