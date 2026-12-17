import type { ReactNode } from "react";
import Link from "next/link";

import { Wordmark } from "./mark";
import { Navigation, FooterLogo, StudioCursor } from "./landing-motion";
import { booking } from "../../lib/marketing/studio";
import s from "../../app/services.module.css";
export function StudioFrame({ children }: { children: ReactNode }) {
  return (
    <div className={s.site} id="home">
      <StudioCursor />
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <header>
        <div className={s.wrap}>
          <Link href="/" className={s.logo} aria-label="Fathom home">
            <Wordmark />
          </Link>
          <Navigation />
          <a href={booking} className={s.talk}>
            Let’s talk ↗
          </a>
        </div>
      </header>
      <main id="content">{children}</main>
      <footer className={s.footer}>
        <div className={s.wrap}>
          <div className={s.post}>
            <div>
              <span className={s.kicker}>Based in Bangalore, India</span>
              <a href="mailto:fathom040@gmail.com" className={s.mail}>
                fathom040@gmail.com ↗
              </a>
            </div>
            <nav aria-label="Footer">
              <Link href="/our-team/">Team</Link>
              <Link href="/#services">Services</Link>
              <Link href="/#work">Our work</Link>
              <Link href="/blog/">Blog</Link>
              <Link href="/press-kit/">Press kit</Link>
              <Link href="/ai-media/">AI media</Link>
            </nav>
            <a href={booking} className={s.seal} aria-label="Book a call">
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <defs>
                  <path
                    id="postmark"
                    d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1 -86 0"
                  />
                </defs>
                <circle
                  cx="60"
                  cy="60"
                  r="56"
                  fill="none"
                  stroke="currentColor"
                  strokeDasharray="2 2"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="35"
                  fill="none"
                  stroke="currentColor"
                />
                <text
                  fill="currentColor"
                  fontSize="11"
                  fontWeight="600"
                  letterSpacing="1.4"
                >
                  <textPath href="#postmark" textLength="269">
                    BOOK A CALL ✳ FATHOM STUDIO ✳{" "}
                  </textPath>
                </text>
              </svg>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className={s.dispatch} aria-hidden="true">
            <svg viewBox="0 0 1200 100" fill="none">
              <path
                id="flight"
                d="M-10 85C180 85 255 8 415 46S633 117 676 55C724 -16 584 13 649 64S930 12 1210 20"
                stroke="currentColor"
                strokeDasharray="5 7"
              />
              <path
                className={s.plane}
                d="M-16 -13 20 0 -16 13 -9 2 8 0 -9 -2Z"
                fill="#ff7541"
              />
            </svg>
          </div>
          <FooterLogo />
          <div className={s.colophon}>
            <span>© {new Date().getFullYear()} Fathom Studio</span>
            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
