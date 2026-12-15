export default function SectionTag({
  children,
  tone = "maroon",
}: {
  children: string;
  tone?: "maroon" | "teal" | "saffron";
}) {
  const toneClasses = {
    maroon: "text-maroon",
    teal: "text-teal",
    saffron: "text-saffron-dark",
  }[tone];

  return (
    <span className={`eyebrow block ${toneClasses}`}>{children}</span>
  );
}
