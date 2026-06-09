import { profile } from "@/data/portfolio";
import SocialLinks from "@/components/SocialLinks";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="font-heading text-sm text-muted">
          © {year} {profile.fullName}
        </p>
        <SocialLinks size="sm" />
      </div>
    </footer>
  );
}
