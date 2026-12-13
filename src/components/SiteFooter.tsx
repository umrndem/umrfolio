import { ContactForm } from "@/components/ContactForm";
import { RollingText } from "@/components/RollingText";
import { SocialProfileLink } from "@/components/SocialProfileLink";
import { ScrollTopLink } from "@/components/ScrollTopLink";
import { homeContent } from "@/content/home";
import { sectionIds } from "@/content/navigation";
import { profile, socialLinks } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="site-footer" id={sectionIds.contact} aria-labelledby="contact-title">
      <div className="site-footer__lead">
        <p className="site-footer__label kicker">{homeContent.footer.kicker}</p>
        <h2 id="contact-title">
          {homeContent.footer.headline[0]} <span>{homeContent.footer.headline[1]}</span>
        </h2>
        <p className="site-footer__availability">{homeContent.footer.availability}</p>
      </div>

      <div className="site-footer__form">
        <ContactForm />
      </div>

      <a className="site-footer__email" href={`mailto:${profile.email}`} aria-label={profile.email}>
        <RollingText text={profile.email} />
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 21 21 3M3 3h18v18" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      </a>

      <div className="site-footer__base">
        <p className="site-footer__address">{profile.location}</p>
        <nav aria-label="Social links">
          {socialLinks.map((link) => (
            <SocialProfileLink key={link.href} {...link} />
          ))}
          {profile.resumePath ? <a href={profile.resumePath}>Résumé</a> : null}
        </nav>
        <p className="site-footer__note">
          <ScrollTopLink href="/acknowledgements">Acknowledgements</ScrollTopLink>
        </p>
      </div>
    </footer>
  );
}
