import { useState, type FormEvent } from "react";
import type { TicketDraft } from "../types";

type TicketFormProps = {
  onCreate: (ticket: TicketDraft) => void;
};

const initialDraft: TicketDraft = {
  title: "",
  description: "",
  team: "Support",
  owner: "",
  status: "todo",
  priority: "medium",
  dueDate: "",
};

export function TicketForm({ onCreate }: TicketFormProps) {
  const [draft, setDraft] = useState<TicketDraft>(initialDraft);

  function updateField<Key extends keyof TicketDraft>(
    key: Key,
    value: TicketDraft[Key],
  ) {
    setDraft((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!draft.title.trim() || !draft.owner.trim() || !draft.dueDate) {
      return;
    }

    onCreate({
      ...draft,
      title: draft.title.trim(),
      description: draft.description.trim(),
      owner: draft.owner.trim(),
    });
    setDraft(initialDraft);
  }

  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>新規登録</h2>
        <p>フォームの入力値もstateで保持し、submitで一覧に追加します。</p>
      </div>

      <form className="ticket-form" onSubmit={handleSubmit}>
        <label className="field">
          <span>タイトル</span>
          <input
            value={draft.title}
            onChange={(event) => updateField("title", event.target.value)}
            placeholder="例: 顧客一覧の並び順を固定したい"
          />
        </label>

        <label className="field">
          <span>説明</span>
          <textarea
            rows={4}
            value={draft.description}
            onChange={(event) => updateField("description", event.target.value)}
            placeholder="何が困っていて、何を直したいか"
          />
        </label>

        <div className="form-grid">
          <label className="field">
            <span>担当チーム</span>
            <select
              value={draft.team}
              onChange={(event) => updateField("team", event.target.value)}
            >
              <option value="Support">Support</option>
              <option value="Sales Ops">Sales Ops</option>
              <option value="Backoffice">Backoffice</option>
              <option value="Platform">Platform</option>
            </select>
          </label>

          <label className="field">
            <span>担当者</span>
            <input
              value={draft.owner}
              onChange={(event) => updateField("owner", event.target.value)}
              placeholder="例: Yuna"
            />
          </label>

          <label className="field">
            <span>ステータス</span>
            <select
              value={draft.status}
              onChange={(event) => updateField("status", event.target.value as TicketDraft["status"])}
            >
              <option value="todo">未着手</option>
              <option value="in_progress">対応中</option>
              <option value="done">完了</option>
            </select>
          </label>

          <label className="field">
            <span>優先度</span>
            <select
              value={draft.priority}
              onChange={(event) =>
                updateField("priority", event.target.value as TicketDraft["priority"])
              }
            >
              <option value="high">高</option>
              <option value="medium">中</option>
              <option value="low">低</option>
            </select>
          </label>

          <label className="field">
            <span>期限</span>
            <input
              type="date"
              value={draft.dueDate}
              onChange={(event) => updateField("dueDate", event.target.value)}
            />
          </label>
        </div>

        <button className="primary-button" type="submit">
          チケットを追加
        </button>
      </form>
    </section>
  );
}
