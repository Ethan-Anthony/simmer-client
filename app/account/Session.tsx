"use client";

import { useEffect, type ReactNode } from "react";
import { useAccountContext } from "./AccountContext";
import * as client from "./client";

// Asks the server who is signed in when the app loads, so a reload keeps you signed in
export default function Session({ children }: { children: ReactNode }) {
  const { setCurrentUser, setLoading } = useAccountContext();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setCurrentUser(await client.profile());
      } catch {
        setCurrentUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [setCurrentUser, setLoading]);

  return children;
}
