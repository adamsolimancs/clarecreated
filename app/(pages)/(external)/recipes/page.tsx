import { pageMetadata } from "@/app/lib/metadata";
import { getRecipesForPage } from "@/app/lib/recipes/get-recipes";
import { RecipeBrowser } from "@/app/ui/recipes/RecipeBrowser";

export const metadata = pageMetadata({
  title: "Recipes",
  description:
    "Browse ClareCreated recipes, including quick meals, baking favorites, and easy ideas for everyday cooking.",
  path: "/recipes",
});

export const revalidate = 1800;

export default async function RecipesPage() {
  const result = await getRecipesForPage();

  return (
    <div className="page-gutter pt-6 pb-16 sm:pt-10 sm:pb-24">
      <div className="mx-auto max-w-7xl">
        <h1 className="font-display text-5xl leading-none tracking-[-0.01em] sm:text-7xl">recipes</h1>
        <p className="mt-3 mb-8 text-lg text-blueberry-soft sm:mb-10">cook along with clare’s latest videos.</p>
        <RecipeBrowser initial={result} />
      </div>
    </div>
  );
}
