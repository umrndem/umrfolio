import { profile } from "@/content/profile";
import { LocalTime } from "./LocalTime";
import { LogoMark } from "./LogoMark";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  return (
    <header className="site-header">
      <LogoMark label={`${profile.name} home`} />
      <div className="site-header__identity">
        <svg
          width="19"
          height="19"
          viewBox="0 0 20 20"
          stroke="currentColor"
          strokeWidth="1.3"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="8.5" />
          <ellipse cx="10" cy="10" rx="4" ry="8.5" />
          <path d="M1.5 10h17" />
        </svg>
        <span>{profile.location}</span>
        <LocalTime />
      </div>
      <ThemeToggle />
    </header>
  );
}
