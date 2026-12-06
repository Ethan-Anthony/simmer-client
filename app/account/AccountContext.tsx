"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type Role = "COOK" | "CHEF";
export type SkillLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

export type User = {
  _id: string;
  username: string;
  role: Role;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  createdAt?: string;
  // Cook only
  skillLevel?: SkillLevel;
  favoriteCuisine?: string;
  // Chef only
  bio?: string;
  specialty?: string;
  website?: string;
};

type AccountContextValue = {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  // True until Session has asked the server who is signed in.
  loading: boolean;
  setLoading: (loading: boolean) => void;
};

const AccountContext = createContext<AccountContextValue | null>(null);

export function AccountProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  return (
    <AccountContext.Provider value={{ currentUser, setCurrentUser, loading, setLoading }}>
      {children}
    </AccountContext.Provider>
  );
}

export function useAccountContext() {
  const value = useContext(AccountContext);
  if (!value) {
    throw new Error("useAccountContext must be used inside AccountProvider");
  }
  return value;
}
