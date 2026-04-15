# React Learning Lab

業務のフロントエンドで出やすい構成に寄せた、React学習用の小さなアプリです。

## この教材で触れること

- 親コンポーネントでのstate管理
- `props` による子コンポーネントへの受け渡し
- フォームのcontrolled component
- 一覧のフィルタリング
- 画面の責務でコンポーネントを分ける考え方
- `useDeferredValue` と `startTransition` の入り口

## 画面の見方

- 左上: 件数のサマリー
- 左中: 検索・絞り込み
- 左下: チケット一覧
- 右上: 選択中チケットの詳細
- 右下: 新規チケット登録フォーム

## 学習の進め方

1. まず [`src/App.tsx`](./src/App.tsx) を読み、どのstateをどこで持っているか確認する
2. 次に [`src/components/TicketList.tsx`](./src/components/TicketList.tsx) と [`src/components/TicketForm.tsx`](./src/components/TicketForm.tsx) を見て、`props` とイベント処理の流れを追う
3. フィルタ条件を1つ追加する
4. `mockTickets` をAPIレスポンスに見立てて `useEffect` で読み込む形に変更する
5. バリデーションやローディング表示を追加する

## 実行

```bash
cmd /c npm install
cmd /c npm run dev
```
