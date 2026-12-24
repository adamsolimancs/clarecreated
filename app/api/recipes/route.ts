import { getRecipes } from "@/app/lib/recipes/get-recipes";

/** Backs the "try again" button on /recipes. */
export async function GET() {
  const result = await getRecipes();

  return Response.json(result, {
    status: result.status === "ok" ? 200 : 502,
    headers: { "Cache-Control": "no-store" },
  });
}
