import { startTransition } from "react";
import type { TicketPriority, TicketStatus } from "../types";

type FilterStatus = TicketStatus | "all";
type FilterPriority = TicketPriority | "all";

type TicketFiltersProps = {
  keyword: string;
  status: FilterStatus;
  priority: FilterPriority;
  onKeywordChange: (value: string) => void;
  onStatusChange: (value: FilterStatus) => void;
  onPriorityChange: (value: FilterPriority) => void;
};

export function TicketFilters({
  keyword,
  status,
  priority,
  onKeywordChange,
  onStatusChange,
  onPriorityChange,
}: TicketFiltersProps) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>一覧フィルタ</h2>
        <p>入力値をstateで持って、表示対象をReact側で絞り込みます。</p>
      </div>

      <div className="filters">
        <label className="field">
          <span>キーワード</span>
          <input
            value={keyword}
            onChange={(event) => onKeywordChange(event.target.value)}
            placeholder="タイトル・説明・担当者で検索"
          />
        </label>

        <label className="field">
          <span>ステータス</span>
          <select
            value={status}
            onChange={(event) => {
              startTransition(() => {
                onStatusChange(event.target.value as FilterStatus);
              });
            }}
          >
            <option value="all">すべて</option>
            <option value="todo">未着手</option>
            <option value="in_progress">対応中</option>
            <option value="done">完了</option>
          </select>
        </label>

        <label className="field">
          <span>優先度</span>
          <select
            value={priority}
            onChange={(event) => {
              startTransition(() => {
                onPriorityChange(event.target.value as FilterPriority);
              });
            }}
          >
            <option value="all">すべて</option>
            <option value="high">高</option>
            <option value="medium">中</option>
            <option value="low">低</option>
          </select>
        </label>
      </div>
    </section>
  );
}
