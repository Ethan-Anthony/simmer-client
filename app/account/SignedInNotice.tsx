import Link from "next/link";
import type { User } from "./AccountContext";

// Shown on /login and /register when you're already signed in, so it isn't a dead end.
export default function SignedInNotice({ user }: { user: User }) {
  return (
    <p className="mb-3">
      You&apos;re signed in as {user.username}.{" "}
      <Link href="/" className="underline">Go home</Link> or{" "}
      <Link href="/profile" className="underline">view your profile</Link>.
    </p>
  );
}
