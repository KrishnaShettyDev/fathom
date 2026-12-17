import Image from "next/image";
import { studioMetadata } from "../../../lib/marketing/seo";
import s from "../pages.module.css";
export const metadata = studioMetadata(
  "/press-kit/",
  "Press kit",
  "Download Fathom logos, brand guidelines, studio description and press assets.",
);
const logos = [
  ["fathom", "Ink wordmark"],
  ["fathom-reverse", "Cream wordmark"],
  ["mark", "F mark"],
] as const;
export default function Press() {
  return (
    <div className={s.page}>
      <span className={s.label}>Fathom / Media resources</span>
      <h1>
        Press <em>kit.</em>
      </h1>
      <p className={s.lead}>
        Fathom is a forward-deployed AI marketing studio in Bangalore, India. We
        work inside marketing and sales teams to build AI agents, voice systems,
        websites and apps, and help businesses understand how they appear in AI
        search.
      </p>
      <div className={s.links}>
        <a download className={s.button} href="/press/fathom-press-kit.zip">
          Download press kit ↓
        </a>
        <a download href="/press/about-fathom.txt">
          Studio description ↓
        </a>
      </div>
      <div className={s.logos}>
        {logos.map(([file, label]) => (
          <article key={file}>
            <div>
              <Image
                alt={label}
                src={"/press/" + file + ".svg"}
                width={316}
                height={72}
                unoptimized
              />
            </div>
            <h3>{label}</h3>
            <div className={s.links}>
              {["svg", "png"].map((ext) => (
                <a
                  key={ext}
                  aria-label={"Download " + label + " " + ext}
                  download
                  href={"/press/" + file + "." + ext}
                >
                  {ext.toUpperCase()} ↓
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
      <section className={s.rules}>
        <h2>
          Brand <em>guidelines.</em>
        </h2>
        <h3>Give the mark space</h3>
        <p>
          Keep a clear margin of at least one third of the F’s height. Use the
          full wordmark at 100 pixels wide or larger. In small spaces, use the F
          alone at 16 pixels or larger. Keep the original proportions and
          colours.
        </p>
        <div className={s.swatches}>
          {[
            ["Ink", "#141614"],
            ["Paper", "#FEFEFA"],
            ["Cream", "#FFFBE6"],
            ["Vermilion", "#E85521"],
          ].map(([name, color]) => (
            <div key={name} style={{ backgroundColor: color }}>
              {name}
              <br />
              {color}
            </div>
          ))}
        </div>
        <h3>Type and imagery</h3>
        <p>
          Use DM Sans Medium for headings and Regular for body copy. Set a short
          phrase in Instrument Serif Italic for emphasis. Pair photography with
          graphic prints. Reserve the perforated stamp edge for services.
        </p>
        <div className={s.links}>
          <a href="/press/brand-guidelines.md" download>
            Download guidelines ↓
          </a>
          <a href="mailto:fathom040@gmail.com">Press enquiries ↗</a>
        </div>
      </section>
    </div>
  );
}
