import Link from "next/link";
import { Wordmark } from "./wordmark";
import { bookingUrl } from "../lib/content";
export function SiteHeader() {
  return (
    <header className="site-header wrap">
      <Link className="brand" href="/" aria-label="Fathom home">
        <Wordmark />
      </Link>
      <p className="header-note">
        Independent studio.
        <br />
        Creative commerce.
      </p>
      <nav aria-label="Main navigation">
        <Link href="/#work">Work</Link>
        <Link href="/#services">Services</Link>
        <Link href="/#marketing">Marketing</Link>
        <Link href="/#geo">SEO & GEO</Link>
        <Link href="/#studio">Studio</Link>
        <a className="nav-contact" href={bookingUrl}>
          Let’s talk
        </a>
      </nav>
    </header>
  );
}
