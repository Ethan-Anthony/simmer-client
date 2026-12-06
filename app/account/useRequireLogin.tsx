"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAccountContext } from "./AccountContext";
import { useToast } from "../Toast";
import { withNext } from "./nextPath";

// For buttons that need an account (Favorite, Review, Follow). Returns a function that,
// when signed out, shows a toast like "You need an account to save favorites" and returns true.
// The Log in link brings you back to this page afterwards.
export default function useRequireLogin() {
  const { currentUser } = useAccountContext();
  const pathname = usePathname();
  const showToast = useToast();

  return (action: string) => {
    if (currentUser) return false;
    showToast(
      <p>
        You need an account to {action}.{" "}
        <Link href={withNext("/login", pathname)} className="underline">
          Log in
        </Link>{" "}
        or{" "}
        <Link href={withNext("/register", pathname)} className="underline">
          register
        </Link>
        .
      </p>
    );
    return true;
  };
}
