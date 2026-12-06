"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import * as mealdbClient from "../../mealdb/client";
import * as recipesClient from "../../recipes/client";
import RecipeRow from "../../recipes/RecipeRow";
import type { Recipe } from "../../recipes/types";
import Section from "../Section";

// /Italian, /Mexican, ...: Simmer chef recipes for that cuisine first, then TheMealDB's.
export default function CuisinePage() {
  const { cuisine: param } = useParams<{ cuisine: string }>();
  const cuisine = decodeURIComponent(param);
  // key makes the lists start fresh (and show "Loading…") whenever the cuisine changes
  return <CuisineRecipes key={cuisine} cuisine={cuisine} />;
}

function CuisineRecipes({ cuisine }: { cuisine: string }) {
  const [chefRecipes, setChefRecipes] = useState<Recipe[] | null>(null);
  const [meals, setMeals] = useState<Recipe[] | null>(null);
  useEffect(() => {
    recipesClient
      .findChefRecipes()
      .then((all) => setChefRecipes(all.filter((r) => r.area?.toLowerCase() === cuisine.toLowerCase())))
      .catch(() => setChefRecipes([]));
    mealdbClient.findMealsByCuisine(cuisine).then(setMeals).catch(() => setMeals([]));
  }, [cuisine]);

  const nothingFound = chefRecipes?.length === 0 && meals?.length === 0;

  return (
    <>
      <h1 className="mb-3 text-xl font-bold">{cuisine} recipes</h1>
      {nothingFound ? (
        <p>
          No recipes found for &ldquo;{cuisine}&rdquo;. <Link href="/" className="underline">Back to all recipes</Link>
        </p>
      ) : (
        <>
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
            {meals?.length === 0 && <p>TheMealDB has no {cuisine} recipes.</p>}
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
