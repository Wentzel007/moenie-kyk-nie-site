import en from '../content/en.json';
import af from '../content/af.json';
import type { Lang } from '../config';

export type Copy = typeof en;

function asCopy(value: Copy): Copy {
  return value;
}

const copies = {
  en,
  af: asCopy(af),
} as const;

export function getCopy(lang: Lang): Copy {
  return copies[lang];
}
