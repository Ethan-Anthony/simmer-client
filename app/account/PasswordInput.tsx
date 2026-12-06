"use client";

import { useState } from "react";

// Password field that stays hidden unless the user asks to see it.
export default function PasswordInput({
  id,
  value,
  onChange,
  placeholder = "password",
  autoComplete,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="flex gap-1">
      <input
        id={id}
        type={visible ? "text" : "password"}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 border p-1"
      />
      <button
        type="button"
        onClick={() => setVisible(!visible)}
        aria-label={visible ? "Hide password" : "Show password"}
        className="btn"
      >
        {visible ? "Hide" : "Show"}
      </button>
    </div>
  );
}
