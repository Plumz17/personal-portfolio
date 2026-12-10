// Posters, shown as a small strip at the end of Selected work.
// Images live in src/assets/design/, with collaborators' names painted out.
import type { ImageMetadata } from 'astro';
import exist from '../assets/design/exist-2025.webp';
import insomnai from '../assets/design/insomnai.webp';
import javex from '../assets/design/javex.webp';

export interface Poster {
  title: string;
  context: string;
  image: ImageMetadata;
  alt: string;
}

export const posters: Poster[] = [
  {
    title: 'EXIST 2025',
    context: 'Deep Learning, 2026',
    image: exist,
    alt: 'Teal research poster titled EXIST 2025, on detecting sexism in tweets with deep learning, with sections for background, data, method, results and conclusions.',
  },
  {
    title: 'InsomnAI',
    context: 'AI, 2025',
    image: insomnai,
    alt: 'Dark purple poster for InsomnAI, a sleep app, showing five phone screens linked to descriptions of their features.',
  },
  {
    title: 'JavEx',
    context: 'High school ILP',
    image: javex,
    alt: 'Navy and pink research poster for JavEx, an app that transliterates Javanese script, with method diagrams and survey results.',
  },
];
