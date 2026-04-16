import { PageHeader, KpiCard, Card, Badge, Button, TagChip, SegmentedTabs } from "@/components/ui";
import { IconPlus } from "@/components/icons";

const internal = [
  { title: "名刺スキャンから顧客自動登録", votes: 22, proposer: "佐々木 健", tone: "brand" as const, sent: true },
  { title: "案件の承認フローを追加", votes: 18, proposer: "田中 美咲", tone: "sky" as const, sent: true },
  { title: "請求書テンプレの自社ロゴ対応", votes: 15, proposer: "山田 花子", tone: "amber" as const, sent: false },
  { title: "Outlook予定との連携", votes: 12, proposer: "鈴木 一郎", tone: "violet" as const, sent: false },
  { title: "顧客への自動リマインドメール", votes: 8, proposer: "高橋 真", tone: "ink" as const, sent: false },
];

const official = [
  { title: "勤怠の打刻に位置情報", votes: 342, state: "実装予定", tone: "brand" as const },
  { title: "Slack通知連携", votes: 298, state: "検討中", tone: "amber" as const },
  { title: "ガントチャート表示", votes: 211, state: "検討中", tone: "amber" as const },
];

export default function VotesInternalPage() {
  return (
    <>
      <PageHeader
        breadcrumb="運用 / 投票（社内）"
        title="機能要望・投票"
        desc="社内で要望を集めて、運営へ送信。毎月1件が翌月実装されます。"
        actions={<Button variant="primary" icon={<IconPlus className="w-4 h-4" />}>要望を追加</Button>}
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
        <KpiCard label="社内の要望" value="12" tag="収集中" tagTone="sky" />
        <KpiCard label="運営へ送信済" value="5" tag="今月" tagTone="brand" />
        <KpiCard label="参加メンバー" value="28" tag="/ 38" tagTone="ink" />
        <KpiCard label="残り日数" value="8日" tag="締切" tagTone="amber" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card className="xl:col-span-2" padded={false} title="社内の要望" desc="社員が投稿・投票し、上位を運営へ送ります" action={
          <SegmentedTabs options={["全て", "未送信", "送信済"]} active="全て" />
        }>
          <ul className="divide-y divide-ink-100">
            {internal.map((r) => (
              <li key={r.title} className="flex items-start gap-4 px-5 py-4 hover:bg-ink-50/60">
                <div className="flex flex-col items-center gap-0.5 shrink-0 pt-1">
                  <button className="text-ink-400 hover:text-brand-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" d="M5 15l7-7 7 7"/></svg>
                  </button>
                  <span className="text-sm font-bold text-ink-800 tabular-nums">{r.votes}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-ink-900">{r.title}</div>
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <TagChip tone={r.tone}>{r.proposer}</TagChip>
                    {r.sent ? <Badge tone="brand" dot>運営送信済</Badge> : <Badge tone="ink">社内収集中</Badge>}
                  </div>
                </div>
                <div className="shrink-0 flex items-center gap-1">
                  {!r.sent && <Button size="sm" variant="primary">運営へ送る</Button>}
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="運営の公式候補" desc="全テナント横断で投票中">
          <ul className="space-y-3">
            {official.map((o, i) => (
              <li key={o.title} className="p-3 rounded-lg bg-ink-50">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-5 h-5 rounded-md bg-ink-200 text-ink-700 flex items-center justify-center text-[10px] font-bold">{i + 1}</div>
                  <Badge tone={o.tone}>{o.state}</Badge>
                </div>
                <div className="text-sm font-medium text-ink-900">{o.title}</div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[11px] text-ink-500 tabular-nums">{o.votes} 票</span>
                  <Button size="sm">投票する</Button>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
