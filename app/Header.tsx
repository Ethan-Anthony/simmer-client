"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense } from "react";
import * as client from "./account/client";
import { useAccountContext } from "./account/AccountContext";
import SearchBar, { SearchBarFallback } from "./SearchBar";
import Logo from "./Logo"

// Top bar on every page: logo, search bar, and the profile section (top right).
export default function Header() {
  const { currentUser, setCurrentUser, loading } = useAccountContext();
  const router = useRouter();
  const pathname = usePathname();
  // Bold the link for the page you're on.
  const linkClass = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`) ? "font-bold" : "underline";

  const signout = async () => {
    await client.signout();
    setCurrentUser(null);
    router.push("/");
  };

  return (
    <header className="flex flex-wrap items-center gap-4 bg-tomato p-3 text-cream">
      <Link href="/" className="flex items-center gap-1 text-xl font-bold">
        <Logo />
        Simmer
      </Link>

      <Suspense fallback={<SearchBarFallback />}>
        <SearchBar />
      </Suspense>

      <nav id="profile-section" aria-label="Account" className="flex items-center gap-3">
        {loading ? null : currentUser ? (
          <>
            {currentUser.role === "CHEF" && (
              <Link href="/chef/recipes" className={linkClass("/chef")}>
                My recipes
              </Link>
            )}
            {/* exact match: /profile/[id] is someone else's profile */}
            <Link href="/profile" className={pathname === "/profile" ? "font-bold" : "underline"}>
              {currentUser.username}
            </Link>
            <span className="text-sm opacity-80">{currentUser.role === "CHEF" ? "Chef" : "Cook"}</span>
            <button type="button" onClick={signout} className="border border-cream p-1">
              Sign out
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className={linkClass("/login")}>
              Log in
            </Link>
            <Link href="/register" className={linkClass("/register")}>
              Register
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
