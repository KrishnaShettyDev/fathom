import dimensions from "./artwork-dimensions.json";
export type ArtworkName = keyof typeof dimensions;
export const artworkDimensions = dimensions;
