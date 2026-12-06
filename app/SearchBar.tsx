"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";

// Header search. On /search it shows the current criteria so you can tweak and resubmit.
export default function SearchBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const criteria = pathname === "/search" ? searchParams.get("criteria") ?? "" : "";
  // key resets the input when the URL's criteria changes (e.g. back button)
  return <SearchForm key={criteria} initialCriteria={criteria} />;
}

function SearchForm({ initialCriteria }: { initialCriteria: string }) {
  const router = useRouter();
  const [criteria, setCriteria] = useState(initialCriteria);

  const search = (event: FormEvent) => {
    event.preventDefault();
    if (!criteria.trim()) return;
    router.push(`/search?criteria=${encodeURIComponent(criteria.trim())}`);
  };

  return (
    <form onSubmit={search} role="search" className="flex flex-1 gap-2">
      <input
        id="search-input"
        type="search"
        aria-label="Search recipes"
        placeholder="Search recipes"
        value={criteria}
        onChange={(e) => setCriteria(e.target.value)}
        className="min-w-0 flex-1 border border-cream bg-cream p-1 text-ink placeholder:text-ink/60"
      />
      <button id="search-btn" type="submit" className="border border-cream p-1">
        Search
      </button>
    </form>
  );
}

// Shown in place of the search bar while the page loads.
export function SearchBarFallback() {
  return (
    <div className="flex flex-1 gap-2">
      <input aria-label="Search recipes" placeholder="Search recipes" disabled 
      className="min-w-0 flex-1 border border-cream bg-cream p-1 text-ink placeholder:text-ink/60" />
      <button type="button" disabled className="border border-cream p-1">
        Search
      </button>
    </div>
  );
}
