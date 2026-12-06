"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import * as accountClient from "../account/client";
import * as favoritesClient from "../favorites/client";
import * as reviewsClient from "../reviews/client";
import { useAccountContext } from "../account/AccountContext";
import useRequireLogin from "../account/useRequireLogin";
import ReviewForm from "../reviews/ReviewForm";
import type { ReviewInput } from "../reviews/client";
import { authorName, averageRating, formatDate, stars, type Author, type Review } from "./types";

// A recipe's reviews and the users who saved it.
const fetchInteractions = (id: string) =>
  Promise.all([reviewsClient.findReviewsForRecipe(id), favoritesClient.findUsersWhoFavorited(id)]);

// Favorite button, who saved it, and reviews — under both kinds of recipe page.
//  - recipeId: the Simmer record, or null for a TheMealDB recipe nobody has touched yet.
//  - ensureRecipeId: makes that record on the first favorite/review and returns its id.
//  - authorId: the chef who wrote it (they can't review their own recipe).
export default function RecipeInteractions({
  recipeId: initialRecipeId,
  ensureRecipeId,
  authorId,
}: {
  recipeId: string | null;
  ensureRecipeId: () => Promise<string>;
  authorId?: string;
}) {
  const { currentUser } = useAccountContext();
  const requireLogin = useRequireLogin();
  const [recipeId, setRecipeId] = useState(initialRecipeId);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [fans, setFans] = useState<Author[]>([]);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");

  const show = ([newReviews, newFans]: [Review[], Author[]]) => {
    setReviews(newReviews);
    setFans(newFans);
  };

  useEffect(() => {
    if (!recipeId) return;
    fetchInteractions(recipeId)
      .then(show)
      .catch(() => setError("Couldn't load reviews."));
  }, [recipeId]);

  const isFavorite = !!currentUser && fans.some((u) => u._id === currentUser._id);
  const myReview = currentUser ? reviews.find((r) => r.author?._id === currentUser._id) : undefined;
  const isAuthor = !!currentUser && currentUser._id === authorId;
  const average = averageRating(reviews);

  // Runs a change, then refreshes reviews and favorites. Shows the server's message if it fails.
  // `what` finishes the sentence "You need an account to ..." for signed-out users.
  const change = async (what: string, action: (id: string) => Promise<unknown>) => {
    if (requireLogin(what)) return;
    setError("");
    try {
      const id = recipeId ?? (await ensureRecipeId());
      await action(id);
      setRecipeId(id);
      show(await fetchInteractions(id));
      setEditing(false);
    } catch (err) {
      setError(accountClient.errorMessage(err));
    }
  };

  const toggleFavorite = () =>
    change("save favorites", (id) =>
      isFavorite ? favoritesClient.unfavoriteRecipe(id) : favoritesClient.favoriteRecipe(id)
    );
  const saveReview = (review: ReviewInput) =>
    change("review recipes", (id) =>
      myReview ? reviewsClient.updateReview(myReview._id, review) : reviewsClient.createReview(id, review)
    );
  const deleteReview = () => {
    if (myReview && confirm("Delete your review?")) {
      change("review recipes", () => reviewsClient.deleteReview(myReview._id));
    }
  };

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-3">
        <button id="favorite-btn" type="button" onClick={toggleFavorite} className="btn">
          {isFavorite ? "★ Saved to favorites" : "☆ Save to favorites"}
        </button>
        {average !== null && (
          <span>
            ★ {average.toFixed(1)} ({reviews.length} {reviews.length === 1 ? "review" : "reviews"})
          </span>
        )}
      </div>
      {error && <p role="alert" className="mt-2 text-tomato">{error}</p>}

      {fans.length > 0 && (
        <p className="mt-2 text-sm">
          Saved by{" "}
          {fans.map((fan, i) => (
            <span key={fan._id}>
              {i > 0 && ", "}
              <Link href={`/profile/${fan._id}`} className="underline">
                {authorName(fan)}
              </Link>
            </span>
          ))}
        </p>
      )}

      <section className="mt-6">
        <h2 className="text-lg font-bold">Reviews</h2>

        {!currentUser && (
          <button type="button" onClick={() => requireLogin("rate and review recipes")} className="my-2 btn btn-primary">
            Write a review
          </button>
        )}
        {isAuthor && <p>You can&apos;t review your own recipe.</p>}
        {currentUser && !isAuthor && (!myReview || editing) && (
          <ReviewForm
            initial={myReview}
            onSubmit={saveReview}
            onCancel={myReview ? () => setEditing(false) : undefined}
          />
        )}

        {reviews.length === 0 && <p className="mt-2">No reviews yet.</p>}
        <ul>
          {reviews.map((review) => (
            <li key={review._id} className="border-b py-2">
              <div className="text-sm">
                <Link href={`/profile/${review.author._id}`} className="underline">
                  {authorName(review.author)}
                </Link>{" "}
                <span aria-label={`${review.rating} out of 5 stars`}>{stars(review.rating)}</span>
                <span> · {formatDate(review.createdAt)}</span>
              </div>
              {review.comment && <p className="mt-1">{review.comment}</p>}
              {review._id === myReview?._id && !editing && (
                <div className="mt-1 flex gap-2">
                  <button type="button" onClick={() => setEditing(true)} className="btn">
                    Edit
                  </button>
                  <button type="button" onClick={deleteReview} className="btn">
                    Delete
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
