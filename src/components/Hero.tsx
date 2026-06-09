import { ArrowDown, Download, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import VectorDecor from "@/components/VectorDecor";

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20"
    >
      <VectorDecor variant="hero" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p
          className="mb-4 text-base text-muted animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          Développeur web, mobile & blockchain
        </p>

        <h1
          className="mb-3 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          {profile.firstName}{" "}
          <span className="text-night">{profile.lastName}</span>
        </h1>

        <p
          className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted sm:text-xl animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          {profile.title}
        </p>

        <p
          className="mt-3 text-base text-muted animate-fade-up"
          style={{ animationDelay: "0.35s" }}
        >
          {profile.location}
        </p>

        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          <a
            href="#contact"
            className="btn-primary inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold"
          >
            <Mail size={18} />
            Me contacter
          </a>
          <a
            href={profile.cvPath}
            download
            className="btn-outline inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold"
          >
            <Download size={18} />
            Mon CV
          </a>
        </div>

        <a
          href="#apropos"
          className="mt-16 inline-block animate-float text-muted transition-colors hover:text-night"
          aria-label="Défiler vers le bas"
        >
          <ArrowDown size={24} />
        </a>
      </div>
    </section>
  );
}
