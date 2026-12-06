"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import * as favoritesClient from "../favorites/client";
import * as followsClient from "../follows/client";
import * as recipesClient from "../recipes/client";
import * as reviewsClient from "../reviews/client";
import type { User } from "../account/AccountContext";
import RecipeRow from "../recipes/RecipeRow";
import ReviewRow from "../reviews/ReviewRow";
import { authorName, type Recipe, type Review } from "../recipes/types";

type Activity = {
  recipes: Recipe[];
  reviews: Omit<Review, "author">[];
  favorites: Recipe[];
  following: User[];
  followers: User[];
};

const fetchActivity = async (user: User): Promise<Activity> => {
  const isChef = user.role === "CHEF";
  const [recipes, reviews, favorites, following, followers] = await Promise.all([
    isChef ? recipesClient.findRecipesByAuthor(user._id) : [],
    reviewsClient.findReviewsByAuthor(user._id),
    favoritesClient.findFavorites(user._id),
    followsClient.findFollowing(user._id),
    isChef ? followsClient.findFollowers(user._id) : [],
  ]);
  return { recipes, reviews, favorites, following, followers };
};

// Everything a user has done: recipes (chefs), reviews, favorites, who they follow,
// and (chefs) who follows them. Everyone can see this, signed in or not.
export default function ProfileActivity({ user }: { user: User }) {
  const [activity, setActivity] = useState<Activity | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchActivity(user).then(setActivity).catch(() => setError(true));
  }, [user]);

  if (error) return <p role="alert" className="text-tomato">Couldn&apos;t load activity.</p>;
  if (!activity) return <p>Loading…</p>;

  const isChef = user.role === "CHEF";
  return (
    <div className="mt-6">
      {isChef && (
        <ProfileSection title="Recipes" count={activity.recipes.length} empty="No recipes yet.">
          <ul>
            {activity.recipes.map((recipe) => (
              <RecipeRow key={recipe._id} recipe={recipe} />
            ))}
          </ul>
        </ProfileSection>
      )}
      <ProfileSection title="Reviews" count={activity.reviews.length} empty="No reviews yet.">
        <ul>
          {activity.reviews.map((review) => (
            <ReviewRow key={review._id} review={review} />
          ))}
        </ul>
      </ProfileSection>
      <ProfileSection title="Favorites" count={activity.favorites.length} empty="No favorites yet.">
        <ul>
          {activity.favorites.map((recipe) => (
            <RecipeRow key={recipe._id} recipe={recipe} />
          ))}
        </ul>
      </ProfileSection>
      <ProfileSection title="Following" count={activity.following.length} empty="Not following any chefs yet.">
        <UserList users={activity.following} />
      </ProfileSection>
      {isChef && (
        <ProfileSection title="Followers" count={activity.followers.length} empty="No followers yet.">
          <UserList users={activity.followers} />
        </ProfileSection>
      )}
    </div>
  );
}

function ProfileSection({
  title,
  count,
  empty,
  children,
}: {
  title: string;
  count: number;
  empty: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-6">
      <h2 className="text-lg font-bold">
        {title} ({count})
      </h2>
      {count === 0 ? <p>{empty}</p> : children}
    </section>
  );
}

function UserList({ users }: { users: User[] }) {
  return (
    <ul>
      {users.map((u) => (
        <li key={u._id} className="border-b py-1">
          <Link href={`/profile/${u._id}`} className="underline">
            {authorName(u)}
          </Link>{" "}
          <span className="text-sm">
            @{u.username} · {u.role === "CHEF" ? "Chef" : "Cook"}
          </span>
        </li>
      ))}
    </ul>
  );
}
