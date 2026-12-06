"use client";

import { useRouter } from "next/navigation";
import * as recipesClient from "../../../recipes/client";
import ChefOnly from "../../ChefOnly";
import RecipeForm from "../RecipeForm";

// /chef/recipes/new — post a new recipe, then go to its page.
export default function NewRecipePage() {
  const router = useRouter();
  return (
    <ChefOnly>
      {() => (
        <div id="new-recipe-screen" className="card m-4 max-w-3xl">
          <h1 className="mb-3 text-2xl font-bold">New recipe</h1>
          <RecipeForm
            submitLabel="Post recipe"
            onSubmit={async (recipe) => {
              const created = await recipesClient.createRecipe(recipe);
              router.push(`/recipes/${created._id}`);
            }}
            onCancel={() => router.push("/chef/recipes")}
          />
        </div>
      )}
    </ChefOnly>
  );
}
