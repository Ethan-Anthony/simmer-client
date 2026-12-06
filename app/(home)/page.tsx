"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import * as accountClient from "../account/client";
import * as recipesClient from "../recipes/client";
import * as reviewsClient from "../reviews/client";
import { useAccountContext } from "../account/AccountContext";
import RecipeRow from "../recipes/RecipeRow";
import ReviewRow from "../reviews/ReviewRow";
import type { Recipe, Review } from "../recipes/types";
import Section from "./Section";

// Home ("All" cuisines). Anonymous visitors see what's popular;
// signed-in users also see the chefs they follow.
export default function Home() {
  const { currentUser } = useAccountContext();
  return (
    <>
      {currentUser && <FollowingFeed />}
      <TopRated />
      <LatestReviews />
      <NewChefRecipes />
    </>
  );
}

// Signed in only: recent recipes and reviews from chefs you follow.
function FollowingFeed() {
  const [feed, setFeed] = useState<{ recipes: Recipe[]; reviews: Review[] } | null>(null);
  useEffect(() => {
    accountClient.findFeed(5).then(setFeed).catch(() => setFeed({ recipes: [], reviews: [] }));
  }, []);

  return (
    <Section title="From chefs you follow">
      {!feed && <p>Loading…</p>}
      {feed && feed.recipes.length === 0 && feed.reviews.length === 0 && (
        <p>Nothing yet. Follow a chef from their profile to see their recipes and reviews here.</p>
      )}
      {feed && feed.recipes.length > 0 && (
        <ul>
          {feed.recipes.map((recipe) => (
            <RecipeRow key={recipe._id} recipe={recipe} />
          ))}
        </ul>
      )}
      {feed && feed.reviews.length > 0 && (
        <ul>
          {feed.reviews.map((review) => (
            <ReviewRow key={review._id} review={review} />
          ))}
        </ul>
      )}
    </Section>
  );
}

function TopRated() {
  const [recipes, setRecipes] = useState<Recipe[] | null>(null);
  useEffect(() => {
    reviewsClient.findTopRatedRecipes(5).then(setRecipes).catch(() => setRecipes([]));
  }, []);

  return (
    <Section title="Top rated">
      {!recipes && <p>Loading…</p>}
      {recipes?.length === 0 && <p>No ratings yet. Pick a cuisine and be the first to review something.</p>}
      <ul>
        {recipes?.map((recipe) => (
          <RecipeRow key={recipe._id} recipe={recipe} />
        ))}
      </ul>
    </Section>
  );
}

function LatestReviews() {
  const [reviews, setReviews] = useState<Review[] | null>(null);
  useEffect(() => {
    reviewsClient.findLatestReviews(5).then(setReviews).catch(() => setReviews([]));
  }, []);

  return (
    <Section title="Latest reviews">
      {!reviews && <p>Loading…</p>}
      {reviews?.length === 0 && <p>No reviews yet.</p>}
      <ul>
        {reviews?.map((review) => (
          <ReviewRow key={review._id} review={review} />
        ))}
      </ul>
    </Section>
  );
}

function NewChefRecipes() {
  const [recipes, setRecipes] = useState<Recipe[] | null>(null);
  useEffect(() => {
    recipesClient
      .findChefRecipes()
      .then((all) => setRecipes(all.slice(0, 5)))
      .catch(() => setRecipes([]));
  }, []);

  return (
    <Section title="New from Simmer chefs">
      {!recipes && <p>Loading…</p>}
      {recipes?.length === 0 && (
        <p>
          No chef recipes yet. <Link href="/register" className="underline">Join as a chef</Link> to post one.
        </p>
      )}
      <ul>
        {recipes?.map((recipe) => (
          <RecipeRow key={recipe._id} recipe={recipe} />
        ))}
      </ul>
    </Section>
  );
}
