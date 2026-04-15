type DashboardHeaderProps = {
  totalCount: number;
  visibleCount: number;
};

export function DashboardHeader({
  totalCount,
  visibleCount,
}: DashboardHeaderProps) {
  return (
    <header className="hero">
      <div>
        <p className="eyebrow">React Learning Lab</p>
        <h1>業務画面っぽいReactを、小さく作って学ぶ</h1>
        <p className="hero-copy">
          一覧、絞り込み、詳細、フォーム追加を1画面にまとめた学習用ダッシュボードです。
          状態の持ち方とコンポーネント分割の基礎を、業務UIに近い形で触れます。
        </p>
      </div>

      <div className="hero-panel">
        <span>管理中チケット</span>
        <strong>{visibleCount}</strong>
        <small>全 {totalCount} 件から表示中</small>
      </div>
    </header>
  );
}
