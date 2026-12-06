"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import * as accountClient from "../account/client";
import * as cuisinesClient from "../cuisines/client";
import { useAccountContext, type SkillLevel, type User } from "../account/AccountContext";
import PasswordInput from "../account/PasswordInput";
import ProfileActivity from "./ProfileActivity";

// /profile — your own profile. Shows everything, including email and phone, and lets you
// edit it. Username and role can't be changed. Signed-out visitors are sent to /login.
export default function MyProfilePage() {
  const { currentUser, loading } = useAccountContext();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !currentUser) router.replace("/login?next=/profile");
  }, [loading, currentUser, router]);

  if (!currentUser) return <p className="p-4">Loading…</p>;
  return (
    <div id="profile-screen" className="card m-4 max-w-3xl">
      <h1 className="text-2xl font-bold">Your profile</h1>
      {/* key: start the form over if a different user signs in */}
      <ProfileForm key={currentUser._id} user={currentUser} />
      <ProfileActivity user={currentUser} />
    </div>
  );
}

function ProfileForm({ user }: { user: User }) {
  const { setCurrentUser } = useAccountContext();
  const [form, setForm] = useState({
    firstName: user.firstName ?? "",
    lastName: user.lastName ?? "",
    email: user.email ?? "",
    phone: user.phone ?? "",
    skillLevel: user.skillLevel ?? "BEGINNER",
    favoriteCuisine: user.favoriteCuisine ?? "",
    bio: user.bio ?? "",
    specialty: user.specialty ?? "",
    website: user.website ?? "",
  });
  const [password, setPassword] = useState("");
  const [cuisines, setCuisines] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    cuisinesClient
      .findCuisines()
      .then((all) => setCuisines(all.filter((c) => c.recipeCount > 0).map((c) => c.name)))
      .catch(() => setCuisines([]));
  }, []);

  const set = (field: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm({ ...form, [field]: e.target.value });

  const save = async (event: FormEvent) => {
    event.preventDefault();
    setMessage("");
    setError("");
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) {
      setError("Enter a valid email, like name@example.com");
      return;
    }
    if (form.website && !/^https?:\/\//i.test(form.website)) {
      setError("Website must start with http:// or https://");
      return;
    }
    // Only send the fields that belong to this role.
    const roleFields =
      user.role === "COOK"
        ? { skillLevel: form.skillLevel as SkillLevel, favoriteCuisine: form.favoriteCuisine }
        : { bio: form.bio, specialty: form.specialty, website: form.website };
    try {
      const updated = await accountClient.updateUser({
        _id: user._id,
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        phone: form.phone,
        ...roleFields,
        ...(password ? { password } : {}),
      });
      setCurrentUser(updated);
      setPassword("");
      setMessage("Profile saved.");
    } catch (err) {
      setError(accountClient.errorMessage(err, "Couldn't save your profile."));
    }
  };

  // Keep the saved cuisine in the list even if it has no recipes right now.
  const cuisineOptions =
    form.favoriteCuisine && !cuisines.includes(form.favoriteCuisine)
      ? [form.favoriteCuisine, ...cuisines]
      : cuisines;

  return (
    <form onSubmit={save} noValidate className="mt-3 flex max-w-md flex-col gap-2">
      <label htmlFor="profile-username">Username (can&apos;t be changed)</label>
      <input id="profile-username" value={user.username} readOnly disabled className="border p-1 text-ink/60" />

      <p>Role: {user.role === "CHEF" ? "Chef" : "Cook"}</p>

      <label htmlFor="profile-first-name">First name</label>
      <input id="profile-first-name" value={form.firstName} onChange={set("firstName")} placeholder="First name" className="border p-1" />

      <label htmlFor="profile-last-name">Last name</label>
      <input id="profile-last-name" value={form.lastName} onChange={set("lastName")} placeholder="Last name" className="border p-1" />

      <label htmlFor="profile-email">Email (only you can see this)</label>
      <input id="profile-email" type="email" value={form.email} onChange={set("email")} placeholder="name@example.com" className="border p-1" />

      <label htmlFor="profile-phone">Phone (only you can see this)</label>
      <input id="profile-phone" type="tel" value={form.phone} onChange={set("phone")} placeholder="555-555-5555" className="border p-1" />

      {user.role === "COOK" && (
        <>
          <label htmlFor="profile-skill">Skill level</label>
          <select id="profile-skill" value={form.skillLevel} onChange={set("skillLevel")} className="border p-1">
            <option value="BEGINNER">Beginner</option>
            <option value="INTERMEDIATE">Intermediate</option>
            <option value="ADVANCED">Advanced</option>
          </select>

          <label htmlFor="profile-cuisine">Favorite cuisine</label>
          <select id="profile-cuisine" value={form.favoriteCuisine} onChange={set("favoriteCuisine")} className="border p-1">
            <option value="">None</option>
            {cuisineOptions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </>
      )}

      {user.role === "CHEF" && (
        <>
          <label htmlFor="profile-specialty">Specialty</label>
          <input id="profile-specialty" value={form.specialty} onChange={set("specialty")} placeholder="e.g. Pastry, Thai street food" className="border p-1" />

          <label htmlFor="profile-bio">Bio</label>
          <textarea id="profile-bio" value={form.bio} onChange={set("bio")} rows={3} placeholder="A little about you and your cooking" className="border p-1" />

          <label htmlFor="profile-website">Website</label>
          <input id="profile-website" type="url" value={form.website} onChange={set("website")} placeholder="https://example.com" className="border p-1" />
        </>
      )}

      <label htmlFor="profile-password">New password (leave blank to keep your current one)</label>
      <PasswordInput id="profile-password" value={password} onChange={setPassword} placeholder="new password" autoComplete="new-password" />

      {error && <p role="alert" className="text-tomato">{error}</p>}
      {message && <p role="status" className="font-semibold">{message}</p>}
      <button id="profile-save-btn" type="submit" className="btn btn-primary">
        Save profile
      </button>
    </form>
  );
}
