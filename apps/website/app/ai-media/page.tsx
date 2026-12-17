import type { Metadata } from "next";
import Link from "next/link";
import {
  SearchPlatforms,
  SearchProject,
} from "../../components/search-platforms";
import { ScrollReveals } from "../../components/scroll-reveals";
import { Artwork } from "../../components/artwork";
import { SiteHeader } from "../../components/site-header";
import { SiteFooter } from "../../components/site-footer";
import { bookingUrl } from "../../lib/content";
export const metadata: Metadata = {
  title: "GEO & Paid AI Media — Fathom",
  alternates: { canonical: "/ai-media/" },
};
export default function AIMedia() {
  return (
    <>
      <SiteHeader />
      <ScrollReveals />
      <main id="content" className="service-page wrap">
        <Link href="/#services" className="text-link">
          All services
        </Link>
        <p className="eyebrow" style={{ marginTop: 40 }}>
          Research, then a considered next move
        </p>
        <h1>
          Organic visibility.
          <br />
          Paid AI opportunity.
        </h1>
        <p className="intro">
          For ecommerce teams exploring a new acquisition channel, we scope
          ChatGPT advertising and eligible Microsoft Copilot placements
          alongside organic GEO. We connect account eligibility, product-led
          creative, landing pages and a measurement plan.
        </p>
        <SearchPlatforms />
        <div className="media-artwork" data-reveal>
          <Artwork
            name="geo-discovery"
            alt="A brass optical lens isolates a cobalt sphere among ivory blocks: a conceptual study of discovery."
            sizes="94vw"
          />
        </div>
        <section>
          <h2>
            Your brand. Three competitors.
            <br />A clearer next move.
          </h2>
          <p>
            Find out which brands appear in the answers your shoppers look for,
            which sources support those answers, and where your product pages
            and content need work.
          </p>
          <ul>
            <li>Your brand + three agreed competitors</li>
            <li>One agreed market and language</li>
            <li>A fixed question set, dated sources and collection details</li>
            <li>A prioritized backlog with owners and next steps</li>
          </ul>
          <p>
            Platforms, question count, delivery date and fee are agreed before
            research starts. Different platforms and collection methods are
            labeled separately. Missing observations remain visible. Rechecks
            reuse the agreed question set.
          </p>
        </section>
        <SearchProject />
        <section>
          <h2>Paid AI media, carefully scoped.</h2>
          <ul>
            <li>Account eligibility & market review</li>
            <li>Ad creative & landing-page preparation</li>
            <li>Budget planning & campaign measurement</li>
          </ul>
          <p>
            Launch support is scoped after access and policies are confirmed.
            Paid placements are separate from organic answers; ad spend does not
            buy a recommendation.
          </p>
          <a className="text-link" href="https://ads.openai.com/">
            ChatGPT advertising
          </a>
          <a
            className="text-link"
            href="https://about.ads.microsoft.com/en/blog/post/july-2025/how-generative-ai-is-reshaping-search-a-qa-with-nicole-schumacher"
          >
            Microsoft AI advertising
          </a>
        </section>
        <section>
          <h2>Clear scope, then a quote.</h2>
          <p>
            The 30-minute call is for understanding your category, competitors
            and priorities and checking whether the engagement fits. Research
            follows an agreed scope and written quote. Service fees and any
            media spend are separate. No automatic retainer commitment. We do
            not guarantee AI mentions, rankings or placements.
          </p>
          <a className="button" href={bookingUrl}>
            Let’s talk AI advertising
          </a>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
