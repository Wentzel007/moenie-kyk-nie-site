export type RulePart = { blood: boolean; text: string };

/** Colours only the lowercase rule "moenie kyk nie", never the game title. */
export function ruleParts(text: string): RulePart[] {
  return text.split(/(moenie kyk nie)/g).map((part) => ({
    blood: part === 'moenie kyk nie',
    text: part,
  }));
}
