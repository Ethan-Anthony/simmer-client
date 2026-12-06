import axios from "axios";
import type { Recipe, Review } from "../recipes/types";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const REVIEWS_API = `${HTTP_SERVER}/api/reviews`;
const RECIPES_API = `${HTTP_SERVER}/api/recipes`;
const USERS_API = `${HTTP_SERVER}/api/users`;

export type ReviewInput = { rating: number; comment: string };

export const findLatestReviews = async (limit = 10) => {
  const response = await axiosWithCredentials.get(`${REVIEWS_API}/latest?limit=${limit}`);
  return response.data as Review[];
};
export const findTopRatedRecipes = async (limit = 10) => {
  const response = await axiosWithCredentials.get(`${REVIEWS_API}/top-recipes?limit=${limit}`);
  return response.data as Recipe[];
};
export const findReviewsForRecipe = async (recipeId: string) => {
  const response = await axiosWithCredentials.get(`${RECIPES_API}/${recipeId}/reviews`);
  return response.data as Review[];
};
// A user's reviews; each review's recipe is filled in, its author is not.
export const findReviewsByAuthor = async (userId: string) => {
  const response = await axiosWithCredentials.get(`${USERS_API}/${userId}/reviews`);
  return response.data as Omit<Review, "author">[];
};
export const createReview = async (recipeId: string, review: ReviewInput) => {
  const response = await axiosWithCredentials.post(`${RECIPES_API}/${recipeId}/reviews`, review);
  return response.data as Review;
};
export const updateReview = async (reviewId: string, review: ReviewInput) => {
  const response = await axiosWithCredentials.put(`${REVIEWS_API}/${reviewId}`, review);
  return response.data as Review;
};
export const deleteReview = async (reviewId: string) => {
  const response = await axiosWithCredentials.delete(`${REVIEWS_API}/${reviewId}`);
  return response.data;
};
