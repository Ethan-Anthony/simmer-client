import axios from "axios";
import type { Recipe } from "./types";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const RECIPES_API = `${HTTP_SERVER}/api/recipes`;
const USERS_API = `${HTTP_SERVER}/api/users`;

// Fields a chef fills in on the recipe form.
export type RecipeInput = Pick<Recipe, "name" | "thumbnail" | "category" | "area" | "ingredients" | "instructions">;

// All chef-made recipes, newest first. Pass a name to filter by partial match.
export const findChefRecipes = async (name?: string) => {
  const url = name ? `${RECIPES_API}?name=${encodeURIComponent(name)}` : RECIPES_API;
  const response = await axiosWithCredentials.get(url);
  return response.data as Recipe[];
};
export const findRecipeById = async (recipeId: string) => {
  const response = await axiosWithCredentials.get(`${RECIPES_API}/${recipeId}`);
  return response.data as Recipe;
};
export const findRecipesByAuthor = async (userId: string) => {
  const response = await axiosWithCredentials.get(`${USERS_API}/${userId}/recipes`);
  return response.data as Recipe[];
};
export const createRecipe = async (recipe: RecipeInput) => {
  const response = await axiosWithCredentials.post(`${USERS_API}/current/recipes`, recipe);
  return response.data as Recipe;
};
export const updateRecipe = async (recipeId: string, recipe: RecipeInput) => {
  const response = await axiosWithCredentials.put(`${RECIPES_API}/${recipeId}`, recipe);
  return response.data as Recipe;
};
export const deleteRecipe = async (recipeId: string) => {
  const response = await axiosWithCredentials.delete(`${RECIPES_API}/${recipeId}`);
  return response.data;
};

// The Simmer record for a TheMealDB recipe, or null if nobody has reviewed/favorited it yet.
export const findMealDbRecipe = async (mealId: string) => {
  const response = await axiosWithCredentials.get(`${RECIPES_API}/mealdb/${mealId}`);
  return response.data as Recipe | null;
};
// Creates that record if needed (signed in only), so it can be reviewed or favorited.
export const findOrCreateMealDbRecipe = async (mealId: string) => {
  const response = await axiosWithCredentials.post(`${RECIPES_API}/mealdb/${mealId}`);
  return response.data as Recipe;
};
