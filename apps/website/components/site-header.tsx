import Link from "next/link";
import { bookingUrl } from "../lib/content";
export function SiteHeader() {
  return (
    <header className="site-header wrap">
      <Link className="brand" href="/" aria-label="Fathom home">
        <span className="wordmark">fathom.</span>
      </Link>
      <p className="header-note">
        Independent studio.
        <br />
        Creative commerce.
      </p>
      <nav aria-label="Main navigation">
        <Link href="/#work">Work</Link>
        <Link href="/#services">Services</Link>
        <Link href="/#studio">Studio</Link>
        <Link href="/#geo">GEO</Link>
        <a className="nav-contact" href={bookingUrl}>
          Let’s talk <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
