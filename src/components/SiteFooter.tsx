import { ContactForm } from "@/components/ContactForm";
import { RollingText } from "@/components/RollingText";
import { SocialProfileLink } from "@/components/SocialProfileLink";
import { ScrollTopLink } from "@/components/ScrollTopLink";
import { homeContent } from "@/content/home";
import { sectionIds } from "@/content/navigation";
import { profile, socialLinks } from "@/content/profile";

function Envelope() {
  return (
    <svg
      className="site-footer__envelope"
      aria-hidden="true"
      width="192"
      height="150"
      viewBox="0 0 192 150"
      fill="none"
      stroke="var(--color-print-black)"
      strokeWidth="3"
      strokeLinejoin="round"
    >
      <g transform="rotate(-9 107 85)">
        <path
          d="M7 78h27M18 90h14M3 102h26"
          stroke="currentColor"
        />
        <path d="M39 65h128v74H39z" fill="var(--color-print-lilac)" />
        <path d="M44 59h128v74H44z" fill="var(--color-print-black)" />
        <path
          className="envelope__back"
          d="M44 59 108 14l64 45-64 45z"
          fill="var(--color-print-rose)"
        />
        <g className="envelope__paper">
          <path d="M55 31h106v81H55z" fill="var(--color-on-brand)" />
          <g strokeWidth="4">
            <path d="M66 46h47" />
            <path d="M66 55h60" />
            <path d="M66 64h36" />
          </g>
          <path
            d="M141 40v19m-9.5-9.5h19m-16-6.5 13 13m-13 0 13-13"
            stroke="var(--color-brand-fill)"
            strokeWidth="4"
          />
        </g>
        <path d="M44 59 108 104l64-45v74H44z" fill="var(--color-type-accent)" />
        <path d="M44 133l64-44 64 44z" fill="var(--color-print-rose)" />
        <path className="envelope__flap" d="M44 59h128l-64 47z" fill="var(--color-type-accent)" />
      </g>
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer" id={sectionIds.contact} aria-labelledby="contact-title">
      <div className="site-footer__lead">
        <p className="site-footer__label kicker">{homeContent.footer.kicker}</p>
        <h2 id="contact-title">
          {homeContent.footer.headline[0]} <span>{homeContent.footer.headline[1]}</span>
        </h2>
        <p className="site-footer__availability">{homeContent.footer.availability}</p>
        <Envelope />
      </div>

      <div className="site-footer__form">
        <ContactForm />
      </div>

      <div className="site-footer__base">
        <div className="site-footer__links">
          <a className="site-footer__email" href={`mailto:${profile.email}`} aria-label={profile.email}>
            <RollingText text={profile.email} />
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 21 21 3M3 3h18v18" stroke="currentColor" strokeWidth="1.7" />
            </svg>
          </a>
          <nav aria-label="Social links">
            {socialLinks.map((link) => (
              <SocialProfileLink key={link.href} {...link} />
            ))}
            {profile.resumePath ? <a href={profile.resumePath}>Résumé</a> : null}
          </nav>
        </div>
        <p className="site-footer__address">{profile.location}</p>
        <p className="site-footer__note">
          <ScrollTopLink href="/acknowledgements">Acknowledgements</ScrollTopLink>
        </p>
      </div>
    </footer>
  );
}
