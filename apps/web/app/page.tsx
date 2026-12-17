import { Mark } from "../components/marketing/mark";
import { StudioFrame } from "../components/marketing/studio-frame";
import Link from "next/link";
import Image from "next/image";
import { Gallery, Work } from "../components/marketing/landing-motion";
import { booking, services } from "../lib/marketing/studio";
import {
  marketingMetadata,
  marketingOrigin,
  marketingStructuredData,
} from "../lib/marketing/seo";
import s from "./services.module.css";

const origin = marketingOrigin(process.env.FATHOM_SITE_URL);
export const metadata = marketingMetadata(origin);

const steps = [
  [
    "M4 5h16v11H10l-5 4v-4H4z",
    "We join your team",
    "We sit with the people answering calls, running campaigns and closing sales. Together we pick one place where customers get stuck.",
  ],
  [
    "M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18",
    "We build inside your tools",
    "We connect the first working version to the systems you already use and test it with your team on real tasks.",
  ],
  [
    "M3 20V4m0 16h18M6 15l5-6 4 3 6-8",
    "We stay after launch",
    "We review calls, searches and sign-ups with you, fix the rough edges and leave your team with the code and a guide to running it.",
  ],
] as const;

export default function Home() {
  return (
    <StudioFrame>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(marketingStructuredData(origin)).replaceAll(
            "<",
            "\\u003c",
          ),
        }}
      />

      <section className={s.wrap + " " + s.hero}>
        <div className={s.copy}>
          <span className={s.tag}>
            <svg
              className={s.globe}
              aria-hidden="true"
              viewBox="0 0 32 32"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <circle cx="16" cy="16" r="14" />
              <path d="M2 16h28M5 7.5Q16 11 27 7.5M5 24.5Q16 21 27 24.5" />
              {[-0.72, 0, 0.72].map((scale, i) => (
                <path
                  key={scale}
                  d="M16 2a14 14 0 0 1 0 28"
                  transform={
                    "translate(16 0) scale(" + scale + " 1) translate(-16 0)"
                  }
                  style={{ animationDelay: -(i + 0.5) * 1.2 + "s" }}
                />
              ))}
            </svg>
            Serving brands and businesses across the globe
          </span>
          <h1>
            <span>Forward-deployed</span>
            <br />
            <span>
              AI marketing <em>studio.</em>
            </span>
          </h1>
          <p>
            We help you grow revenue and save time by building autonomous
            systems around your team’s daily workflows.
          </p>
          <div className={s.actions}>
            <a href={booking}>Book a call ↗</a>
            <a href="#work">See our work ↓</a>
          </div>
        </div>
        <Gallery />
      </section>
      <section id="studio" className={s.wrap + " " + s.section}>
        <div className={s.intro}>
          <h2>
            Marketing engineers,
            <br />
            <em>inside your team.</em>
          </h2>
          <div>
            <p>
              Fathom is an AI marketing studio based in Bangalore. We work
              inside marketing and sales teams to help businesses grow and give
              people more time for their customers.
            </p>
            <p>
              We’re curious about the moments between a customer’s question and
              a sale. What did they search for? Who picked up the phone? Where
              did the conversation stall? Those moments tell us where software
              can help and where a person should step in.
            </p>
            <p>
              We design and build with the people who’ll use the tools every
              day. That might mean a website that answers a buyer’s first
              question, a voice agent that books a visit, or an internal app
              that keeps the next follow-up from slipping through.
            </p>
            <Link href="/our-team/">Meet the team ↗</Link>
          </div>
        </div>
        <div className={s.steps}>
          {steps.map(([path, title, text]) => (
            <article key={title}>
              <svg
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
                strokeLinecap="round"
                fill="none"
                aria-hidden="true"
              >
                <path d={path} />
              </svg>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="services" className={s.band}>
        <div className={s.wrap}>
          <h2>
            What we <em>build.</em>
          </h2>
          <div className={s.services}>
            {services.map(({ id, name, description }, i) => (
              <article key={id} id={id}>
                <Image
                  src={"/images/editions/" + id + ".webp"}
                  width={768}
                  height={768}
                  alt=""
                  unoptimized
                />
                <div>
                  <span className={s.index}>
                    <Mark /> 0{i + 1}
                  </span>
                  <h3>{name}</h3>
                  <p>{description}</p>
                </div>
                <Link
                  href={"/services/" + id + "/"}
                  aria-label={"Explore " + name}
                >
                  ↗
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="work" className={s.wrap + " " + s.section}>
        <h2>
          Selected <em>work.</em>
        </h2>

        <Work />
      </section>
      <section id="contact" className={s.contact}>
        <h2>
          What’s taking&nbsp;up
          <br />
          <em>your team’s time?</em>
        </h2>

        <div className={s.actions}>
          <a href={booking}>Book a call ↗</a>
          <a href="mailto:fathom040@gmail.com">fathom040@gmail.com</a>
        </div>
      </section>
    </StudioFrame>
  );
}
