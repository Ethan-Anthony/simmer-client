"use client";

import { useState, type FormEvent } from "react";
import type { ReviewInput } from "./client";

// Star rating (1–5) plus an optional comment. Used for both new and edited reviews.
export default function ReviewForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial?: { rating: number; comment?: string };
  onSubmit: (review: ReviewInput) => void;
  onCancel?: () => void;
}) {
  const [rating, setRating] = useState(initial?.rating ?? 0);
  const [comment, setComment] = useState(initial?.comment ?? "");
  const [error, setError] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (rating < 1) {
      setError("Pick a rating from 1 to 5 stars");
      return;
    }
    setError("");
    onSubmit({ rating, comment: comment.trim() });
  };

  return (
    <form onSubmit={submit} className="my-2 flex max-w-lg flex-col gap-2">
      <fieldset>
        <legend>Your rating</legend>
        <div className="flex gap-3">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="flex items-center gap-1">
              <input
                type="radio"
                name="rating"
                value={n}
                checked={rating === n}
                onChange={() => setRating(n)}
              />
              {n}★
            </label>
          ))}
        </div>
      </fieldset>
      <label htmlFor="review-comment">Comment (optional)</label>
      <textarea
        id="review-comment"
        value={comment}
        maxLength={2000}
        rows={3}
        placeholder="What did you think? Any changes you made?"
        onChange={(e) => setComment(e.target.value)}
        className="border p-1"
      />
      {error && <p role="alert" className="text-tomato">{error}</p>}
      <div className="flex gap-2">
        <button id="review-save-btn" type="submit" className="btn btn-primary">
          {initial ? "Save review" : "Post review"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
