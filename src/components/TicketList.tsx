import type { Ticket } from "../types";

type TicketListProps = {
  tickets: Ticket[];
  selectedTicketId: number | null;
  onSelect: (ticketId: number) => void;
};

const statusLabel = {
  todo: "未着手",
  in_progress: "対応中",
  done: "完了",
};

const priorityLabel = {
  low: "低",
  medium: "中",
  high: "高",
};

export function TicketList({
  tickets,
  selectedTicketId,
  onSelect,
}: TicketListProps) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>チケット一覧</h2>
        <p>親コンポーネントで保持したstateをpropsで受けて表示します。</p>
      </div>

      <div className="ticket-list">
        {tickets.length === 0 ? (
          <div className="empty-state">
            条件に一致するチケットがありません。検索条件を見直してください。
          </div>
        ) : null}

        {tickets.map((ticket) => (
          <button
            className={`ticket-card ${
              selectedTicketId === ticket.id ? "is-selected" : ""
            }`}
            key={ticket.id}
            onClick={() => onSelect(ticket.id)}
            type="button"
          >
            <div className="ticket-card-top">
              <strong>{ticket.title}</strong>
              <span className={`priority priority-${ticket.priority}`}>
                {priorityLabel[ticket.priority]}
              </span>
            </div>

            <p>{ticket.description}</p>

            <div className="ticket-meta">
              <span>{ticket.team}</span>
              <span>{ticket.owner}</span>
              <span>{statusLabel[ticket.status]}</span>
              <span>{ticket.dueDate}</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
