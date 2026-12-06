import axios from "axios";
import type { Author, Recipe } from "../recipes/types";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const USERS_API = `${HTTP_SERVER}/api/users`;
const RECIPES_API = `${HTTP_SERVER}/api/recipes`;

export const findFavorites = async (userId: string) => {
  const response = await axiosWithCredentials.get(`${USERS_API}/${userId}/favorites`);
  return response.data as Recipe[];
};
// Everyone who saved this recipe.
export const findUsersWhoFavorited = async (recipeId: string) => {
  const response = await axiosWithCredentials.get(`${RECIPES_API}/${recipeId}/favorites`);
  return response.data as Author[];
};
export const favoriteRecipe = async (recipeId: string) => {
  const response = await axiosWithCredentials.post(`${USERS_API}/current/favorites/${recipeId}`);
  return response.data;
};
export const unfavoriteRecipe = async (recipeId: string) => {
  const response = await axiosWithCredentials.delete(`${USERS_API}/current/favorites/${recipeId}`);
  return response.data;
};
