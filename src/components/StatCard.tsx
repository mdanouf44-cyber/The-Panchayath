interface StatCardProps {
  label: string;
  value: string;
  tone?: "default" | "accent";
}

export function StatCard({ label, value, tone = "default" }: StatCardProps) {
  return (
    <article
      className={tone === "accent" ? "stat-card stat-card-accent" : "stat-card"}
    >
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}
