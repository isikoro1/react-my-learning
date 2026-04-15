import type { Ticket } from "../types";

type TicketStatsProps = {
  tickets: Ticket[];
};

const labels = {
  todo: "未着手",
  in_progress: "対応中",
  done: "完了",
  high: "高優先度",
};

export function TicketStats({ tickets }: TicketStatsProps) {
  const todoCount = tickets.filter((ticket) => ticket.status === "todo").length;
  const progressCount = tickets.filter(
    (ticket) => ticket.status === "in_progress",
  ).length;
  const doneCount = tickets.filter((ticket) => ticket.status === "done").length;
  const highPriorityCount = tickets.filter(
    (ticket) => ticket.priority === "high",
  ).length;

  const stats = [
    { label: labels.todo, value: todoCount, tone: "amber" },
    { label: labels.in_progress, value: progressCount, tone: "blue" },
    { label: labels.done, value: doneCount, tone: "green" },
    { label: labels.high, value: highPriorityCount, tone: "rose" },
  ];

  return (
    <section className="stats-grid" aria-label="集計カード">
      {stats.map((stat) => (
        <article className={`stat-card tone-${stat.tone}`} key={stat.label}>
          <span>{stat.label}</span>
          <strong>{stat.value}</strong>
        </article>
      ))}
    </section>
  );
}
