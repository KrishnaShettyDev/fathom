import { studioMetadata } from "../../lib/marketing/seo";
import Link from "next/link";
import { booking } from "../../lib/marketing/studio";
import s from "../services.module.css";
export const metadata = studioMetadata(
  "/ai-media/",
  "AI media planning",
  "Plan where your brand appears in AI search and how to test paid AI media.",
);
export default function Media() {
  return (
    <main className={s.site}>
      <section className={s.section}>
        <Link href="/#services">← Fathom services</Link>
        <h1>AI media planning</h1>
        <p>
          Which questions do buyers ask before they find you? We check where
          your brand appears, trace the sources behind those answers and
          identify gaps in your site.
        </p>
        <p>
          For paid campaigns, we check channel availability and eligibility with
          you before planning a test. We measure paid traffic separately from
          organic AI mentions.
        </p>
        <div className={s.actions}>
          <a href={booking}>Book a call ↗</a>
        </div>
      </section>
    </main>
  );
}
