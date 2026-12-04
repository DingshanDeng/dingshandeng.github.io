import type { ImageMetadata } from 'astro';

// Every image placed in src/assets/photography/gallery/ appears in the gallery,
// sorted by filename. Name files descriptively — the name becomes the alt text:
//   01-vermilion-flycatcher-tucson.jpg  ->  "Vermilion flycatcher tucson"
const modules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/photography/gallery/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

function altFromPath(path: string): string {
  const name = path
    .split('/')
    .pop()!
    .replace(/\.[^.]+$/, '') // extension
    .replace(/^\d+[-_ ]*/, '') // leading sort number
    .replace(/[-_]+/g, ' ')
    .trim();
  return name ? name[0].toUpperCase() + name.slice(1) : 'Photograph by Dingshan Deng';
}

export const photos = Object.entries(modules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, mod]) => ({ src: mod.default, alt: altFromPath(path) }));
