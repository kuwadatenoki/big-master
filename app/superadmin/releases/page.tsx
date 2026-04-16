import { PageHeader, KpiCard, Card, Badge, Button, SegmentedTabs } from "@/components/ui";
import { IconRocket } from "@/components/icons";

const releases = [
  { version: "v1.24.0", title: "勤怠打刻の位置情報記録", state: "段階展開中", tone: "sky" as const, rollout: 35, tenants: "45 / 128", started: "2026-04-10", author: "運営 太郎" },
  { version: "v1.23.2", title: "投票UI改善", state: "全社展開", tone: "brand" as const, rollout: 100, tenants: "128 / 128", started: "2026-04-05", author: "運営 花子" },
  { version: "v1.23.1", title: "CSVインポートのバグ修正", state: "全社展開", tone: "brand" as const, rollout: 100, tenants: "128 / 128", started: "2026-04-02", author: "運営 太郎" },
  { version: "v1.23.0", title: "ダッシュボード ウィジット拡張", state: "全社展開", tone: "brand" as const, rollout: 100, tenants: "128 / 128", started: "2026-03-28", author: "運営 太郎" },
  { version: "v1.22.0", title: "AI機能ビルダー β", state: "ロールバック", tone: "rose" as const, rollout: 0, tenants: "0 / 128", started: "2026-03-15", author: "運営 花子" },
];

export default function ReleasesPage() {
  return (
    <>
      <PageHeader
        breadcrumb="運営 / 機能リリース管理"
        title="機能リリース管理"
        desc="段階的ロールアウト（Rolling Releases）で安全に機能を公開します。"
        actions={<Button variant="primary" icon={<IconRocket className="w-4 h-4" />}>新規リリース</Button>}
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
        <KpiCard label="有効機能数" value="142" tag="全社" tagTone="brand" />
        <KpiCard label="段階展開中" value="2" tag="進行中" tagTone="sky" />
        <KpiCard label="今月リリース" value="6" tag="4月" tagTone="ink" delta="+2" deltaTone="up" />
        <KpiCard label="ロールバック" value="1" tag="要確認" tagTone="rose" />
      </div>

      <Card className="mb-6" title="段階展開中のリリース" desc="v1.24.0 — 勤怠打刻の位置情報記録">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div className="p-3 rounded-lg bg-ink-50">
            <div className="text-xs text-ink-500">ロールアウト率</div>
            <div className="text-xl font-bold text-ink-900 mt-1 tabular-nums">35%</div>
          </div>
          <div className="p-3 rounded-lg bg-ink-50">
            <div className="text-xs text-ink-500">適用テナント</div>
            <div className="text-xl font-bold text-ink-900 mt-1 tabular-nums">45<span className="text-sm text-ink-500">/128</span></div>
          </div>
          <div className="p-3 rounded-lg bg-ink-50">
            <div className="text-xs text-ink-500">エラー率</div>
            <div className="text-xl font-bold text-brand-600 mt-1 tabular-nums">0.02%</div>
          </div>
          <div className="p-3 rounded-lg bg-ink-50">
            <div className="text-xs text-ink-500">開始</div>
            <div className="text-sm font-medium text-ink-900 mt-1 tabular-nums">2026-04-10 14:22</div>
          </div>
        </div>
        <div className="mb-2 flex items-center justify-between text-xs text-ink-500">
          <span>進捗</span>
          <span>ステージ 3 / 5</span>
        </div>
        <div className="flex gap-1.5">
          {[10, 25, 50, 75, 100].map((stage, i) => (
            <div key={stage} className="flex-1">
              <div className={`h-2 rounded-full ${i <= 2 ? "bg-brand-500" : "bg-ink-200"}`} />
              <div className={`text-[10px] mt-1 text-center tabular-nums ${i <= 2 ? "text-ink-700 font-medium" : "text-ink-400"}`}>{stage}%</div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-ink-100">
          <Button variant="primary">次のステージへ進む</Button>
          <Button>一時停止</Button>
          <Button variant="danger">ロールバック</Button>
        </div>
      </Card>

      <Card padded={false} title="リリース履歴" action={<SegmentedTabs options={["全て", "展開中", "全社展開", "ロールバック"]} active="全て" />}>
        <div className="overflow-x-auto"><table className="w-full min-w-[820px] text-sm">
          <thead className="text-xs text-ink-500 bg-ink-50/70">
            <tr className="text-left">
              <th className="font-medium px-5 py-2.5">バージョン</th>
              <th className="font-medium px-3 py-2.5">機能</th>
              <th className="font-medium px-3 py-2.5">状態</th>
              <th className="font-medium px-3 py-2.5">ロールアウト</th>
              <th className="font-medium px-3 py-2.5">テナント</th>
              <th className="font-medium px-3 py-2.5">開始日</th>
              <th className="font-medium px-3 py-2.5">担当</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {releases.map((r) => (
              <tr key={r.version} className="hover:bg-ink-50/60 cursor-pointer">
                <td className="px-5 py-3 font-mono text-xs text-ink-700 tabular-nums">{r.version}</td>
                <td className="px-3 py-3 font-medium text-ink-900">{r.title}</td>
                <td className="px-3 py-3"><Badge tone={r.tone} dot>{r.state}</Badge></td>
                <td className="px-3 py-3 w-32">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-ink-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${r.rollout === 100 ? "bg-brand-500" : r.rollout === 0 ? "bg-rose-500" : "bg-sky-500"}`} style={{ width: `${r.rollout}%` }} />
                    </div>
                    <span className="text-xs tabular-nums text-ink-600 w-9 text-right">{r.rollout}%</span>
                  </div>
                </td>
                <td className="px-3 py-3 text-ink-600 tabular-nums text-xs">{r.tenants}</td>
                <td className="px-3 py-3 text-ink-500 text-xs tabular-nums">{r.started}</td>
                <td className="px-3 py-3 text-ink-600 text-xs">{r.author}</td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </Card>
    </>
  );
}
