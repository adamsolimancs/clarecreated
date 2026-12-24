import { favoriteVideos } from "@/app/lib/site";
import { getRecipesForPage } from "@/app/lib/recipes/get-recipes";
import { youtubeCover } from "@/app/lib/recipes/youtube-feed";
import { DealsSection } from "@/app/ui/home/DealsSection";
import { FeedWall, WALL_SIZE } from "@/app/ui/home/FeedWall";
import { Intro } from "@/app/ui/home/Intro";
import { SeriesSection } from "@/app/ui/home/SeriesSection";

export const revalidate = 1800;

const favorites = favoriteVideos.map(({ id, title }) => ({
  id,
  title,
  url: `https://www.youtube.com/watch?v=${id}`,
  cover: youtubeCover(id),
}));

export default async function HomePage() {
  const result = await getRecipesForPage();
  const latest = result.status === "ok" ? result.recipes.slice(0, WALL_SIZE) : [];
  const fillers = favorites.filter(({ id }) => !latest.some((recipe) => recipe.id === id));

  return (
    <>
      <FeedWall recipes={[...latest, ...fillers].slice(0, WALL_SIZE)} />
      <Intro />
      <SeriesSection />
      <DealsSection />
    </>
  );
}
