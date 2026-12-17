import Image from "next/image";
import { booking } from "../../../lib/marketing/studio";
import { studioMetadata } from "../../../lib/marketing/seo";
import s from "../pages.module.css";
export const metadata = studioMetadata(
  "/our-team/",
  "Our team",
  "Meet the seven disciplines behind Fathom, from engineering and creative direction to sales and measurement.",
);
const people = [
  [
    "Technology",
    "Connects your tools and makes sure a failed sync leaves a clear trail for the team to follow.",
  ],
  [
    "Voice AI",
    "Writes and tests conversations, from the first hello to the moment a caller needs a person.",
  ],
  [
    "Search & marketing",
    "Studies how buyers describe a problem, then turns their questions into pages and campaigns.",
  ],
  [
    "Sales",
    "Follows an enquiry through to a signed deal and spots where the next step gets lost.",
  ],
  [
    "Creative direction",
    "Finds the visual idea that makes a brand recognisable, from a tiny icon to a full campaign.",
  ],
  [
    "Web & app design",
    "Prototypes the steps between a visitor’s first tap and their completed booking or order.",
  ],
  [
    "Data & measurement",
    "Connects enquiries with outcomes and checks whether a change actually saved anyone time.",
  ],
];
export default function Team() {
  return (
    <div className={s.page}>
      <span className={s.label}>Fathom / Our team</span>
      <h1>
        Seven people. <em>One studio.</em>
      </h1>
      <Image
        className={s.teamImage}
        src="/images/editions/studio-session.webp"
        alt="Black-and-white illustration of a team gathered around a studio table, reviewing ideas on a wall."
        width={1774}
        height={887}
        loading="eager"
        unoptimized
      />
      <div className={s.people}>
        {people.map(([name, text]) => (
          <article key={name}>
            <h3>{name}</h3>
            <p>{text}</p>
          </article>
        ))}
        <a className={s.invite} href={booking}>
          <h3>Join us for a call ↗</h3>
          <p>Tell us about a task you’d love to stop doing by hand.</p>
        </a>
      </div>
      <section className={s.note}>
        <span className={s.label}>A note from the team</span>
        <h2>
          What would you do with <em>an hour back?</em>
        </h2>
        <p>
          We think about the person who stays late to copy leads into a
          spreadsheet. They usually know exactly where the process breaks.
          That’s who we want beside us when we sketch the first version.
        </p>
        <p>
          We want that hour back for a conversation with a customer, a new idea,
          or simply getting home on time. If we’ve done our job well, the team
          can explain what we built, change it and keep going long after we
          leave.
        </p>
        <em>With care, the Fathom team</em>
      </section>
    </div>
  );
}
