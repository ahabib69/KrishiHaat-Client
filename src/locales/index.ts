import type { Language } from "@/lib/language";
import { bn } from "./bn";
import { en } from "./en";
import type { Dictionary } from "./en";

// Every piece of text the site shows, once in English and once in Bangla.
// The English dictionary decides the shape; TypeScript reports a Bangla text that is missing.
export const dictionaries: Record<Language, Dictionary> = { en, bn };
