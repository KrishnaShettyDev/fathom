import Image from "next/image";
export function EditorialImage({
  name,
  alt,
  width,
  height,
  lead = false,
  sizes = "(max-width: 700px) 100vw, 50vw",
}: {
  name: string;
  alt: string;
  width: number;
  height: number;
  lead?: boolean;
  sizes?: string;
}) {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`/images/${name}-480.webp 480w, /images/${name}-960.webp 960w, /images/${name}-1600.webp 1600w`}
        sizes={sizes}
      />
      <Image
        src={`/images/${name}-960.webp`}
        width={width}
        height={height}
        alt={alt}
        loading={lead ? "eager" : "lazy"}
        fetchPriority={lead ? "high" : "auto"}
        unoptimized
      />
    </picture>
  );
}
