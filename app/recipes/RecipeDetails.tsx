import Link from "next/link";
import { authorName, type Recipe } from "./types";

// The recipe itself: photo, name, cuisine, ingredients and steps.
// Used by both /details/[mealId] (TheMealDB) and /recipes/[id] (chef-made).
export default function RecipeDetails({ recipe }: { recipe: Recipe }) {
  const steps = (recipe.instructions ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <article>
      <h1 className="text-2xl font-bold">{recipe.name}</h1>
      <p className="mb-3">
        {recipe.area && (
          <Link href={`/${encodeURIComponent(recipe.area)}`} className="underline">
            {recipe.area}
          </Link>
        )}
        {recipe.area && recipe.category && " · "}
        {recipe.category}
        {recipe.source === "CHEF" && recipe.author && (
          <>
            {" · by "}
            <Link href={`/profile/${recipe.author._id}`} className="underline">
              {authorName(recipe.author)}
            </Link>
          </>
        )}
        {recipe.source === "MEALDB" && " · from TheMealDB"}
      </p>

      <div className="flex flex-col gap-6 sm:flex-row">
        {recipe.thumbnail && (
          // eslint-disable-next-line @next/next/no-img-element -- thumbnails come from any site
          <img
            src={recipe.thumbnail}
            alt={recipe.name}
            className="h-auto w-full max-w-xs self-start object-cover"
          />
        )}
        <div>
          <h2 className="text-lg font-bold">Ingredients</h2>
          {recipe.ingredients?.length ? (
            <ul className="list-disc pl-5">
              {recipe.ingredients.map((ingredient, i) => (
                <li key={i}>{ingredient}</li>
              ))}
            </ul>
          ) : (
            <p>None listed.</p>
          )}
        </div>
      </div>

      <h2 className="mt-4 text-lg font-bold">Instructions</h2>
      {steps.length ? steps.map((step, i) => <p key={i} className="mb-2">{step}</p>) : <p>None listed.</p>}

      {(recipe.youtube || recipe.sourceUrl) && (
        <p className="mt-2">
          {recipe.youtube && (
            <a href={recipe.youtube} target="_blank" rel="noreferrer" className="mr-4 underline">
              Watch on YouTube
            </a>
          )}
          {recipe.sourceUrl && (
            <a href={recipe.sourceUrl} target="_blank" rel="noreferrer" className="underline">
              Original recipe
            </a>
          )}
        </p>
      )}
    </article>
  );
}
