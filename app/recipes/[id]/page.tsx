"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import * as accountClient from "../../account/client";
import * as recipesClient from "../client";
import { useAccountContext } from "../../account/AccountContext";
import RecipeDetails from "../RecipeDetails";
import RecipeInteractions from "../RecipeInteractions";
import type { Recipe } from "../types";

// /recipes/[id] — a chef-made recipe. Its author also gets Edit and Delete.
export default function ChefRecipePage() {
  const { id } = useParams<{ id: string }>();
  return <ChefRecipe key={id} recipeId={id} />;
}

function ChefRecipe({ recipeId }: { recipeId: string }) {
  const { currentUser } = useAccountContext();
  const router = useRouter();
  // undefined = still loading, null = not found
  const [recipe, setRecipe] = useState<Recipe | null | undefined>(undefined);
  const [error, setError] = useState("");

  useEffect(() => {
    recipesClient.findRecipeById(recipeId).then(setRecipe).catch(() => setRecipe(null));
  }, [recipeId]);

  const isAuthor = !!currentUser && !!recipe && currentUser._id === recipe.author?._id;

  const deleteRecipe = async () => {
    if (!confirm("Delete this recipe? Its reviews and favorites will be deleted too.")) return;
    try {
      await recipesClient.deleteRecipe(recipeId);
      router.push("/chef/recipes");
    } catch (err) {
      setError(accountClient.errorMessage(err, "Couldn't delete the recipe."));
    }
  };

  return (
    <div id="recipe-screen" className="card m-4 max-w-4xl">
      {recipe === undefined && <p>Loading…</p>}
      {recipe === null && (
        <p>
          This recipe doesn&apos;t exist or was deleted. <Link href="/" className="underline">Back to recipes</Link>
        </p>
      )}
      {recipe && (
        <>
          {isAuthor && (
            <div className="mb-3 flex gap-2">
              <Link href={`/chef/recipes/${recipeId}`} className="btn">
                Edit
              </Link>
              <button type="button" onClick={deleteRecipe} className="btn">
                Delete
              </button>
            </div>
          )}
          {error && <p role="alert" className="text-tomato">{error}</p>}
          <RecipeDetails recipe={recipe} />
          <RecipeInteractions
            recipeId={recipeId}
            ensureRecipeId={async () => recipeId}
            authorId={recipe.author?._id}
          />
        </>
      )}
    </div>
  );
}
