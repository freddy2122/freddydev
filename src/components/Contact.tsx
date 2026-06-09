import { Mail, Phone, MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";
import SocialLinks from "@/components/SocialLinks";

export default function Contact() {
  return (
    <section id="contact" className="bg-surface/50 px-6 py-24">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="mb-2 font-heading text-sm text-accent">07. Contact</h2>
        <h3 className="mb-4 text-3xl font-bold sm:text-4xl">Travaillons ensemble</h3>
        <p className="mx-auto mb-12 max-w-xl text-base leading-relaxed text-muted">
          Vous avez un projet web, mobile ou blockchain ? N&apos;hésitez pas à me contacter.
        </p>

        <div className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-3">
          <a
            href={`mailto:${profile.email}`}
            className="glass group flex flex-col items-center gap-3 rounded-xl p-6 transition-all hover:border-accent/50"
          >
            <Mail className="text-accent transition-transform group-hover:scale-110" size={28} />
            <span className="text-sm font-medium">Email</span>
            <span className="text-sm text-muted break-all">{profile.email}</span>
          </a>

          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="glass group flex flex-col items-center gap-3 rounded-xl p-6 transition-all hover:border-accent/50"
          >
            <Phone className="text-accent transition-transform group-hover:scale-110" size={28} />
            <span className="text-sm font-medium">Téléphone</span>
            <span className="text-sm text-muted">{profile.phone}</span>
          </a>

          <div className="glass flex flex-col items-center gap-3 rounded-xl p-6">
            <MapPin className="text-accent" size={28} />
            <span className="text-sm font-medium">Localisation</span>
            <span className="text-sm text-muted">{profile.location}</span>
          </div>
        </div>

        <div className="mt-12">
          <p className="mb-4 text-sm font-medium text-foreground">Réseaux sociaux</p>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
