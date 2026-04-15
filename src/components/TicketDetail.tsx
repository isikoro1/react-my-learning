import type { Ticket } from "../types";

type TicketDetailProps = {
  ticket: Ticket | null;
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

export function TicketDetail({ ticket }: TicketDetailProps) {
  return (
    <section className="panel detail-panel">
      <div className="panel-heading">
        <h2>詳細</h2>
        <p>選択中アイテムの表示先を分けると、業務画面でよくある構成になります。</p>
      </div>

      {ticket ? (
        <div className="detail-body">
          <h3>{ticket.title}</h3>
          <p>{ticket.description}</p>

          <dl className="detail-grid">
            <div>
              <dt>担当チーム</dt>
              <dd>{ticket.team}</dd>
            </div>
            <div>
              <dt>担当者</dt>
              <dd>{ticket.owner}</dd>
            </div>
            <div>
              <dt>ステータス</dt>
              <dd>{statusLabel[ticket.status]}</dd>
            </div>
            <div>
              <dt>優先度</dt>
              <dd>{priorityLabel[ticket.priority]}</dd>
            </div>
            <div>
              <dt>期限</dt>
              <dd>{ticket.dueDate}</dd>
            </div>
            <div>
              <dt>ID</dt>
              <dd>#{ticket.id}</dd>
            </div>
          </dl>
        </div>
      ) : (
        <div className="empty-state">一覧からチケットを選択してください。</div>
      )}
    </section>
  );
}
