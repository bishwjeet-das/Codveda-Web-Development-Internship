export default function StatsBar({ stats }) {
  const items = [
    { label: "Total Tasks", value: stats.total ?? 0, tone: "neutral" },
    { label: "To Do", value: stats.todo ?? 0, tone: "muted" },
    { label: "In Progress", value: stats.inProgress ?? 0, tone: "info" },
    { label: "Completed", value: stats.done ?? 0, tone: "success" },
    { label: "High Priority", value: stats.highPriority ?? 0, tone: "accent" },
  ];

  return (
    <section className="stats-grid" aria-label="Task summary">
      {items.map((item) => (
        <div className={`stat-card tone-${item.tone}`} key={item.label}>
          <strong className="stat-value">{item.value}</strong>
          <span className="stat-label">{item.label}</span>
        </div>
      ))}
    </section>
  );
}
