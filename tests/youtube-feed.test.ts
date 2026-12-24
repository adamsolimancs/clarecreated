import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { cleanTitle, mergeRecipes, parseFeed } from "../app/lib/recipes/youtube-feed.ts";

const xml = readFileSync(new URL("./fixtures/youtube-feed.xml", import.meta.url), "utf8");
const recipes = parseFeed(xml);
const byId = (id: string) => recipes.find((recipe) => recipe.id === id);

test("skips vlogs and entries it cannot link to", () => {
  assert.deepEqual(
    recipes.map((recipe) => recipe.id),
    ["ObyriEIfz4U", "oQwfZzrhKcA", "5iqJQA_yg7c"],
  );
});

test("turns video titles into recipe names", () => {
  assert.equal(byId("ObyriEIfz4U")?.title, "brown sugar shaken espresso");
  assert.equal(byId("oQwfZzrhKcA")?.title, "the 5 best avocado toast 🥑");
  assert.equal(byId("5iqJQA_yg7c")?.title, "chocolate & strawbb overnight oats 🍓🍫");
  assert.equal(cleanTitle("yummy pickle cream cheese bagel recipe shorts"), "yummy pickle cream cheese bagel recipe");
});

test("keeps something readable when a title is only hashtags", () => {
  assert.equal(cleanTitle("#shorts #food"), "new recipe");
});

test("categorises from the title and hashtags, not from prose", () => {
  assert.deepEqual(byId("oQwfZzrhKcA")?.categories, ["breakfast", "snacks"]);
  assert.deepEqual(byId("ObyriEIfz4U")?.categories, ["drinks"]);
  assert.deepEqual(byId("5iqJQA_yg7c")?.categories, ["breakfast"]);
});

test("uses the portrait cover, with the standard one as backup", () => {
  assert.deepEqual(byId("5iqJQA_yg7c")?.cover, {
    src: "https://i.ytimg.com/vi/5iqJQA_yg7c/oardefault.jpg",
    fallbackSrc: "https://i.ytimg.com/vi/5iqJQA_yg7c/hqdefault.jpg",
  });
});

test("merges feeds newest first without duplicates", () => {
  assert.deepEqual(
    mergeRecipes([recipes, recipes]).map((recipe) => recipe.id),
    ["oQwfZzrhKcA", "ObyriEIfz4U", "5iqJQA_yg7c"],
  );
});

test("an empty channel is empty, not an error", () => {
  assert.deepEqual(parseFeed('<feed xmlns="http://www.w3.org/2005/Atom"><title>clare</title></feed>'), []);
});

test("rejects a response that is not a feed", () => {
  assert.throws(() => parseFeed("<!DOCTYPE html><html><body>Not found</body></html>"), /not a YouTube feed/);
});
