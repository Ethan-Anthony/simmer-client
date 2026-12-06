"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import * as cuisinesClient from "../../cuisines/client";
import type { Cuisine } from "../../cuisines/client";
import * as mealdbClient from "../../mealdb/client";
import * as recipesClient from "../../recipes/client";
import RecipeRow from "../../recipes/RecipeRow";
import type { Recipe } from "../../recipes/types";
import Section from "../Section";

export default function SearchPage() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <Search />
    </Suspense>
  );
}

function Search() {
  const criteria = (useSearchParams().get("criteria") ?? "").trim();
  if (!criteria) {
    return <p>Type something in the search bar above to find recipes.</p>;
  }
  // key makes the results start fresh whenever the search changes
  return <SearchResults key={criteria} criteria={criteria} />;
}

function SearchResults({ criteria }: { criteria: string }) {
  const [chefRecipes, setChefRecipes] = useState<Recipe[] | null>(null);
  const [meals, setMeals] = useState<Recipe[] | null>(null);
  const [cuisines, setCuisines] = useState<Cuisine[]>([]);
  useEffect(() => {
    recipesClient.findChefRecipes(criteria).then(setChefRecipes).catch(() => setChefRecipes([]));
    mealdbClient.searchMeals(criteria).then(setMeals).catch(() => setMeals([]));
    cuisinesClient
      .findCuisines()
      .then((all) => setCuisines(cuisinesClient.matchCuisines(all, criteria)))
      .catch(() => setCuisines([]));
  }, [criteria]);

  const nothingFound = chefRecipes?.length === 0 && meals?.length === 0 && cuisines.length === 0;

  return (
    <>
      <h1 className="mb-3 text-xl font-bold">Results for &ldquo;{criteria}&rdquo;</h1>
      {nothingFound ? (
        <p>
          No recipes match &ldquo;{criteria}&rdquo;. Try another word, or{" "}
          <Link href="/" className="underline">browse by cuisine</Link>.
        </p>
      ) : (
        <>
          {cuisines.length > 0 && (
            <Section title="Cuisines">
              <ul>
                {cuisines.map((c) => (
                  <li key={c.name} className="py-1">
                    <Link href={`/${encodeURIComponent(c.name)}`} className="underline">
                      {c.name}
                    </Link>{" "}
                    ({c.recipeCount} {c.recipeCount === 1 ? "recipe" : "recipes"})
                  </li>
                ))}
              </ul>
            </Section>
          )}
          {chefRecipes && chefRecipes.length > 0 && (
            <Section title="From Simmer chefs">
              <ul>
                {chefRecipes.map((recipe) => (
                  <RecipeRow key={recipe._id} recipe={recipe} />
                ))}
              </ul>
            </Section>
          )}
          <Section title="From TheMealDB">
            {!meals && <p>Loading…</p>}
            {meals?.length === 0 && <p>No TheMealDB recipes match.</p>}
            <ul>
              {meals?.map((recipe) => (
                <RecipeRow key={recipe.mealId} recipe={recipe} />
              ))}
            </ul>
          </Section>
        </>
      )}
    </>
  );
}
