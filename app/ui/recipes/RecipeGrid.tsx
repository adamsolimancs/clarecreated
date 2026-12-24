import type { Recipe } from "@/app/lib/recipes/types";
import { RecipeCard, RecipeCardSkeleton } from "./RecipeCard";

const gridClasses = "grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 xl:grid-cols-5";
const coverSizes = "(min-width: 1280px) 240px, (min-width: 1024px) 24vw, (min-width: 640px) 31vw, 46vw";

/** Covers likely to be on screen before any scrolling. */
const PRIORITY_COUNT = 2;

export function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  return (
    <ul className={gridClasses}>
      {recipes.map((recipe, index) => (
        <li key={recipe.id} style={{ viewTransitionName: `recipe-${recipe.id}` }}>
          <RecipeCard recipe={recipe} sizes={coverSizes} headingLevel="h2" priority={index < PRIORITY_COUNT} />
        </li>
      ))}
    </ul>
  );
}

/** Same grid and card shapes as the real thing, so nothing jumps when recipes arrive. */
export function RecipeGridSkeleton({ count = 10 }: { count?: number }) {
  return (
    <div className={gridClasses}>
      {Array.from({ length: count }, (_, index) => (
        <RecipeCardSkeleton key={index} />
      ))}
    </div>
  );
}
