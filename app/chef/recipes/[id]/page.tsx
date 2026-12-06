"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import * as recipesClient from "../../../recipes/client";
import type { User } from "../../../account/AccountContext";
import type { Recipe } from "../../../recipes/types";
import ChefOnly from "../../ChefOnly";
import RecipeForm from "../RecipeForm";

// /chef/recipes/[id] — edit one of your recipes.
export default function EditRecipePage() {
  const { id } = useParams<{ id: string }>();
  return <ChefOnly>{(chef) => <EditRecipe key={id} recipeId={id} chef={chef} />}</ChefOnly>;
}

function EditRecipe({ recipeId, chef }: { recipeId: string; chef: User }) {
  const router = useRouter();
  // undefined = still loading, null = not found
  const [recipe, setRecipe] = useState<Recipe | null | undefined>(undefined);

  useEffect(() => {
    recipesClient.findRecipeById(recipeId).then(setRecipe).catch(() => setRecipe(null));
  }, [recipeId]);

  if (recipe === undefined) return <p className="p-4">Loading…</p>;
  if (recipe === null || recipe.author?._id !== chef._id) {
    return (
      <p className="p-4">
        You can only edit your own recipes. <Link href="/chef/recipes" className="underline">Back to my recipes</Link>
      </p>
    );
  }

  return (
    <div id="edit-recipe-screen" className="card m-4 max-w-3xl">
      <h1 className="mb-3 text-2xl font-bold">Edit recipe</h1>
      <RecipeForm
        initial={recipe}
        submitLabel="Save changes"
        onSubmit={async (changes) => {
          await recipesClient.updateRecipe(recipeId, changes);
          router.push(`/recipes/${recipeId}`);
        }}
        onCancel={() => router.push(`/recipes/${recipeId}`)}
      />
    </div>
  );
}
