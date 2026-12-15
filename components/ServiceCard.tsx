import type { ReactNode } from "react";

export default function ServiceCard({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-cream p-7 transition-colors hover:bg-cream-dark">
      <div className="text-saffron-dark">{icon}</div>
      <h3 className="mt-4 font-display text-lg font-bold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        {description}
      </p>
    </div>
  );
}
