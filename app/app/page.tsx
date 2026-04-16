import Link from "next/link";
import { PageHeader, KpiCard, Card, Badge, Button, TagChip } from "@/components/ui";
import { IconPlus } from "@/components/icons";

export default function EmployeeDashboard() {
  return (
    <>
      <PageHeader
        breadcrumb="マイダッシュボード"
        title={<>おかえりなさい、<span className="text-sky-600">佐々木</span>さん</>}
        desc="今日あなたが対応すべきことをまとめました。"
        actions={<Button icon={<IconPlus className="w-4 h-4" />}>ウィジットを編集</Button>}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 mb-6">
        <KpiCard label="担当案件" value="12" tag="進行中" tagTone="brand" delta="+2" deltaTone="up" />
        <KpiCard label="今週の期限" value="4" tag="タスク" tagTone="amber" />
        <KpiCard label="未読通知" value="4" tag="新着" tagTone="sky" />
        <KpiCard label="今月打刻" value="72h" tag="勤怠" tagTone="violet" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-6">
        <Card className="xl:col-span-2" padded={false} title="今日のタスク" desc="4件" action={
          <Link href="/app/tasks" className="text-xs text-sky-600 hover:underline">すべて</Link>
        }>
          <ul className="divide-y divide-ink-100">
            {[
              { title: "株式会社ABC 見積書作成", due: "今日 17:00", project: "基幹システム刷新 Phase2", priority: "高", pTone: "rose" as const, done: false },
              { title: "議事録まとめ送付", due: "今日 18:00", project: "WEB制作リニューアル", priority: "中", pTone: "amber" as const, done: false },
              { title: "勤怠承認依頼", due: "明日", project: null, priority: "低", pTone: "ink" as const, done: false },
              { title: "名刺データ入力", due: "今週中", project: null, priority: "低", pTone: "ink" as const, done: true },
            ].map((t, i) => (
              <li key={i} className="flex items-center gap-3 px-5 py-3 hover:bg-ink-50/60">
                <input type="checkbox" defaultChecked={t.done} className="w-4 h-4 rounded border-ink-300 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className={`text-sm font-medium truncate ${t.done ? "line-through text-ink-400" : "text-ink-900"}`}>{t.title}</div>
                  <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                    <span className="text-[11px] text-ink-500">{t.due}</span>
                    {t.project && <TagChip tone="sky">{t.project}</TagChip>}
                  </div>
                </div>
                <Badge tone={t.pTone}>{t.priority}</Badge>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="今日の打刻" desc="勤怠管理">
          <div className="p-5 rounded-xl bg-gradient-to-br from-sky-500 to-sky-600 text-white text-center">
            <div className="text-[11px] opacity-80">出勤中</div>
            <div className="text-3xl font-bold tabular-nums mt-1">09:02</div>
            <div className="text-xs opacity-80 mt-0.5">2026/04/14 (火)</div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              <button className="py-2 text-xs rounded-lg bg-white/15 hover:bg-white/25">休憩</button>
              <button className="py-2 text-xs rounded-lg bg-white text-sky-700 font-semibold">退勤</button>
            </div>
          </div>
          <div className="mt-4 space-y-1.5 text-xs text-ink-500">
            <div className="flex items-center justify-between">
              <span>今月勤務</span>
              <span className="tabular-nums font-medium text-ink-800">72h 30m</span>
            </div>
            <div className="flex items-center justify-between">
              <span>今月残業</span>
              <span className="tabular-nums font-medium text-ink-800">6h 12m</span>
            </div>
            <div className="flex items-center justify-between">
              <span>有給残</span>
              <span className="tabular-nums font-medium text-ink-800">12日</span>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card className="xl:col-span-2" padded={false} title="最近見た顧客・案件" desc="直近のアクセス">
          <ul className="divide-y divide-ink-100">
            {[
              { kind: "案件", title: "基幹システム刷新 Phase2", sub: "株式会社ABC ・ 進行中", tone: "sky" as const, time: "5分前" },
              { kind: "顧客", title: "合同会社XYZ", sub: "Aランク ・ 田中担当", tone: "brand" as const, time: "1時間前" },
              { kind: "議事録", title: "キックオフMTG 2026/04/12", sub: "基幹システム刷新 Phase2 配下", tone: "amber" as const, time: "昨日" },
              { kind: "案件", title: "WEB制作リニューアル", sub: "合同会社XYZ ・ 提案中", tone: "sky" as const, time: "昨日" },
            ].map((r, i) => (
              <li key={i} className="flex items-center gap-3 px-5 py-3 hover:bg-ink-50/60 cursor-pointer">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sky-400 to-sky-600 text-white flex items-center justify-center text-xs font-semibold shrink-0">
                  {r.title.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <TagChip tone={r.tone}>{r.kind}</TagChip>
                    <div className="text-sm font-medium text-ink-900 truncate">{r.title}</div>
                  </div>
                  <div className="text-xs text-ink-500 mt-0.5 truncate">{r.sub}</div>
                </div>
                <div className="text-xs text-ink-400 shrink-0">{r.time}</div>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="今月の投票" desc="残り8日" action={
          <Link href="/app/votes" className="text-xs text-sky-600 hover:underline">詳細</Link>
        }>
          <ul className="space-y-3">
            {[
              { rank: 1, title: "勤怠の打刻に位置情報", votes: 342, voted: true },
              { rank: 2, title: "Slack通知連携", votes: 298, voted: false },
              { rank: 3, title: "ガントチャート表示", votes: 211, voted: false },
            ].map((v) => (
              <li key={v.rank} className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-md bg-ink-100 text-ink-700 flex items-center justify-center text-[10px] font-bold">{v.rank}</div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm text-ink-800 truncate">{v.title}</div>
                  <div className="text-[11px] text-ink-500 tabular-nums">{v.votes} 票</div>
                </div>
                {v.voted ? (
                  <Badge tone="sky">投票済</Badge>
                ) : (
                  <Button size="sm">投票</Button>
                )}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
