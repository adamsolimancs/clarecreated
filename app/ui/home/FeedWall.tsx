import Image from "next/image";
import { Music } from "lucide-react";
import clare from "@/public/clare.jpeg";
import { cn } from "@/app/lib/utils";
import { kitchenPlaylist } from "@/app/lib/site";
import type { Recipe } from "@/app/lib/recipes/types";
import { ExternalLink } from "@/app/ui/components/ExternalLink";
import { RecipeCard } from "@/app/ui/recipes/RecipeCard";

/** Desktop shows two covers either side of Clare. Phones show the first two beside her. */
export const WALL_SIZE = 4;

const placement = [
  "col-start-2 row-start-1 md:col-start-1",
  "col-start-2 row-start-2 md:col-start-2 md:row-start-1",
  "hidden md:col-start-4 md:block",
  "hidden md:col-start-5 md:block",
];

const coverSizes = "(min-width: 768px) 18vw, 40vw";
// Wider than her column: the landscape photo is scaled to the column's height, then cropped.
const clareSizes = "(min-width: 768px) 48vw, 120vw";

export function FeedWall({ recipes }: { recipes: Pick<Recipe, "id" | "title" | "url" | "cover">[] }) {
  return (
    <ul
      aria-label="Clare and her latest recipes"
      className="grid grid-cols-[1.55fr_1fr] gap-1.5 md:grid-cols-[1fr_1fr_1.75fr_1fr_1fr] md:gap-2"
    >
      {recipes.slice(0, WALL_SIZE).map((recipe, index) => (
        <li key={recipe.id} className={cn("md:row-start-1", placement[index])}>
          <RecipeCard
            recipe={recipe}
            sizes={coverSizes}
            priority={index < 2}
            coverClassName="aspect-auto h-[clamp(6rem,12svh,10rem)] rounded-none md:h-[clamp(14rem,min(44svh,28vw),30rem)]"
            titleClassName="mt-2 px-2 pb-2.5 text-sm md:px-3 lg:text-base"
          />
        </li>
      ))}

      <li className="relative col-start-1 row-span-2 row-start-1 min-h-full overflow-hidden md:col-start-3 md:row-span-1 md:h-[clamp(18rem,min(58svh,37vw),40rem)]">
        <Image
          src={clare}
          alt="Clare in a pink floral dress on the front steps of an ivy-covered brownstone"
          fill
          priority
          placeholder="blur"
          sizes={clareSizes}
          className="object-cover object-[64%_50%]"
        />
        <ExternalLink
          href={kitchenPlaylist.href}
          className="absolute bottom-1.5 left-1.5 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-sheet px-3 text-[0.8125rem] font-semibold sm:bottom-2.5 sm:left-2.5 sm:gap-2 sm:px-4 sm:text-sm transition-colors duration-200 hover:bg-petal"
        >
          <Music aria-hidden="true" className="size-4 shrink-0" />
          <span className="sr-only">Playlist: </span>
          {kitchenPlaylist.title}
        </ExternalLink>
      </li>
    </ul>
  );
}
