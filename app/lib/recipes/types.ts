export type RecipeCategory = "breakfast" | "dessert" | "drinks" | "snacks" | "high protein";

export type Cover = {
  src: string;
  /** Tried when `src` fails to load. */
  fallbackSrc?: string;
};

export type Recipe = {
  id: string;
  title: string;
  url: string;
  /** ISO 8601, kept as a string so it survives JSON and the server/client boundary. */
  publishedAt: string;
  cover: Cover;
  categories: RecipeCategory[];
};

/** An empty `recipes` list is a successful response with nothing in it, not an error. */
export type RecipesResult = { status: "ok"; recipes: Recipe[] } | { status: "error" };
