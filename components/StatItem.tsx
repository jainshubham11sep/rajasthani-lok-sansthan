export default function StatItem({
  value,
  label,
  tone = "paper",
}: {
  value: string;
  label: string;
  tone?: "paper" | "ink";
}) {
  return (
    <div>
      <div
        className={`font-display text-3xl font-bold leading-none sm:text-4xl ${
          tone === "paper" ? "text-saffron-light" : "text-maroon"
        }`}
      >
        {value}
      </div>
      <div
        className={`mt-2.5 text-xs uppercase tracking-[0.12em] ${
          tone === "paper" ? "text-paper/60" : "text-ink-soft"
        }`}
      >
        {label}
      </div>
    </div>
  );
}
