"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

const STORAGE_KEY = "simmer-privacy-dismissed";

// Reads "has this browser closed the banner?" from localStorage. The server render
// (and any browser that blocks storage) counts as dismissed, so the banner never flashes.
const subscribe = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
};
const getDismissed = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) === "yes";
  } catch {
    return true;
  }
};

// First-visit notice at the bottom of the page, linking to /privacy.
export default function PrivacyBanner() {
  const dismissed = useSyncExternalStore(subscribe, getDismissed, () => true);
  const [closed, setClosed] = useState(false);
  if (dismissed || closed) return null;

  const close = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "yes");
    } catch {
      // storage blocked: just hide it for this visit
    }
    setClosed(true);
  };

  return (
    <div
      role="region"
      aria-label="Privacy notice"
      className="fixed inset-x-0 bottom-0 flex flex-wrap items-center gap-3 border-t bg-cream p-3"
    >
      <p className="flex-1">
        Simmer uses one cookie to keep you signed in, and shows your reviews and favorites publicly. Your email and
        phone stay private.{" "}
        <Link href="/privacy" className="underline">
          Read the privacy policy
        </Link>
      </p>
      <button id="privacy-ok-btn" type="button" onClick={close} className="btn btn-primary">
        Got it
      </button>
    </div>
  );
}
