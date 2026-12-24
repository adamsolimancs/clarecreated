import { Play } from "lucide-react";
import { cn } from "@/app/lib/utils";
import type { Recipe } from "@/app/lib/recipes/types";
import { CoverImage } from "@/app/ui/components/CoverImage";
import { ExternalLink } from "@/app/ui/components/ExternalLink";
import { Skeleton } from "@/app/ui/components/Skeleton";

type RecipeCardProps = {
  recipe: Pick<Recipe, "title" | "url" | "cover">;
  sizes: string;
  headingLevel?: "h2" | "h3";
  priority?: boolean;
  coverClassName?: string;
  titleClassName?: string;
};

export function RecipeCard({
  recipe,
  sizes,
  headingLevel: Heading = "h3",
  priority,
  coverClassName,
  titleClassName,
}: RecipeCardProps) {
  return (
    <article className="group relative rounded-xl has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-blueberry">
      <div className={cn("relative aspect-[9/14] overflow-hidden rounded-xl", coverClassName)}>
        <CoverImage
          cover={recipe.cover}
          sizes={sizes}
          priority={priority}
          className="absolute inset-0"
          imageClassName="transition-transform duration-500 ease-settle group-hover:scale-[1.04]"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 left-2.5 grid size-9 place-items-center rounded-full bg-sheet text-blueberry transition-[background-color,color,transform] duration-200 ease-settle group-hover:scale-110 group-hover:bg-matcha group-hover:text-white group-active:scale-95"
        >
          <Play className="size-4 translate-x-px fill-current" />
        </span>
      </div>

      <Heading className={cn("mt-2.5 text-[0.95rem] leading-snug font-semibold sm:text-base", titleClassName)}>
        {/* The link stretches over the whole card, so there is one link and one tab stop. */}
        <ExternalLink href={recipe.url} className="outline-none after:absolute after:inset-0">
          {recipe.title}
        </ExternalLink>
      </Heading>
    </article>
  );
}

export function RecipeCardSkeleton() {
  return (
    <div>
      <Skeleton className="aspect-[9/14] rounded-xl" />
      <Skeleton className="mt-3.5 h-4 w-11/12" />
      <Skeleton className="mt-2 h-4 w-1/2" />
    </div>
  );
}
