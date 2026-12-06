export type Author = {
  _id: string;
  username: string;
  firstName?: string;
  lastName?: string;
};

// A recipe stored on the Simmer server (chef-made, or a TheMealDB recipe someone
// has reviewed/favorited), or a TheMealDB result that only has mealId, name and thumbnail.
export type Recipe = {
  _id?: string;
  source: "MEALDB" | "CHEF";
  mealId?: string;
  author?: Author;
  name: string;
  thumbnail?: string;
  category?: string;
  area?: string;
  ingredients?: string[];
  instructions?: string;
  createdAt?: string;
  // Only on TheMealDB details
  youtube?: string;
  sourceUrl?: string;
  // Only on top-rated results
  averageRating?: number;
  reviewCount?: number;
};

export type Review = {
  _id: string;
  author: Author;
  recipe: Recipe;
  rating: number;
  comment?: string;
  createdAt: string;
};

// Chef recipes live at /recipes/[id]; TheMealDB recipes at /details/[mealId].
export const recipeHref = (recipe: Recipe) =>
  recipe.source === "CHEF" ? `/recipes/${recipe._id}` : `/details/${recipe.mealId}`;

export const authorName = (author: Author) =>
  [author.firstName, author.lastName].filter(Boolean).join(" ") || author.username;

export const stars = (rating: number) => "★".repeat(rating) + "☆".repeat(5 - rating);

// One date format everywhere, e.g. "Dec 4, 2026".
export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export const averageRating = (reviews: { rating: number }[]) =>
  reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : null;
