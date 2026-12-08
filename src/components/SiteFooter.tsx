import { ContactForm } from "@/components/ContactForm";
import { ScrollTopLink } from "@/components/ScrollTopLink";
import { homeContent } from "@/content/home";
import { sectionIds } from "@/content/navigation";
import { profile, socialLinks } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="site-footer" id={sectionIds.contact}>
      <a className="site-footer__email" href={`mailto:${profile.email}`}>
        {profile.email}
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      </a>
      <div className="site-footer__lead">
        <h2>
          {homeContent.footer.headline[0]}
          <br />
          {homeContent.footer.headline[1]}
        </h2>
        <p className="site-footer__label">{homeContent.footer.kicker}</p>
        <p className="site-footer__availability">
          {homeContent.footer.availability}
        </p>
      </div>

      <div className="site-footer__form">
        <ContactForm />
      </div>

      <div className="site-footer__base">
        <p className="site-footer__address">{profile.location}</p>
        <nav aria-label="Social links">
          {socialLinks.map((link) => (
            <a
              href={link.href}
              key={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
          {profile.resumePath ? (
            <a href={profile.resumePath}>Résumé</a>
          ) : null}
        </nav>
        <p className="site-footer__note">
          <ScrollTopLink href="/acknowledgements">Acknowledgements</ScrollTopLink>
        </p>
      </div>
    </footer>
  );
}
