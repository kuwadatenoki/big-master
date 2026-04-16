import { PageHeader, KpiCard, Card, Badge, Button, SegmentedTabs, TagChip } from "@/components/ui";

const proposals = [
  { rank: 1, title: "勤怠の打刻に位置情報", cluster: "勤怠", votes: 342, tenants: 18, state: "実装予定", tone: "brand" as const, note: "来月実装予定。設計確認中。" },
  { rank: 2, title: "Slack通知連携", cluster: "通知", votes: 298, tenants: 22, state: "検討中", tone: "amber" as const, note: "外部API連携の基盤整備が必要" },
  { rank: 3, title: "ガントチャート表示", cluster: "案件管理", votes: 211, tenants: 14, state: "検討中", tone: "amber" as const, note: "ウィジット化で対応検討" },
  { rank: 4, title: "モバイルアプリ", cluster: "プラットフォーム", votes: 184, tenants: 29, state: "長期", tone: "ink" as const, note: "Q3以降の検討" },
  { rank: 5, title: "Excelテンプレ出力", cluster: "入出力", votes: 156, tenants: 11, state: "実現困難", tone: "rose" as const, note: "CSVで代替提案" },
  { rank: 6, title: "電子印鑑・ワークフロー", cluster: "承認", votes: 142, tenants: 9, state: "検討中", tone: "amber" as const, note: "需要見極め中" },
  { rank: 7, title: "多言語対応（英語）", cluster: "プラットフォーム", votes: 98, tenants: 7, state: "長期", tone: "ink" as const, note: "" },
];

export default function VotesPage() {
  return (
    <>
      <PageHeader
        breadcrumb="運営 / 機能投票管理"
        title="機能投票管理"
        desc="全テナントからの要望を集計し、翌月実装を選定します。"
        actions={
          <>
            <Button>今月を締め切る</Button>
            <Button variant="primary">実装機能を確定</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
        <KpiCard label="投票数（今月）" value="1,842" tag="票" tagTone="brand" delta="+12%" deltaTone="up" />
        <KpiCard label="提案数" value="48" tag="クラスタ後" tagTone="sky" subValue="元 142件" />
        <KpiCard label="参加テナント" value="86" tag="/ 128" tagTone="ink" />
        <KpiCard label="残り日数" value="8日" tag="締切" tagTone="amber" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card className="xl:col-span-2" padded={false} title="提案ランキング" desc="AIで類似要望をクラスタリング済み" action={
          <SegmentedTabs options={["全て", "実装予定", "検討中", "長期", "実現困難"]} active="全て" />
        }>
          <ul className="divide-y divide-ink-100">
            {proposals.map((p) => (
              <li key={p.rank} className="flex items-start gap-4 px-5 py-4 hover:bg-ink-50/60">
                <div className="w-8 h-8 rounded-lg bg-ink-100 text-ink-700 flex items-center justify-center text-sm font-bold tabular-nums shrink-0">
                  {p.rank}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="text-sm font-semibold text-ink-900">{p.title}</div>
                    <TagChip tone="ink">{p.cluster}</TagChip>
                    <Badge tone={p.tone}>{p.state}</Badge>
                  </div>
                  <div className="text-xs text-ink-500 mt-1 tabular-nums">
                    {p.votes} 票 ・ {p.tenants} 社から要望
                  </div>
                  {p.note && <div className="text-xs text-ink-600 mt-1.5">{p.note}</div>}
                </div>
                <div className="shrink-0 flex items-center gap-1">
                  <Button size="sm">詳細</Button>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <div className="space-y-5">
          <Card title="クラスタ別の票" desc="AIによる自動分類">
            <ul className="space-y-3">
              {[
                { name: "勤怠", votes: 412, color: "bg-brand-500", pct: 28 },
                { name: "通知", votes: 298, color: "bg-sky-500", pct: 20 },
                { name: "案件管理", votes: 265, color: "bg-amber-500", pct: 18 },
                { name: "入出力", votes: 198, color: "bg-violet-500", pct: 13 },
                { name: "承認", votes: 156, color: "bg-rose-500", pct: 10 },
                { name: "その他", votes: 170, color: "bg-ink-300", pct: 11 },
              ].map((c) => (
                <li key={c.name}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-ink-800">{c.name}</span>
                    <span className="tabular-nums text-xs text-ink-500">{c.votes} 票</span>
                  </div>
                  <div className="h-1.5 bg-ink-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${c.color}`} style={{ width: `${c.pct * 3}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </Card>

          <Card title="今月実装の候補" desc="運営判断">
            <div className="p-4 rounded-lg bg-brand-50 border border-brand-200">
              <div className="text-xs text-brand-700 font-semibold tracking-wider mb-1">CANDIDATE</div>
              <div className="text-sm font-semibold text-ink-900">勤怠の打刻に位置情報</div>
              <div className="text-xs text-ink-600 mt-1 tabular-nums">342票 / 18社</div>
              <div className="flex items-center gap-2 mt-3">
                <Button size="sm" variant="primary">確定する</Button>
                <Button size="sm">スキップ</Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
