import Link from "next/link";
import { bookingUrl } from "../lib/content";
export function SiteFooter() {
  return (
    <footer className="wrap footer">
      <div className="footer-intro">
        <p className="eyebrow">Good things start with a conversation.</p>
        <p>Bangalore, India · Working with brands everywhere.</p>
      </div>
      <a className="closing-link" href={bookingUrl}>
        Let’s look at
        <br />
        your store.<span aria-hidden="true">↗</span>
      </a>
      <div className="footer-bottom">
        <Link href="/" className="wordmark" aria-label="Fathom home">
          fathom.
        </Link>
        <p>
          Independent creative
          <br />
          commerce studio
        </p>
        <Link href="/ai-media/">GEO & paid AI media ↗</Link>
        <a href="#content">Back to top ↑</a>
        <p>© 2026 Fathom</p>
      </div>
    </footer>
  );
}
