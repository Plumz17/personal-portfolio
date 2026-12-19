// Pixel art, shown under the drawings in Graphic design. Only list pieces I drew:
// no rooms, backgrounds or splash art. To add one, put the sprites on a flat
// 16:9 colour, scale up by a whole number (nearest neighbour, about 1200px
// wide), save as lossless WebP in src/assets/pixel/ and list it here.
import type { ImageMetadata } from 'astro';
import battleIcons from '../assets/pixel/battle-icons.webp';
import buttons from '../assets/pixel/buttons.webp';
import guineaPig from '../assets/pixel/guinea-pig.webp';
import monkey from '../assets/pixel/monkey.webp';
import monsters from '../assets/pixel/monsters.webp';
import students from '../assets/pixel/students.webp';

export const pixelArt: { game: string; image: ImageMetadata; alt: string }[] = [
  {
    game: 'Off Course!',
    image: guineaPig,
    alt: 'A tiny brown guinea pig with a white band, next to the same guinea pig inside a clear ball.',
  },
  {
    game: '31 Days',
    image: students,
    alt: 'Four high school students standing in a row, three of them in uniform.',
  },
  {
    game: 'Phase Reveal',
    image: monkey,
    alt: 'A monkey walking in a green mask, carrying a metal cube and lying knocked out, above red, green and blue smiling masks.',
  },
  {
    game: '31 Days',
    image: monsters,
    alt: 'Four battle enemies in crimson and cream: a skull-headed beast, a pale figure with flies, a smoke spirit and a burnt tree.',
  },
  {
    game: '31 Days',
    image: battleIcons,
    alt: 'Six square action icons: a sword, a shield, sparkles, an eye, a bag and a running figure.',
  },
  {
    game: 'Off Course!',
    image: buttons,
    alt: 'Red start, credits and loop buttons with hazard-stripe borders, an exit sign and a level 1 label.',
  },
];
