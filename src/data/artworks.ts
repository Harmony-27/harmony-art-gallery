export interface Artwork {
  id: string;
  title: string;
  imageUrl: string;
  date: string;
}

// Starts completely empty so only Harmony's uploaded drawings appear
export const initialArtworks: Artwork[] = [];
