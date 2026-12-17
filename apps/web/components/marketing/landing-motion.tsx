"use client";
import { useState, useEffect, useRef } from "react";
import { Mark, Wordmark } from "./mark";
import Link from "next/link";
import Image from "next/image";
import { services, projects } from "../../lib/marketing/studio";
import s from "../../app/services.module.css";

export function Gallery() {
  const [index, select] = useState(0);
  const [reduced, setReduced] = useState(true);
  const [focused, setFocused] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (reduced || focused) return;
    const timer = setTimeout(
      () => select((i) => (i + 1) % services.length),
      5500,
    );
    return () => clearTimeout(timer);
  }, [reduced, focused, index]);
  return (
    <div className={s.gallery} role="region" aria-label="Service slideshow">
      <div
        className={s.pictures}
        onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
      >
        {services.map(({ id, name, line }, i) => {
          const primary = i === index;
          const secondary = id === services[index]?.companion;
          return (
            <div
              key={id}
              className={s.frame}
              data-side={primary ? "first" : "second"}
              aria-hidden={!primary && !secondary}
            >
              <Link
                href={"/services/" + id + "/"}
                className={s.poster}
                tabIndex={primary || secondary ? 0 : -1}
              >
                <Image
                  src={"/images/editions/" + id + ".webp"}
                  alt=""
                  width={768}
                  height={768}
                  unoptimized
                  loading={i === 0 || i === 2 ? "eager" : "lazy"}
                />
                <span className={s.imprint}>
                  <span>
                    <Mark />0{i + 1}
                  </span>
                  <strong>{name}</strong>
                  <span>{line}</span>
                </span>
              </Link>
            </div>
          );
        })}
      </div>
      <div className={s.controls}>
        {services.map(({ name }, i) => (
          <button
            key={name}
            aria-label={"Show " + name}
            aria-pressed={i === index}
            onClick={() => select(i)}
          />
        ))}
      </div>
    </div>
  );
}

export function Work() {
  const [filter, setFilter] = useState("All");
  return (
    <>
      <div className={s.filters} role="group" aria-label="Filter projects">
        {["All", "Web", "Apps"].map((f) => (
          <button
            type="button"
            key={f}
            aria-pressed={f === filter}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className={s.grid}>
        {projects
          .filter((p) => filter === "All" || filter === p.type)
          .map((p) => (
            <a
              href={p.url}
              key={p.name}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div>
                <Image
                  src={"/images/editions/" + p.image + ".webp"}
                  width={768}
                  height={768}
                  unoptimized
                  alt=""
                />
              </div>
              <h3>
                {p.name} <span aria-hidden="true">↗</span>
              </h3>
              <p>{p.label}</p>
            </a>
          ))}
      </div>
    </>
  );
}

export function Navigation() {
  const [open, toggle] = useState(false);
  return (
    <nav
      className={s.nav}
      aria-label="Main"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          e.currentTarget.querySelector("button")?.focus();
        }
      }}
    >
      <button
        aria-expanded={open}
        aria-controls="links"
        onClick={() => toggle(!open)}
      >
        {open ? "Close ×" : "Menu ☰"}
      </button>
      <div id="links" data-open={open}>
        {(
          [
            ["/#studio", "Why Fathom"],
            ["/#services", "Services"],
            ["/#work", "Our work"],
            ["/our-team/", "Team"],
            ["/blog/", "Blog"],
            ["/#contact", "Contact"],
          ] as const
        ).map(([id, label]) => (
          <Link key={id} href={id} onClick={() => toggle(false)}>
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function FooterLogo() {
  const link = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const node = link.current;
    if (!node || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          node.dataset.entered = "true";
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <Link ref={link} href="/" aria-label="Fathom home" className={s.signature}>
      <Wordmark />
    </Link>
  );
}

export function StudioCursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cursor = ref.current;
    if (!cursor) return;
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let x = 0,
      y = 0,
      targetX = 0,
      targetY = 0,
      frame = 0;
    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      if (cursor) cursor.hidden = true;
    }
    function draw() {
      if (!cursor) return;
      x += (targetX - x) * 0.23;
      y += (targetY - y) * 0.23;
      cursor.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      frame =
        Math.hypot(targetX - x, targetY - y) > 0.3
          ? requestAnimationFrame(draw)
          : 0;
    }
    function move(event: PointerEvent) {
      const target = event.target;
      if (
        !cursor ||
        !media.matches ||
        event.pointerType !== "mouse" ||
        event.buttons ||
        !(target instanceof Element) ||
        target.closest("input,textarea,select,[contenteditable]")
      ) {
        hide();
        return;
      }
      const art = target.closest(
        "a:has(img), a:has(svg), article:has(a):has(img)",
      );
      const action = target.closest("button,a");
      cursor.dataset.kind = art ? "art" : action ? "link" : "dot";
      targetX = event.clientX + (art ? 22 : 14);
      targetY = event.clientY + (art ? 22 : 14);
      if (cursor.hidden) {
        x = targetX;
        y = targetY;
        cursor.hidden = false;
      }
      if (!frame) frame = requestAnimationFrame(draw);
    }
    media.addEventListener("change", hide);
    window.addEventListener("pointermove", move);
    window.addEventListener("blur", hide);
    window.addEventListener("scroll", hide);
    document.documentElement.addEventListener("pointerleave", hide);
    document.addEventListener("keydown", hide);
    return () => {
      hide();
      media.removeEventListener("change", hide);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", hide);
      window.removeEventListener("scroll", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.removeEventListener("keydown", hide);
    };
  }, []);
  return (
    <div ref={ref} className={s.cursor} aria-hidden="true" hidden>
      <span>↗</span>
    </div>
  );
}
