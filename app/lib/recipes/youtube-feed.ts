import { XMLParser } from "fast-xml-parser";
import type { Cover, Recipe, RecipeCategory } from "./types";

type FeedEntry = {
  "yt:videoId"?: string;
  title?: string;
  published?: string;
  link?: { "@_href"?: string };
  "media:group"?: { "media:description"?: string };
};

const HASHTAG = /#[\p{L}\p{N}_]+/gu;

const NOT_A_RECIPE = /\bvlog\b|\bgiveaway\b|\bsponsored\b|#ad\b/i;

const CATEGORY_PATTERNS: Array<[RecipeCategory, RegExp]> = [
  ["breakfast", /breakfast|bagel|\boats\b|toast|\bwaffle|pancake/i],
  ["dessert", /dessert|sweettooth|cookie|brownie|cupcake|\bcake|ice cream|sorbet|chocolate covered/i],
  ["drinks", /drink|espresso|latte|lemonade|smoothie|affogato/i],
  ["snacks", /snack/i],
  ["high protein", /protein/i],
];

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  parseTagValue: false,
  isArray: (name) => name === "entry",
});

export const youtubeCover = (videoId: string): Cover => ({
  // "oardefault" is the full portrait frame of a Short. Landscape videos only have "hqdefault".
  src: `https://i.ytimg.com/vi/${videoId}/oardefault.jpg`,
  fallbackSrc: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
});

const tidy = (value: string) => value.replace(/\s+/g, " ").trim();

/** Video titles carry hashtags and platform notes that read badly as a recipe name. */
export const cleanTitle = (rawTitle: string) => {
  const withoutTags = rawTitle.replace(HASHTAG, "");
  const segments = withoutTags.split("|").map(tidy).filter(Boolean);
  const name = segments.at(-1) ?? "";

  return (
    tidy(name.replace(/\brecipe on my (instagram|insta|ig)\b.*$/iu, "").replace(/\bshorts?\s*$/i, "")) || "new recipe"
  );
};

export function parseFeed(xml: string): Recipe[] {
  const feed = parser.parse(xml)?.feed;
  if (!feed) throw new Error("Response is not a YouTube feed");

  const entries: FeedEntry[] = feed.entry ?? [];

  return entries.flatMap((entry) => {
    const id = entry["yt:videoId"];
    const url = entry.link?.["@_href"];
    if (!id || !url || !entry.published) return [];

    const rawTitle = entry.title ?? "";
    const description = entry["media:group"]?.["media:description"] ?? "";
    // Only hashtags from the description: its prose mentions foods the video is not about.
    const topic = [rawTitle, ...(description.match(HASHTAG) ?? [])].join(" ");
    if (NOT_A_RECIPE.test(topic)) return [];

    return {
      id,
      title: cleanTitle(rawTitle),
      url,
      publishedAt: entry.published,
      cover: youtubeCover(id),
      categories: CATEGORY_PATTERNS.filter(([, pattern]) => pattern.test(topic)).map(([category]) => category),
    };
  });
}

export function mergeRecipes(lists: Recipe[][]): Recipe[] {
  const unique = new Map(lists.flat().map((recipe) => [recipe.id, recipe]));
  return [...unique.values()].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}
