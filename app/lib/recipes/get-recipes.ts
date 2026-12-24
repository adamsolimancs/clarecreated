import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { series, youtubeChannelId } from "@/app/lib/site";
import type { Recipe, RecipesResult } from "./types";
import { mergeRecipes, parseFeed } from "./youtube-feed";

const REVALIDATE_SECONDS = 60 * 30;
const TIMEOUT_MS = 8000;

const channelFeed = `https://www.youtube.com/feeds/videos.xml?channel_id=${youtubeChannelId}`;
// The channel feed only holds the latest 15 videos. The series playlists add older favorites.
const seriesFeeds = series.map(
  ({ playlistId }) => `https://www.youtube.com/feeds/videos.xml?playlist_id=${playlistId}`,
);

/** Resolves to null on failure, so one bad feed never hides the others. */
async function loadFeed(url: string): Promise<Recipe[] | null> {
  try {
    const response = await fetch(url, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`${url} responded with ${response.status}`);
    return parseFeed(await response.text());
  } catch (error) {
    console.error("[recipes]", error);
    return null;
  }
}

async function loadRecipes() {
  const [channel, ...playlists] = await Promise.all([channelFeed, ...seriesFeeds].map(loadFeed));
  const loaded = [channel, ...playlists].filter((feed) => feed !== null);
  const result: RecipesResult =
    loaded.length > 0 ? { status: "ok", recipes: mergeRecipes(loaded) } : { status: "error" };

  return { result, hasLatest: channel !== null };
}

/** Whatever could be loaded right now. An error only when every feed failed. */
export async function getRecipes(): Promise<RecipesResult> {
  return (await loadRecipes()).result;
}

/**
 * For statically regenerated pages. When a regeneration throws, Next.js keeps serving the last
 * good page, which beats replacing it with an error or with a few old playlist videos. A build
 * has no earlier page to keep, so it takes whatever loaded.
 */
export async function getRecipesForPage(): Promise<RecipesResult> {
  const { result, hasLatest } = await loadRecipes();
  const hasEarlierPage = process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== PHASE_PRODUCTION_BUILD;

  if (!hasLatest && hasEarlierPage) {
    throw new Error("The latest recipes are unavailable, keeping the last generated page");
  }
  return result;
}
