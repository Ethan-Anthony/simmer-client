import Link from "next/link";
import { authorName, formatDate, recipeHref, stars, type Author, type Review } from "../recipes/types";

// One review in a forum-style list: who rated what, the stars, and the comment.
// On a profile the author is the profile's owner, so it can be left out.
export default function ReviewRow({ review }: { review: Omit<Review, "author"> & { author?: Author } }) {
  return (
    <li className="border-b py-2">
      <div className="text-sm">
        {review.author ? (
          <>
            <Link href={`/profile/${review.author._id}`} className="underline">
              {authorName(review.author)}
            </Link>{" "}
            reviewed{" "}
          </>
        ) : (
          "Reviewed "
        )}
        {review.recipe ? (
          <Link href={recipeHref(review.recipe)} className="font-semibold underline">
            {review.recipe.name}
          </Link>
        ) : (
          "a deleted recipe"
        )}{" "}
        <span aria-label={`${review.rating} out of 5 stars`}>{stars(review.rating)}</span>
        <span> · {formatDate(review.createdAt)}</span>
      </div>
      {review.comment && <p className="mt-1">{review.comment}</p>}
    </li>
  );
}
