// John GaM-LAB, the character who announced the KOMATIK game division's
// learning sessions. To add a drawing, drop it in src/assets/john/ and list it.
import type { ImageMetadata } from 'astro';
import welcome from '../assets/john/welcome.webp';
import godot from '../assets/john/godot.webp';
import stopwatch from '../assets/john/stopwatch.webp';
import sixSeven from '../assets/john/six-seven.webp';
import jump from '../assets/john/jump.webp';
import comic from '../assets/john/comic.webp';
import magnifier from '../assets/john/magnifier.webp';
import apology from '../assets/john/apology.webp';
import memories from '../assets/john/memories.webp';

export const john: { image: ImageMetadata; alt: string }[] = [
  { image: welcome, alt: 'John grinning and pointing at a sign that reads “Welcome to GaM-LAB”.' },
  { image: godot, alt: 'John, startled, pointing up at the Godot robot logo.' },
  { image: stopwatch, alt: 'John holding a pocket watch beside one eye and tapping its face.' },
  { image: sixSeven, alt: 'John beaming, both hands held out with the palms up.' },
  { image: jump, alt: 'John leaping with one fist in the air.' },
  {
    image: comic,
    alt: 'A comic page. John is stunned to be called John GaM-LAB, until he is reminded that his name is John and he is in GaM-LAB.',
  },
  { image: magnifier, alt: 'John eyeing another character through a magnifying glass.' },
  { image: apology, alt: 'A parody video page in which John, in a hotel room, apologises for a lapse in judgement.' },
  { image: memories, alt: 'A painted scene of John with closed eyes, held by someone in a Godot shirt.' },
];
