import type { Ticket } from "../types";

export const mockTickets: Ticket[] = [
  {
    id: 101,
    title: "請求一覧の絞り込みが重い",
    description:
      "営業チームから、金額レンジとステータスを同時に切り替えると体感で遅いと報告あり。UIの分割と不要再描画の確認が必要。",
    team: "Sales Ops",
    owner: "Aiko",
    status: "in_progress",
    priority: "high",
    dueDate: "2026-04-18",
  },
  {
    id: 102,
    title: "CSVアップロード結果のエラー表示改善",
    description:
      "業務担当が原因を判断しづらい。項目名と行番号を含めたメッセージに整理したい。",
    team: "Backoffice",
    owner: "Ren",
    status: "todo",
    priority: "medium",
    dueDate: "2026-04-22",
  },
  {
    id: 103,
    title: "権限別メニューの表示制御",
    description:
      "管理者向けナビゲーションが一般ユーザーにも一瞬見えている。初期表示の条件分岐を見直す。",
    team: "Platform",
    owner: "Sora",
    status: "done",
    priority: "high",
    dueDate: "2026-04-11",
  },
  {
    id: 104,
    title: "問い合わせ詳細に担当部署を追加",
    description:
      "サポートからの依頼。顧客への一次回答前に、社内転送先を判断しやすくしたい。",
    team: "Support",
    owner: "Mei",
    status: "in_progress",
    priority: "low",
    dueDate: "2026-04-20",
  },
];
