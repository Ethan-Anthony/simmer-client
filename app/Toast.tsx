"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

// A short message in the corner that goes away on its own (or with ✕).
// `content` can include links, e.g. "Log in to save favorites".
type Toast = { id: number; content: ReactNode };

const ToastContext = createContext<((content: ReactNode) => void) | null>(null);

const TOAST_MS = 6000;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null);
  const showToast = useCallback((content: ReactNode) => setToast({ id: Date.now(), content }), []);

  // Hide after a few seconds; a new toast restarts the timer.
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), TOAST_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div aria-live="polite" className="fixed top-4 right-4 left-4 z-10 flex justify-end sm:left-auto">
        {toast && (
          <div role="status" className="flex max-w-sm items-start gap-3 border bg-cream p-3 shadow">
            <div className="flex-1">{toast.content}</div>
            <button type="button" aria-label="Dismiss" onClick={() => setToast(null)} className="px-1">
              ✕
            </button>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const showToast = useContext(ToastContext);
  if (!showToast) throw new Error("useToast must be used inside ToastProvider");
  return showToast;
}
