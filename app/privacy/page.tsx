import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy · Simmer" };

// /privacy — what Simmer stores and who can see it.
export default function PrivacyPage() {
  return (
    <div id="privacy-screen" className="max-w-3xl p-4">
      <h1 className="mb-3 text-2xl font-bold">Privacy policy</h1>
      <p className="mb-3">
        Simmer is a student project for a web development course. This page explains what it stores about you and
        who can see it.
      </p>

      <h2 className="mt-4 text-lg font-bold">What we store</h2>
      <ul className="list-disc pl-5">
        <li>Your account: username, password (stored hashed, never in plain text), name, and role (Cook or Chef).</li>
        <li>Optional details you add: email, phone, skill level, favorite cuisine, or a chef bio, specialty and website.</li>
        <li>What you do on Simmer: recipes you post, reviews, favorites, and the chefs you follow.</li>
      </ul>

      <h2 className="mt-4 text-lg font-bold">Who can see it</h2>
      <ul className="list-disc pl-5">
        <li>
          <strong>Only you:</strong> your email and phone number.
        </li>
        <li>
          <strong>Everyone, signed in or not:</strong> your username, name, role, role details, recipes, reviews,
          favorites, who you follow, and (for chefs) who follows you.
        </li>
      </ul>

      <h2 className="mt-4 text-lg font-bold">Cookies</h2>
      <p>
        Simmer uses a single session cookie to keep you signed in. Your browser also remembers whether you closed
        the privacy notice. There is no advertising or tracking.
      </p>

      <h2 className="mt-4 text-lg font-bold">Other services</h2>
      <p>
        Recipe search and details come from{" "}
        <a href="https://www.themealdb.com" target="_blank" rel="noreferrer" className="underline">
          TheMealDB
        </a>
        . Your browser contacts it directly when you search or open one of its recipes; none of your account
        details are sent to it.
      </p>

      <h2 className="mt-4 text-lg font-bold">Changing or removing your data</h2>
      <p>
        You can edit your details on <Link href="/profile" className="underline">your profile</Link>, and delete your
        reviews and recipes at any time.
      </p>
    </div>
  );
}
