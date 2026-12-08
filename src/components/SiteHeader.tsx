import { profile } from "@/content/profile";
import { LogoMark } from "./LogoMark";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  return (
    <header className="site-header">
      <LogoMark label={`${profile.shortName} home`} />
      <div className="site-header__identity">
        <p className="site-header__name">{profile.name}</p>
        <p className="site-header__location">{profile.location}</p>
      </div>
      <div className="site-header__actions">
        <ThemeToggle />
      </div>
    </header>
  );
}
