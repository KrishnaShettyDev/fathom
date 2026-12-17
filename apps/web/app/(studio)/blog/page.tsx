import Image from "next/image";
import Link from "next/link";
import { posts } from "../../../lib/marketing/posts";
import { studioMetadata } from "../../../lib/marketing/seo";
import s from "../pages.module.css";
export const metadata = studioMetadata(
  "/blog/",
  "Fathom Blog",
  "Practical guides for business owners on customer acquisition, marketing and automation.",
);
export default function Blog() {
  return (
    <div className={s.page}>
      <p className={s.label}>Fathom blog</p>
      <h1>
        Questions from <em>business owners.</em>
      </h1>
      <div className={s.pair}>
        {posts.map((p) => (
          <Link className={s.story} key={p.slug} href={"/blog/" + p.slug + "/"}>
            <Image
              loading="eager"
              src={"/images/editions/" + p.image + ".webp"}
              alt=""
              width={768}
              height={768}
              unoptimized
            />
            <span className={s.label}>{p.topic} ↗</span>
            <h2>{p.title}</h2>
            <p>{p.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
