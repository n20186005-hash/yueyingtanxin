import content from './nearby-editorial.json';

export interface AttractionPhoto {
  path: string;
  width: number;
  height: number;
  credit: string;
  license: string;
  licenseURL: string;
  source: string;
  alt: string;
  processing?: string;
}

export interface Editorial {
  management: string;
  managementSource: { label: string; url: string };
  history: string;
  details: string;
  walk: string[];
  travel: string;
  photoTips: string;
  faq: { question: string; answer: string };
  map: { name: string; placeId: string; latitude: number; longitude: number };
  extraPhotos?: AttractionPhoto[];
}

export const editorials: Record<string, Editorial> = content;

export function attractionMap(editorial: Editorial, address: string) {
  const query = new URLSearchParams({
    api: '1',
    query: `${editorial.map.name} ${address}`,
    query_place_id: editorial.map.placeId,
  });
  return `https://www.google.com/maps/search/?${query}`;
}
