"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { socials } from "@/app/lib/site";
import type { Recipe, RecipesResult } from "@/app/lib/recipes/types";
import { Button } from "@/app/ui/components/button";
import { ExternalLink } from "@/app/ui/components/ExternalLink";
import { StatusMessage } from "@/app/ui/components/StatusMessage";
import { CategoryFilter, type CategoryChoice } from "./CategoryFilter";
import { RecipeGrid, RecipeGridSkeleton } from "./RecipeGrid";

type BrowserState = RecipesResult | { status: "loading" };

const matches = (recipe: Recipe, choice: CategoryChoice) => choice === "all" || recipe.categories.includes(choice);

const countRecipes = (recipes: Recipe[]) => (choice: CategoryChoice) =>
  recipes.filter((recipe) => matches(recipe, choice)).length;

const describe = (count: number) => `${count} ${count === 1 ? "recipe" : "recipes"}`;

/** Runs the update inside a view transition where the browser and the visitor's settings allow it. */
function withTransition(update: () => void) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !document.startViewTransition) return update();
  document.startViewTransition(() => flushSync(update));
}

const followActions = (
  <>
    {socials.slice(0, 2).map(({ platform, name, href }) => (
      <Button key={platform} asChild variant="outline">
        <ExternalLink href={href}>Open {name}</ExternalLink>
      </Button>
    ))}
  </>
);

export function RecipeBrowser({ initial }: { initial: RecipesResult }) {
  const [state, setState] = useState<BrowserState>(initial);
  const [choice, setChoice] = useState<CategoryChoice>("all");
  const [announcement, setAnnouncement] = useState("");
  const region = useRef<HTMLDivElement>(null);

  const retry = async () => {
    setState({ status: "loading" });
    setAnnouncement("Loading recipes");
    // The button that was just pressed is about to disappear, so hand focus to the region around it.
    region.current?.focus();

    const result = await fetch("/api/recipes")
      .then((response) => response.json() as Promise<RecipesResult>)
      .catch((): RecipesResult => ({ status: "error" }));

    setState(result);
    // The error message is an alert and announces itself.
    setAnnouncement(result.status === "ok" ? `${describe(result.recipes.length)} loaded` : "");
  };

  const select = (next: CategoryChoice, count: number) => {
    if (next === choice) return;
    withTransition(() => setChoice(next));
    setAnnouncement(`Showing ${describe(count)}`);
  };

  const renderContent = () => {
    if (state.status === "loading") return <RecipeGridSkeleton />;

    if (state.status === "error") {
      return (
        <StatusMessage
          tone="error"
          title="recipes didn’t load"
          actions={
            <>
              <Button onClick={retry}>Try again</Button>
              {followActions}
            </>
          }
        >
          The recipe feed isn’t responding right now. Try again, or find every recipe on Clare’s socials.
        </StatusMessage>
      );
    }

    if (state.recipes.length === 0) {
      return (
        <StatusMessage title="no recipes here yet" actions={followActions}>
          New recipes show up here as soon as Clare posts them. Until then, there are plenty on Instagram and TikTok.
        </StatusMessage>
      );
    }

    const count = countRecipes(state.recipes);

    return (
      <div className="flex flex-col gap-8">
        <CategoryFilter
          selected={choice}
          counts={{
            all: count("all"),
            breakfast: count("breakfast"),
            dessert: count("dessert"),
            drinks: count("drinks"),
            snacks: count("snacks"),
            "high protein": count("high protein"),
          }}
          onSelect={(next) => select(next, count(next))}
        />
        <RecipeGrid recipes={state.recipes.filter((recipe) => matches(recipe, choice))} />
      </div>
    );
  };

  return (
    <div ref={region} tabIndex={-1} aria-busy={state.status === "loading"}>
      <p role="status" className="sr-only">
        {announcement}
      </p>
      {renderContent()}
    </div>
  );
}
