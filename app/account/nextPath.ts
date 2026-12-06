// Where to go after signing in or registering: ?next=/details/52772 when a page sent you
// to log in, otherwise home. Only paths on this site are allowed (never //evil.com).
export const safeNextPath = (next: string | null) =>
  next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\") ? next : "/";

// Adds ?next= to the login/register links so the other page keeps it.
export const withNext = (href: string, next: string) =>
  next === "/" ? href : `${href}?next=${encodeURIComponent(next)}`;
