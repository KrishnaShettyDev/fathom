import { EditorialImage } from "./editorial-image";
import { artworkDimensions, type ArtworkName } from "../lib/artworks";
export function Artwork({
  name,
  alt,
  lead = false,
  sizes = "(max-width: 700px) 100vw, 50vw",
}: {
  name: ArtworkName;
  alt: string;
  lead?: boolean;
  sizes?: string;
}) {
  const { width, height } = artworkDimensions[name];
  return (
    <EditorialImage
      name={`studio-${name}`}
      alt={alt}
      width={width}
      height={height}
      lead={lead}
      sizes={sizes}
    />
  );
}
