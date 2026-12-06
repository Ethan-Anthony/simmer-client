"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import * as client from "../account/client";
import { useAccountContext, type Role } from "../account/AccountContext";
import PasswordInput from "../account/PasswordInput";
import SignedInNotice from "../account/SignedInNotice";
import { safeNextPath, withNext } from "../account/nextPath";

// useSearchParams (for ?next=) needs a Suspense boundary.
export default function RegisterPage() {
  return (
    <Suspense fallback={<p className="p-4">Loading…</p>}>
      <Register />
    </Suspense>
  );
}

function Register() {
  const [user, setUser] = useState({
    username: "",
    password: "",
    firstName: "",
    lastName: "",
    email: "",
    role: "COOK" as Role,
  });
  const [error, setError] = useState("");
  const { currentUser, setCurrentUser } = useAccountContext();
  const router = useRouter();
  // Where to go after registering, e.g. back to the recipe you tried to review.
  const next = safeNextPath(useSearchParams().get("next"));

  const register = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user.username.trim() || !user.password) {
      setError("Username and password are required");
      return;
    }
    if (user.email && !/^\S+@\S+\.\S+$/.test(user.email)) {
      setError("Enter a valid email, like name@example.com");
      return;
    }
    try {
      const newUser = await client.register({ ...user, username: user.username.trim() });
      setCurrentUser(newUser);
      router.push(next);
    } catch (err) {
      setError(client.errorMessage(err, "Unable to create your account. Try again."));
    }
  };

  return (
    <div id="register-screen" className="card m-4 max-w-md">
      <h1 className="mb-3 text-2xl font-bold">Create an account</h1>
      {currentUser && <SignedInNotice user={currentUser} />}
      <form onSubmit={register} noValidate className="flex max-w-sm flex-col gap-2">
        <fieldset>
          <legend>I want to join as a</legend>
          <label>
            <input
              type="radio"
              name="role"
              value="COOK"
              checked={user.role === "COOK"}
              onChange={() => setUser({ ...user, role: "COOK" })}
            />{" "}
            Cook (review and save recipes)
          </label>
          <br />
          <label>
            <input
              type="radio"
              name="role"
              value="CHEF"
              checked={user.role === "CHEF"}
              onChange={() => setUser({ ...user, role: "CHEF" })}
            />{" "}
            Chef (also post your own recipes)
          </label>
        </fieldset>
        <label htmlFor="register-username">Username</label>
        <input
          id="register-username"
          value={user.username}
          placeholder="username"
          autoComplete="username"
          onChange={(e) => setUser({ ...user, username: e.target.value })}
          className="border p-1"
        />
        <label htmlFor="register-password">Password</label>
        <PasswordInput
          id="register-password"
          value={user.password}
          autoComplete="new-password"
          onChange={(password) => setUser({ ...user, password })}
        />
        <label htmlFor="register-firstName">First name (optional)</label>
        <input
          id="register-firstName"
          value={user.firstName}
          placeholder="first name"
          onChange={(e) => setUser({ ...user, firstName: e.target.value })}
          className="border p-1"
        />
        <label htmlFor="register-lastName">Last name (optional)</label>
        <input
          id="register-lastName"
          value={user.lastName}
          placeholder="last name"
          onChange={(e) => setUser({ ...user, lastName: e.target.value })}
          className="border p-1"
        />
        <label htmlFor="register-email">Email (optional, only you can see it)</label>
        <input
          id="register-email"
          type="email"
          value={user.email}
          placeholder="name@example.com"
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          className="border p-1"
        />
        {error && <p role="alert" className="text-tomato">{error}</p>}
        <button type="submit" id="register-btn" className="btn btn-primary">
          Create account
        </button>
      </form>
      <p className="mt-3">
        Already have an account?{" "}
        <Link href={withNext("/login", next)} id="login-link" className="underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
