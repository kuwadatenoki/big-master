import { PageHeader, KpiCard, Card, Badge, Button, TagChip, SegmentedTabs } from "@/components/ui";
import { IconPlus } from "@/components/icons";

const proposals = [
  { rank: 1, title: "勤怠の打刻に位置情報", proposer: "メイセイ工業さん", votes: 342, state: "実装予定", tone: "brand" as const, voted: true },
  { rank: 2, title: "Slack通知連携", proposer: "複数社", votes: 298, state: "検討中", tone: "amber" as const, voted: false },
  { rank: 3, title: "ガントチャート表示", proposer: "複数社", votes: 211, state: "検討中", tone: "amber" as const, voted: true },
  { rank: 4, title: "モバイルアプリ", proposer: "複数社", votes: 184, state: "長期", tone: "ink" as const, voted: false },
  { rank: 5, title: "Excelテンプレ出力", proposer: "東和ロジスティクスさん", votes: 156, state: "実現困難", tone: "rose" as const, voted: false },
  { rank: 6, title: "電子印鑑・ワークフロー", proposer: "複数社", votes: 142, state: "検討中", tone: "amber" as const, voted: false },
];

export default function EmployeeVotesPage() {
  return (
    <>
      <PageHeader
        breadcrumb="その他 / 機能要望・投票"
        title="機能要望・投票"
        desc="欲しい機能に投票しよう。毎月1件が翌月実装されます。"
        actions={<Button variant="primary" icon={<IconPlus className="w-4 h-4" />}>新しい要望を提案</Button>}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 mb-6">
        <KpiCard label="投票可能" value="48" tag="提案" tagTone="sky" />
        <KpiCard label="自分が投票" value="2" tag="今月" tagTone="brand" />
        <KpiCard label="残り日数" value="8日" tag="締切" tagTone="amber" />
        <KpiCard label="自分の提案" value="1" tag="採択待ち" tagTone="violet" />
      </div>

      <div className="mb-4">
        <SegmentedTabs options={["全て", "実装予定", "検討中", "長期", "実現困難"]} active="全て" />
      </div>

      <Card padded={false} title="提案ランキング" desc="今月の候補 / 全テナント横断">
        <ul className="divide-y divide-ink-100">
          {proposals.map((p) => (
            <li key={p.rank} className="flex items-start gap-3 sm:gap-4 px-4 sm:px-5 py-4 hover:bg-ink-50/60">
              <div className="w-9 h-9 rounded-lg bg-ink-100 text-ink-700 flex items-center justify-center text-sm font-bold tabular-nums shrink-0">
                {p.rank}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="text-sm font-semibold text-ink-900">{p.title}</div>
                  <Badge tone={p.tone}>{p.state}</Badge>
                </div>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  <TagChip tone="ink">{p.proposer}</TagChip>
                  <span className="text-xs text-ink-500 tabular-nums">{p.votes} 票</span>
                </div>
              </div>
              <div className="shrink-0">
                {p.voted ? (
                  <button className="px-3 py-1.5 text-xs rounded-lg bg-sky-50 text-sky-700 font-medium border border-sky-200 inline-flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" d="M5 13l4 4L19 7"/></svg>
                    投票済
                  </button>
                ) : (
                  <Button size="sm" variant="primary">投票する</Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
