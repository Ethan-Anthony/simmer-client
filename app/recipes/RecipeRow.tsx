import Link from "next/link";
import { FiCameraOff } from "react-icons/fi";
import { authorName, recipeHref, type Recipe } from "./types";

// One recipe in a forum-style list: thumbnail, name, cuisine / chef, and the rating on the right.
export default function RecipeRow({ recipe }: { recipe: Recipe }) {
  return (
    <li className="flex items-start gap-3 border-b py-2">
      {recipe.thumbnail ? (
        // eslint-disable-next-line @next/next/no-img-element -- thumbnails come from any site
        <img src={recipe.thumbnail} alt="" width={64} height={64} className="h-16 w-16 object-cover" />
      ) : (
        <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-ink/20 bg-cream">
          <FiCameraOff size={24} className="text-ink/50" aria-hidden="true" />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <Link href={recipeHref(recipe)} className="font-semibold underline">
          {recipe.name}
        </Link>
        <div className="text-sm">
          {[recipe.area, recipe.source === "CHEF" && recipe.author ? `by ${authorName(recipe.author)}` : "TheMealDB"]
            .filter(Boolean)
            .join(" · ")}
        </div>
      </div>
      {recipe.averageRating !== undefined && (
        <div className="shrink-0 text-right">
          <div>★ {recipe.averageRating.toFixed(1)}</div>
          <div className="text-sm">
            {recipe.reviewCount} {recipe.reviewCount === 1 ? "review" : "reviews"}
          </div>
        </div>
      )}
    </li>
  );
}
