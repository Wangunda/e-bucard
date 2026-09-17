import type { Locale } from "../config";
import en, { type Dictionary } from "./en";
import fr from "./fr";
import ar from "./ar";
import sw from "./sw";
import pt from "./pt";

export type { Dictionary };

export const dictionaries: Record<Locale, Dictionary> = { en, fr, ar, sw, pt };
