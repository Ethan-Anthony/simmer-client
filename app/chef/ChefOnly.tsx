"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAccountContext, type User } from "../account/AccountContext";

// Wraps the chef-only pages. Signed out -> /login (and back here after);
// signed in as a Cook -> a message instead of the page.
export default function ChefOnly({ children }: { children: (chef: User) => ReactNode }) {
  const { currentUser, loading } = useAccountContext();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !currentUser) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [loading, currentUser, router, pathname]);

  if (!currentUser) return <p className="p-4">Loading…</p>;
  if (currentUser.role !== "CHEF") {
    return (
      <p className="p-4">
        Only chefs can post recipes. <Link href="/" className="underline">Back to recipes</Link>
      </p>
    );
  }
  return <>{children(currentUser)}</>;
}
