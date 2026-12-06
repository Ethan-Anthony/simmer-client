import axios from "axios";
import type { Recipe } from "../recipes/types";

// TheMealDB is called straight from the browser (free, no key, allows any origin).
const MEALDB_API = "https://www.themealdb.com/api/json/v1/1";

type MealSummary = { idMeal: string; strMeal: string; strMealThumb: string };
type Meal = MealSummary & Record<string, string | null>;

const toRecipe = (meal: MealSummary, area?: string): Recipe => ({
  source: "MEALDB",
  mealId: meal.idMeal,
  name: meal.strMeal,
  thumbnail: meal.strMealThumb,
  area,
});

// Full details, with the 20 numbered ingredient/measure fields turned into "1 cup Rice" lines.
const toFullRecipe = (meal: Meal): Recipe => {
  const ingredients: string[] = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim();
    if (ingredient) ingredients.push(measure ? `${measure} ${ingredient}` : ingredient);
  }
  return {
    ...toRecipe(meal, meal.strArea ?? undefined),
    category: meal.strCategory ?? undefined,
    ingredients,
    instructions: meal.strInstructions ?? undefined,
    youtube: meal.strYoutube || undefined,
    sourceUrl: meal.strSource || undefined,
  };
};

export const findMealsByCuisine = async (cuisine: string) => {
  const response = await axios.get(`${MEALDB_API}/filter.php?a=${encodeURIComponent(cuisine)}`);
  const meals: MealSummary[] = response.data.meals ?? [];
  return meals.map((meal) => toRecipe(meal, cuisine));
};

export const searchMeals = async (criteria: string) => {
  const response = await axios.get(`${MEALDB_API}/search.php?s=${encodeURIComponent(criteria)}`);
  const meals: Meal[] = response.data.meals ?? [];
  return meals.map(toFullRecipe);
};

// null if TheMealDB has no recipe with that id.
export const findMealById = async (mealId: string) => {
  const response = await axios.get(`${MEALDB_API}/lookup.php?i=${encodeURIComponent(mealId)}`);
  const meal: Meal | undefined = response.data.meals?.[0];
  return meal ? toFullRecipe(meal) : null;
};
