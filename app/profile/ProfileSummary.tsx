import Link from "next/link";
import type { User } from "../account/AccountContext";
import { authorName, formatDate } from "../recipes/types";

const SKILL_LABELS = { BEGINNER: "Beginner", INTERMEDIATE: "Intermediate", ADVANCED: "Advanced" };

// Name, role and the public role-specific fields. Never shows email or phone.
export default function ProfileSummary({ user }: { user: User }) {
  return (
    <div>
      <h1 className="text-2xl font-bold">{authorName(user)}</h1>
      <p>
        @{user.username} · {user.role === "CHEF" ? "Chef" : "Cook"}
        {user.createdAt && ` · joined ${formatDate(user.createdAt)}`}
      </p>
      {user.role === "COOK" && (
        <dl className="mt-2">
          <dt className="inline font-semibold">Skill level: </dt>
          <dd className="inline">{user.skillLevel ? SKILL_LABELS[user.skillLevel] : "Not set"}</dd>
          <br />
          <dt className="inline font-semibold">Favorite cuisine: </dt>
          <dd className="inline">
            {user.favoriteCuisine ? (
              <Link href={`/${encodeURIComponent(user.favoriteCuisine)}`} className="underline">
                {user.favoriteCuisine}
              </Link>
            ) : (
              "Not set"
            )}
          </dd>
        </dl>
      )}
      {user.role === "CHEF" && (
        <div className="mt-2">
          {user.specialty && (
            <p>
              <span className="font-semibold">Specialty:</span> {user.specialty}
            </p>
          )}
          {user.bio && <p className="mt-1">{user.bio}</p>}
          {user.website && (
            <p className="mt-1">
              {/* only real web links, never javascript: URLs someone typed in */}
              {/^https?:\/\//i.test(user.website) ? (
                <a href={user.website} target="_blank" rel="noreferrer nofollow" className="underline">
                  {user.website}
                </a>
              ) : (
                user.website
              )}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
