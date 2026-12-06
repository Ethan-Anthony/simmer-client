"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import * as followsClient from "../../follows/client";
import * as recipesClient from "../../recipes/client";
import * as reviewsClient from "../../reviews/client";
import type { User } from "../../account/AccountContext";
import { averageRating, formatDate, recipeHref, type Recipe } from "../../recipes/types";
import ChefOnly from "../ChefOnly";

type RecipeStats = Recipe & { average: number | null; reviewCount: number };

// /chef/recipes — a chef's dashboard: their recipes with ratings, and follower count.
export default function ChefDashboardPage() {
  return <ChefOnly>{(chef) => <ChefDashboard chef={chef} />}</ChefOnly>;
}

const fetchDashboard = async (chef: User) => {
  const [recipes, followers] = await Promise.all([
    recipesClient.findRecipesByAuthor(chef._id),
    followsClient.findFollowers(chef._id),
  ]);
  const withStats: RecipeStats[] = await Promise.all(
    recipes.map(async (recipe) => {
      const reviews = await reviewsClient.findReviewsForRecipe(recipe._id as string);
      return { ...recipe, average: averageRating(reviews), reviewCount: reviews.length };
    })
  );
  return { recipes: withStats, followerCount: followers.length };
};

function ChefDashboard({ chef }: { chef: User }) {
  const [data, setData] = useState<{ recipes: RecipeStats[]; followerCount: number } | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchDashboard(chef).then(setData).catch(() => setError(true));
  }, [chef]);

  return (
    <div id="chef-dashboard" className="card m-4 max-w-3xl">
      <div className="card m-4 max-w-4xl">
        <h1 className="text-2xl font-bold">My recipes</h1>
        <Link id="new-recipe-btn" href="/chef/recipes/new" className="btn btn-primary">
          + New recipe
        </Link>
      </div>

      {error && <p role="alert" className="text-tomato">Couldn&apos;t load your recipes.</p>}
      {!data && !error && <p>Loading…</p>}
      {data && (
        <>
          <p className="mb-3">
            {data.recipes.length} {data.recipes.length === 1 ? "recipe" : "recipes"} ·{" "}
            <Link href={`/profile`} className="underline">
              {data.followerCount} {data.followerCount === 1 ? "follower" : "followers"}
            </Link>
          </p>
          {data.recipes.length === 0 ? (
            <p>
              You haven&apos;t posted any recipes yet.{" "}
              <Link href="/chef/recipes/new" className="underline">Post your first one</Link>.
            </p>
          ) : (
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b">
                  <th className="py-1">Recipe</th>
                  <th className="py-1 text-right">Rating</th>
                  <th className="py-1 text-right">Reviews</th>
                  <th className="hidden py-1 text-right sm:table-cell">Posted</th>
                  <th className="py-1">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.recipes.map((recipe) => (
                  <tr key={recipe._id} className="border-b">
                    <td className="py-1">
                      <Link href={recipeHref(recipe)} className="underline">
                        {recipe.name}
                      </Link>
                    </td>
                    <td className="py-1 text-right">{recipe.average !== null ? `★ ${recipe.average.toFixed(1)}` : "—"}</td>
                    <td className="py-1 text-right">{recipe.reviewCount}</td>
                    <td className="hidden py-1 text-right sm:table-cell">
                      {recipe.createdAt && formatDate(recipe.createdAt)}
                    </td>
                    <td className="py-1 pl-3">
                      <Link href={`/chef/recipes/${recipe._id}`} className="underline">
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
    </div>
  );
}
