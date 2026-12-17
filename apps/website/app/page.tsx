import Link from "next/link";
import { SearchPlatforms, SearchProject } from "../components/search-platforms";
import { ScrollReveals } from "../components/scroll-reveals";
import { EditorialImage } from "../components/editorial-image";
import { Artwork } from "../components/artwork";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import {
  bookingUrl,
  contactEmail,
  marketingChannels,
  projects,
  searchPillars,
  services,
  siteUrl,
} from "../lib/content";

export default function Home() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Fathom",
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
    description:
      "Independent creative commerce studio in Bangalore, India. Storefront design, Shopify development, conversion optimisation, UGC content, Meta and Google Ads, SEO and generative search.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bangalore",
      addressCountry: "IN",
    },
  };
  return (
    <>
      <SiteHeader />
      <ScrollReveals />
      <main id="content">
        <section
          className="hero homepage-opening wrap"
          aria-labelledby="hero-title"
        >
          <div className="ambient-light" aria-hidden="true">
            <span />
            <span />
          </div>
          <div className="hero-copy" data-reveal>
            <p className="eyebrow">Fathom · Creative commerce studio</p>
            <h1 id="hero-title">
              Fathom is a very creative AI studio in Bangalore.
            </h1>
            <p className="hero-description">
              We help brands grow revenue by designing better Shopify stores,
              making them easier to buy from, and helping shoppers find them
              through AI search.
            </p>
            <div className="hero-actions">
              <a className="button" href={bookingUrl}>
                Talk about your store
              </a>
              <a className="text-link" href="#work">
                Explore the work
              </a>
            </div>
            <p className="hero-location">
              Based in Bangalore. Working inside real stores.
            </p>
          </div>
          <figure className="hero-object">
            <EditorialImage
              name="hero-store-terminal-v2"
              alt="Original conceptual artwork: an ivory retro computer containing a miniature boutique, a classical mannequin in coral, and a small shopping bag."
              width={1122}
              height={1402}
              lead
              sizes="(max-width: 700px) 100vw, 52vw"
            />
            <figcaption>A real-world feeling. An online store.</figcaption>
          </figure>
        </section>
        <section
          className="work wrap section-space"
          id="work"
          aria-labelledby="work-title"
        >
          <div className="section-heading">
            <h2 id="work-title">Selected work</h2>
            <div>
              <p>
                A selection from 10+ client collaborations and our own ventures.
              </p>
              <p className="art-note">
                Conceptual artwork inspired by each category. Explore the real
                stores below.
              </p>
            </div>
          </div>
          <div className="featured-projects">
            {projects.slice(0, 3).map((project, index) => (
              <article
                data-reveal
                className={`project project-${index}`}
                key={project.name}
              >
                {project.artwork ? (
                  <a
                    className="project-image"
                    data-work-scene
                    data-work-pointer
                    href={project.url}
                    aria-label={`Visit ${project.name} store`}
                  >
                    <Artwork
                      name={project.artwork}
                      alt={project.artworkAlt ?? "Conceptual editorial artwork"}
                      sizes="(max-width:700px) 90vw, 62vw"
                    />
                    <span className="art-label">Concept study</span>
                  </a>
                ) : null}
                <div className="project-caption">
                  <div>
                    <p className="eyebrow">{project.category}</p>
                    <h3>{project.name}</h3>
                  </div>
                  <div>
                    <p>{project.caption}</p>
                    <a
                      className="text-link"
                      href={project.url}
                      aria-label={`Visit ${project.name} store`}
                    >
                      Visit store
                    </a>
                  </div>
                </div>
                {project.image &&
                project.alt &&
                project.width &&
                project.height ? (
                  <details className="source-detail">
                    <summary>
                      {index === 0
                        ? "See the real collection photography"
                        : "See the real SOFTR box & sachet"}
                      <span aria-hidden="true">+</span>
                    </summary>
                    <EditorialImage
                      name={project.image}
                      alt={project.alt}
                      width={project.width}
                      height={project.height}
                      sizes="(max-width:700px) 90vw, 40vw"
                    />
                  </details>
                ) : null}
              </article>
            ))}
          </div>
          <div className="project-index">
            <p className="eyebrow index-heading">
              More stores. Different worlds.
            </p>
            {projects.slice(3).map((project) => (
              <a
                data-reveal
                data-work-pointer
                className={`index-row ${project.artwork ? "with-artwork" : "text-only"}`}
                key={project.name}
                href={project.url}
              >
                {project.artwork ? (
                  <div className="index-art" data-work-scene>
                    <Artwork
                      name={project.artwork}
                      alt={project.artworkAlt ?? "Conceptual editorial artwork"}
                      sizes="(max-width:700px) 28vw, 160px"
                    />
                  </div>
                ) : null}
                <h3>{project.name}</h3>
                <p>{project.caption}</p>
                <span className="index-visit">Visit store</span>
              </a>
            ))}
          </div>
        </section>
        <section
          className="services-section section-space"
          id="services"
          aria-labelledby="services-title"
        >
          <div className="wrap">
            <div className="section-heading">
              <h2 id="services-title">What we do</h2>
              <p>
                From the first impression
                <br />
                to the final decision.
              </p>
            </div>
            <div className="service-jumps" aria-label="Choose a service">
              {services.map((service) => (
                <a href={`#${service.id}`} key={service.id}>
                  {service.name}
                </a>
              ))}
            </div>
            <p className="capability-note">
              Shopify development · Storefront design · Conversion optimisation
            </p>
            <div className="service-track">
              {services.map((service) => (
                <article
                  data-reveal
                  className="service-card"
                  key={service.id}
                  id={service.id}
                  tabIndex={0}
                >
                  <Artwork
                    name={service.artwork}
                    alt={service.alt}
                    sizes="(max-width:700px) 85vw, 31vw"
                  />
                  <div className="service-copy">
                    <h3>{service.name}</h3>
                    <p>{service.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section
          className="marketing-section wrap section-space"
          id="marketing"
          aria-labelledby="marketing-title"
        >
          <div className="section-heading">
            <h2 id="marketing-title">
              Content and ads that bring shoppers in.
            </h2>
            <p>
              A better store converts more of the people who arrive. UGC, Meta
              Ads and Google Ads bring more of the right people to it.
            </p>
          </div>
          <div className="offer-grid">
            {marketingChannels.map((channel) => (
              <article
                data-reveal
                className="offer"
                id={channel.id}
                key={channel.id}
              >
                {channel.artwork ? (
                  <Artwork
                    name={channel.artwork}
                    alt={channel.artworkAlt ?? "Conceptual editorial artwork"}
                    sizes="(max-width:700px) 90vw, 31vw"
                  />
                ) : null}
                <p className="eyebrow">{channel.tagline}</p>
                <h3>{channel.name}</h3>
                <p>{channel.copy}</p>
                <ul>
                  {channel.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="offer-note">
            Ad spend is paid directly to Meta or Google and agreed separately
            from our fee. We don’t promise ROAS, CPA or rankings.
          </p>
        </section>
        <section
          className="geo-section wrap section-space"
          id="geo"
          aria-labelledby="geo-title"
        >
          <div className="section-heading">
            <h2 id="geo-title">A new way to be found.</h2>
            <p>SEO, generative search & paid AI media</p>
          </div>
          <div className="offer-grid offer-grid-two">
            {searchPillars.map((pillar) => (
              <article
                data-reveal
                className="offer"
                id={pillar.id}
                key={pillar.id}
              >
                <h3>{pillar.name}</h3>
                <p>{pillar.copy}</p>
                <ul>
                  {pillar.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <SearchPlatforms />
          <div className="geo-composition" data-reveal>
            <Artwork
              name="geo-discovery"
              alt="Conceptual discovery study: a brass optical lens brings a cobalt sphere into focus among ivory blocks."
              sizes="94vw"
            />
            <div className="geo-note">
              <p className="eyebrow">The questions before the purchase</p>
              <h3>
                Be part of
                <br />
                the answer.
              </h3>
              <p>
                We look at how shoppers discover your brand through search and
                AI, then make the information behind those answers clearer.
              </p>
              <Link href="/ai-media/" className="text-link">
                Explore GEO & AI media
              </Link>
            </div>
          </div>
          <SearchProject />
          <div className="secondary-service" id="paid-media">
            <p>Research first. Clear scope. Evidence you can open.</p>
            <Link href="/ai-media/" className="text-link">
              Our visibility baseline
            </Link>
          </div>
        </section>
        <section
          className="studio wrap section-space"
          id="studio"
          aria-labelledby="studio-title"
        >
          <div className="section-heading">
            <p className="eyebrow">The studio</p>
            <p>Independent by choice. Close to the work.</p>
          </div>
          <div className="studio-grid">
            <h2 id="studio-title">
              Based in Bangalore.
              <br />
              Working inside
              <br />
              real stores.
            </h2>
            <p>
              Fathom brings design and ecommerce development into the same
              conversation. We care about the collection page a shopper lands
              on, the size guide they open and the delivery detail they look for
              before paying. Across 10+ client collaborations, those are the
              details we keep coming back to.
            </p>
          </div>
          <div className="studio-artworks" data-reveal>
            <figure className="studio-wide">
              <Artwork
                name="studio-veranda"
                alt="An imagined studio in miniature: a timber collaboration table, ochre and cobalt chairs, and slatted afternoon light."
                sizes="(max-width:700px) 90vw, 65vw"
              />
              <figcaption>
                An imagined studio. A shared way of working.
              </figcaption>
            </figure>
            <figure className="studio-small">
              <Artwork
                name="studio-desk"
                alt="A close material study of folded paper, coral fabric, olive terrazzo and brass tools."
                sizes="(max-width:700px) 55vw, 28vw"
              />
              <figcaption>Attention to the small things.</figcaption>
            </figure>
          </div>
        </section>
        <section
          className="invitation wrap section-space"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="invitation-art" data-reveal>
            <Artwork
              name="contact-doorway"
              alt="Coral and moss-green sculptural chairs angled toward a small table, an invitation to a conversation."
              sizes="(max-width:700px) 100vw, 45vw"
            />
          </div>
          <div className="invitation-copy">
            <p className="eyebrow">A good place to start</p>
            <h2 id="contact-title">
              Show us where
              <br />
              shoppers get stuck.
            </h2>
            <p>
              Send us your store and one thing you wish it did better. Maybe
              people browse a collection and never open a product. Maybe they
              reach a product page and still have to message you about sizing.
              We’ll use the first call to look at that journey together and
              agree on what’s worth fixing first.
            </p>
            <a className="button" href={bookingUrl}>
              Talk about my store
            </a>
            <p className="small">
              30-minute discovery call. Scope and quote before work begins.
            </p>
            <p className="contact-email">
              Prefer email? Write to{" "}
              <a className="text-link" href={`mailto:${contactEmail}`}>
                {contactEmail}
              </a>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
    </>
  );
}
