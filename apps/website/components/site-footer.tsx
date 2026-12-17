import Link from "next/link";
import { Wordmark } from "./wordmark";
import { MotionControls } from "./motion-controls";
import { bookingUrl, contactEmail } from "../lib/content";
export function SiteFooter() {
  return (
    <footer className="wrap footer">
      <div className="footer-intro">
        <p className="eyebrow">Good things start with a conversation.</p>
        <p>
          Bangalore, India · Working with brands everywhere ·{" "}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
        </p>
      </div>
      <a className="closing-link" href={bookingUrl}>
        Let’s look at
        <br />
        your store.
      </a>
      <div className="footer-bottom">
        <Link href="/" className="footer-brand" aria-label="Fathom home">
          <Wordmark />
        </Link>
        <p>
          Independent creative
          <br />
          commerce studio
        </p>
        <Link href="/ai-media/">GEO & paid AI media </Link>
        <a href="#content">Back to top </a>
        <p>© 2026 Fathom</p>
        <MotionControls />
      </div>
    </footer>
  );
}
