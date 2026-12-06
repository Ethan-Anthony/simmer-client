"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import * as client from "../account/client";
import { useAccountContext } from "../account/AccountContext";
import PasswordInput from "../account/PasswordInput";
import SignedInNotice from "../account/SignedInNotice";
import { safeNextPath, withNext } from "../account/nextPath";

// useSearchParams (for ?next=) needs a Suspense boundary.
export default function LoginPage() {
  return (
    <Suspense fallback={<p className="p-4">Loading…</p>}>
      <Login />
    </Suspense>
  );
}

function Login() {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const { currentUser, setCurrentUser } = useAccountContext();
  const router = useRouter();
  // Where to go after signing in, e.g. back to the recipe you tried to favorite.
  const next = safeNextPath(useSearchParams().get("next"));

  const signin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!credentials.username.trim() || !credentials.password) {
      setError("Enter your username and password");
      return;
    }
    try {
      const user = await client.signin({ ...credentials, username: credentials.username.trim() });
      setCurrentUser(user);
      router.push(next);
    } catch (err) {
      setError(client.errorMessage(err, "Unable to sign in. Try again."));
    }
  };

  return (
    <div id="login-screen" className="card m-4 max-w-md">
      <h1 className="mb-3 text-2xl font-bold">Sign in</h1>
      {currentUser && <SignedInNotice user={currentUser} />}
      <form onSubmit={signin} className="flex max-w-sm flex-col gap-2">
        <label htmlFor="login-username">Username</label>
        <input
          id="login-username"
          value={credentials.username}
          placeholder="username"
          autoComplete="username"
          onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
          className="border p-1"
        />
        <label htmlFor="login-password">Password</label>
        <PasswordInput
          id="login-password"
          value={credentials.password}
          autoComplete="current-password"
          onChange={(password) => setCredentials({ ...credentials, password })}
        />
        {error && <p role="alert" className="text-tomato">{error}</p>}
        <button type="submit" id="login-btn" className="btn btn-primary">
          Sign in
        </button>
      </form>
      <p className="mt-3">
        New to Simmer?{" "}
        <Link href={withNext("/register", next)} id="register-link" className="underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
