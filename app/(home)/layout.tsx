"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import * as cuisinesClient from "../cuisines/client";
import type { Cuisine } from "../cuisines/client";
import { cuisineFlag } from "../cuisines/flags";

// Shared by "/" and "/[cuisine]" so the cuisine list stays put while you switch.
// The (home) folder name is in parentheses, so it doesn't appear in the URL.
export default function HomeLayout({ children }: { children: ReactNode }) {
  const { cuisine } = useParams<{ cuisine?: string }>();
  const active = cuisine ? decodeURIComponent(cuisine).toLowerCase() : null;
  const [cuisines, setCuisines] = useState<Cuisine[] | null>(null);
  const [error, setError] = useState(false);
  const [letter, setLetter] = useState<string | null>(null);

  useEffect(() => {
    cuisinesClient.findCuisines().then(setCuisines).catch(() => setError(true));
  }, []);

  const firstLetter = (name: string) => name[0].toUpperCase();
  const letters = [...new Set((cuisines ?? []).map((c) => firstLetter(c.name)))];
  const hasRecipes = (l: string) =>
    (cuisines ?? []).some((c) => firstLetter(c.name) === l && c.recipeCount > 0);
  // Until a letter is clicked, show the open cuisine's letter, or the first letter with recipes.
  const shownLetter =
    letter ?? (active ? active[0].toUpperCase() : letters.find(hasRecipes) ?? letters[0]);
  const shownCuisines = (cuisines ?? []).filter((c) => firstLetter(c.name) === shownLetter);

  return (
    <div id="home-screen" className="flex flex-col gap-6 p-4 sm:flex-row">
      <aside className="card sm:w-48 sm:shrink-0 sm:self-start">
        <h2 className="mb-2 font-bold">Cuisines</h2>
        <Link href="/" className={active === null ? "font-bold" : "underline"}>
          All
        </Link>

        {error && <p className="text-sm">Couldn&apos;t load cuisines.</p>}
        {!cuisines && !error && <p className="text-sm">Loading…</p>}

        {/* A–Z: pick a letter to see the cuisines that start with it */}
        <div className="my-2 flex flex-wrap gap-1" aria-label="Cuisines by first letter">
          {letters.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLetter(l)}
              aria-pressed={l === shownLetter}
              className={`w-6 border ${l === shownLetter ? "font-bold" : ""} ${
                hasRecipes(l) ? "" : "text-ink/50"
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        <ul>
          {shownCuisines.map((c) => (
            <li key={c.name}>
              {c.recipeCount > 0 ? (
                <Link
                  href={`/${encodeURIComponent(c.name)}`}
                  className={active === c.name.toLowerCase() ? "font-bold" : "underline"}
                >
                  {cuisineFlag(c.name)}
                  {c.name}
                </Link>
              ) : (
                <span className="text-ink/50" title="No recipes yet">
                  {cuisineFlag(c.name)}
                  {c.name}
                </span>
              )}
              {c.recipeCount > 0 && <span className="text-sm"> ({c.recipeCount})</span>}
            </li>
          ))}
        </ul>
      </aside>

      <main className="flex-1">{children}</main>
    </div>
  );
}
