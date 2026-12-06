"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import * as mealdbClient from "../../mealdb/client";
import * as recipesClient from "../../recipes/client";
import RecipeDetails from "../../recipes/RecipeDetails";
import RecipeInteractions from "../../recipes/RecipeInteractions";
import type { Recipe } from "../../recipes/types";

// /details/52772 — a TheMealDB recipe: details from TheMealDB, reviews and favorites from Simmer.
export default function MealDetailsPage() {
  const { mealId } = useParams<{ mealId: string }>();
  return <MealDetails key={mealId} mealId={mealId} />;
}

function MealDetails({ mealId }: { mealId: string }) {
  // undefined = still loading, null = doesn't exist
  const [meal, setMeal] = useState<Recipe | null | undefined>(undefined);
  const [record, setRecord] = useState<Recipe | null | undefined>(undefined);
  const [error, setError] = useState("");

  useEffect(() => {
    mealdbClient
      .findMealById(mealId)
      .then(setMeal)
      .catch(() => setError("Couldn't reach TheMealDB. Try reloading in a moment."));
    // Simmer's record for this recipe exists once someone has reviewed or favorited it.
    recipesClient.findMealDbRecipe(mealId).then(setRecord).catch(() => setRecord(null));
  }, [mealId]);

  // The first favorite or review creates the Simmer record.
  const ensureRecipeId = async () => {
    const created = await recipesClient.findOrCreateMealDbRecipe(mealId);
    return created._id as string;
  };

  return (
    <div id="details-screen" className="card m-4 max-w-4xl">
      {error && <p role="alert" className="text-tomato">{error}</p>}
      {!error && meal === undefined && <p>Loading…</p>}
      {meal === null && (
        <p>
          There&apos;s no recipe with that id. <Link href="/" className="underline">Back to recipes</Link>
        </p>
      )}
      {meal && (
        <>
          <RecipeDetails recipe={meal} />
          {record !== undefined && (
            <RecipeInteractions recipeId={record?._id ?? null} ensureRecipeId={ensureRecipeId} />
          )}
        </>
      )}
    </div>
  );
}
