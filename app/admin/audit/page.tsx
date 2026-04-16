import { PageHeader, KpiCard, Card, Badge, Button, TagChip, SegmentedTabs } from "@/components/ui";
import { IconSearch } from "@/components/icons";

const logs = [
  { actor: "桑田 天機", actorRole: "admin", action: "更新", target: "案件管理 / 基幹システム刷新 Phase2", icon: "edit", time: "15:42" },
  { actor: "佐々木 健", actorRole: "営業", action: "作成", target: "顧客管理 / 合同会社XYZ", icon: "create", time: "14:18" },
  { actor: "AI", actorRole: "system", action: "実行", target: "残業代の自動計算（38件処理）", icon: "ai", time: "13:55" },
  { actor: "田中 美咲", actorRole: "営業", action: "インポート", target: "顧客管理 / customers_202604.csv (124件)", icon: "import", time: "12:30" },
  { actor: "山田 花子", actorRole: "経理", action: "エクスポート", target: "給与計算 / payroll_2026_03.csv", icon: "export", time: "11:22" },
  { actor: "桑田 天機", actorRole: "admin", action: "権限変更", target: "ロール / 営業 のインポート権限を有効化", icon: "shield", time: "10:05" },
  { actor: "田中 美咲", actorRole: "営業", action: "削除", target: "案件管理 / テスト案件", icon: "delete", time: "昨日 18:22" },
  { actor: "桑田 天機", actorRole: "admin", action: "招待", target: "メンバー / yamamoto@example.com", icon: "invite", time: "昨日 15:10" },
];

const iconMap: Record<string, { path: string; tone: string }> = {
  edit: { path: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.4-9.4a2 2 0 112.8 2.8L11 19l-4 1 1-4 9.6-9.6z", tone: "bg-sky-50 text-sky-700" },
  create: { path: "M12 4v16m8-8H4", tone: "bg-brand-50 text-brand-700" },
  ai: { path: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2", tone: "bg-violet-50 text-violet-700" },
  import: { path: "M4 8V6a2 2 0 012-2h12a2 2 0 012 2v2M7 14l5-5 5 5M12 9v12", tone: "bg-sky-50 text-sky-700" },
  export: { path: "M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3", tone: "bg-amber-50 text-amber-700" },
  shield: { path: "M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z", tone: "bg-rose-50 text-rose-700" },
  delete: { path: "M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m1 0v14a2 2 0 01-2 2H8a2 2 0 01-2-2V6", tone: "bg-rose-50 text-rose-700" },
  invite: { path: "M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M12.5 7a4 4 0 11-8 0 4 4 0 018 0zM20 8v6M23 11h-6", tone: "bg-brand-50 text-brand-700" },
};

export default function AuditPage() {
  return (
    <>
      <PageHeader
        breadcrumb="運用 / 監査ログ"
        title="監査ログ"
        desc="自社内のすべての操作履歴。CSVでエクスポートしてレビューできます。"
        actions={<Button>CSVでエクスポート</Button>}
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
        <KpiCard label="今日の操作" value="128" tag="24h" tagTone="ink" />
        <KpiCard label="AI実行" value="42" tag="自動" tagTone="violet" />
        <KpiCard label="データ変更" value="86" tag="作成・更新・削除" tagTone="brand" />
        <KpiCard label="権限変更" value="1" tag="要注意" tagTone="amber" />
      </div>

      <Card padded={false} title="操作ログ" action={<SegmentedTabs options={["今日", "今週", "今月", "全て"]} active="今日" />}>
        <div className="p-5 pb-3 flex items-center gap-2 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <IconSearch className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input placeholder="ユーザー・対象で検索..." className="w-full pl-9 pr-3 py-2 rounded-lg bg-ink-50 border border-ink-200 text-sm outline-none focus:bg-white focus:border-brand-400 focus:ring-2 focus:ring-brand-100" />
          </div>
          <Button size="sm">ユーザーで絞り込み</Button>
          <Button size="sm">操作で絞り込み</Button>
        </div>
        <ul className="divide-y divide-ink-100">
          {logs.map((log, i) => {
            const ic = iconMap[log.icon];
            return (
              <li key={i} className="flex items-center gap-4 px-5 py-3 hover:bg-ink-50/60">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${ic.tone}`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d={ic.path} />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm text-ink-800">
                    <span className="font-medium">{log.actor}</span>
                    <TagChip tone={log.actorRole === "admin" ? "brand" : log.actorRole === "system" ? "violet" : "sky"}>
                      <span className="ml-1">{log.actorRole}</span>
                    </TagChip>
                    <span className="text-ink-600"> が {log.action}</span>
                  </div>
                  <div className="text-xs text-ink-500 mt-0.5 truncate">{log.target}</div>
                </div>
                <div className="text-xs text-ink-400 tabular-nums shrink-0">{log.time}</div>
              </li>
            );
          })}
        </ul>
      </Card>
    </>
  );
}
