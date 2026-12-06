import type { ReactNode } from "react";

export default function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="card mb-6">
      <h2 className="mb-1 text-lg font-bold">{title}</h2>
      {children}
    </section>
  );
}
