// Posters, shown as a small strip at the end of Selected work.
// Images live in src/assets/design/, with collaborators' names painted out.
// cv-kkn.webp is the KKN CV exported from Canva; the PNG exports stay local.
import type { ImageMetadata } from 'astro';
import cv from '../assets/design/cv-kkn.webp';
import exist from '../assets/design/exist-2025.webp';
import insomnai from '../assets/design/insomnai.webp';
import javex from '../assets/design/javex.webp';
import website from '../assets/design/website.png';

/** Public Drive folder with more graphic design, illustration and pixel art. */
export const designFolder = 'https://drive.google.com/drive/folders/1mWbyEiBKyEDjdNQnvfjRwKFQ_Nh-_Gtk?usp=sharing';

export interface Poster {
  title: string;
  context: string;
  image: ImageMetadata;
  alt: string;
  /** Landscape image: takes two columns instead of one. */
  wide?: boolean;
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
  {
    title: 'CV (no template)',
    context: 'Canva, 2026',
    image: cv,
    alt: 'One-page CV in Indonesian with a navy header and round photo. A thick blue line runs from the photo down the page, with a dot marking each job and project. Done from scratch without any template',
  },
  {
    title: 'This website',
    context: 'Design and code, 2026',
    image: website,
    wide: true,
    alt: 'Home page of this site in its dark theme: Anders Tan in large condensed capitals beside three overlapping red, green and blue discs, with Dorothy’s dialogue box in the corner.',
  },
];
