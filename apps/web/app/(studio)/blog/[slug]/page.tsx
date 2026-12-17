import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, survey } from "../../../../lib/marketing/posts";
import { studioMetadata } from "../../../../lib/marketing/seo";
import s from "../../pages.module.css";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}
async function getPost({ params }: Props) {
  const { slug } = await params;
  return posts.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await getPost(props);
  return studioMetadata("/blog/" + p.slug + "/", p.title, p.summary);
}
export default async function Article(props: Props) {
  const p = await getPost(props);
  const next = posts.find((item) => item.slug !== p.slug);
  return (
    <article className={s.page + " " + s.article}>
      <Link className={s.label} href="/blog/">
        ← Blog / {p.topic}
      </Link>
      <h1>{p.title}</h1>
      <p className={s.byline}>By Fathom Studio</p>
      <p className={s.lead}>{p.intro}</p>
      <aside>
        {p.finding} <a href={survey}>Read the Constant Contact survey ↗</a>
      </aside>
      {p.sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          {section.body.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </section>
      ))}
      <aside>
        {p.sourceNote} <a href={p.source}>{p.sourceName} ↗</a>
      </aside>
      <Link className={s.button} href={"/services/" + p.service + "/"}>
        Explore {p.serviceName} ↗
      </Link>
      {next && (
        <Link className={s.next} href={"/blog/" + next.slug + "/"}>
          <span className={s.label}>Read next</span>
          {next.title} ↗
        </Link>
      )}
    </article>
  );
}
