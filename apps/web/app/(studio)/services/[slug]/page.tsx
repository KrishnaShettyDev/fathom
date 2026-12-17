import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, booking } from "../../../../lib/marketing/studio";
import { studioMetadata } from "../../../../lib/marketing/seo";
import s from "../../pages.module.css";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map(({ id }) => ({ slug: id }));
}
async function getService({ params }: Props) {
  const { slug } = await params;
  return services.find((x) => x.id === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const service = await getService(props);
  return studioMetadata(
    "/services/" + service.id + "/",
    service.name,
    service.description,
  );
}
export default async function Service(props: Props) {
  const service = await getService(props);
  return (
    <div className={s.page}>
      <section className={s.hero}>
        <div>
          <Link className={s.label} href="/#services">
            ← All services
          </Link>
          <h1>{service.name}</h1>
          <h2>
            <em>{service.line}</em>
          </h2>
          <p>{service.description}</p>
          <a className={s.button} href={booking}>
            Book a call ↗
          </a>
        </div>
        <Image
          loading="eager"
          src={"/images/editions/" + service.id + ".webp"}
          alt=""
          width={768}
          height={768}
          unoptimized
        />
      </section>
      <section className={s.note}>
        <span className={s.label}>An example workflow</span>
        <h2>{service.scenario}</h2>
        <p>{service.example}</p>
      </section>
      <div className={s.logos}>
        {[
          ["What you get", service.deliverables],
          ["How we test", service.test],
          ["What to measure", service.measure],
        ].map(([title, body]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
      <section className={s.rules}>
        <h2>{service.question}</h2>
        <p>{service.answer}</p>
        <a className={s.button} href={booking}>
          Discuss {service.name} ↗
        </a>
      </section>
      <div className={s.links}>
        {services
          .filter((x) => x !== service)
          .map((x) => (
            <Link key={x.id} href={"/services/" + x.id + "/"}>
              {x.name} ↗
            </Link>
          ))}
      </div>
    </div>
  );
}
