import { PageHeader, KpiCard, Card, Badge, Button, SegmentedTabs } from "@/components/ui";

const scripts = [
  { name: "残業代の自動計算", tenant: "メイセイ工業", trigger: "レコード更新", runs: 412, avg: "120ms", errorRate: 0, state: "稼働中", tone: "brand" as const, last: "3分前" },
  { name: "案件完了時の請求書生成", tenant: "株式会社クワデン", trigger: "手動", runs: 38, avg: "820ms", errorRate: 2, state: "稼働中", tone: "brand" as const, last: "2時間前" },
  { name: "月次売上集計", tenant: "東和ロジスティクス", trigger: "cron (月初)", runs: 6, avg: "3.2s", errorRate: 0, state: "稼働中", tone: "brand" as const, last: "12日前" },
  { name: "工数配分の最適化（β）", tenant: "Baryon Labs", trigger: "手動", runs: 142, avg: "8.4s", errorRate: 18, state: "異常", tone: "rose" as const, last: "8分前" },
  { name: "顧客ランク自動判定", tenant: "株式会社ノース", trigger: "レコード作成", runs: 86, avg: "210ms", errorRate: 0, state: "稼働中", tone: "brand" as const, last: "1時間前" },
  { name: "旧フォーマット変換", tenant: "ソラリス法律事務所", trigger: "手動", runs: 0, avg: "-", errorRate: 0, state: "停止", tone: "ink" as const, last: "先週" },
];

export default function SandboxPage() {
  return (
    <>
      <PageHeader
        breadcrumb="運営 / Sandbox監査"
        title="Sandbox ロジック監査"
        desc="AI機能ビルダーで生成されたユーザーコードの実行監視。異常リソース消費を検出します。"
        actions={
          <>
            <Button>ポリシー編集</Button>
            <Button variant="danger">全スクリプト一時停止</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
        <KpiCard label="稼働中スクリプト" value="284" tag="全テナント" tagTone="brand" />
        <KpiCard label="今日の実行回数" value="4,218" tag="24h" tagTone="ink" delta="+8%" deltaTone="up" />
        <KpiCard label="平均実行時間" value="340ms" tag="p95" tagTone="sky" />
        <KpiCard label="異常スクリプト" value="1" tag="要対応" tagTone="rose" subValue="Baryon Labs" />
      </div>

      <Card className="mb-6 border-rose-200 bg-rose-50/30">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>
          </div>
          <div className="flex-1">
            <div className="text-sm font-semibold text-ink-900">異常リソース消費を検出</div>
            <div className="text-xs text-ink-600 mt-1">
              <span className="font-medium">Baryon Labs</span> の「工数配分の最適化（β）」がエラー率18%・平均実行8.4秒。メモリ制限に近接しています。
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button size="sm">詳細</Button>
            <Button size="sm" variant="danger">強制停止</Button>
          </div>
        </div>
      </Card>

      <Card padded={false} title="スクリプト一覧" desc="全テナント横断 / 直近更新順" action={
        <SegmentedTabs options={["全て", "稼働中", "異常", "停止"]} active="全て" />
      }>
        <div className="overflow-x-auto"><table className="w-full min-w-[900px] text-sm">
          <thead className="text-xs text-ink-500 bg-ink-50/70">
            <tr className="text-left">
              <th className="font-medium px-5 py-2.5">スクリプト名</th>
              <th className="font-medium px-3 py-2.5">テナント</th>
              <th className="font-medium px-3 py-2.5">トリガー</th>
              <th className="font-medium px-3 py-2.5 text-right">実行回数</th>
              <th className="font-medium px-3 py-2.5 text-right">平均時間</th>
              <th className="font-medium px-3 py-2.5 text-right">エラー率</th>
              <th className="font-medium px-3 py-2.5">状態</th>
              <th className="font-medium px-3 py-2.5">最終</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {scripts.map((s) => (
              <tr key={s.name} className="hover:bg-ink-50/60 cursor-pointer">
                <td className="px-5 py-3">
                  <div className="font-medium text-ink-900">{s.name}</div>
                </td>
                <td className="px-3 py-3 text-ink-600">{s.tenant}</td>
                <td className="px-3 py-3"><code className="text-xs bg-ink-100 text-ink-700 px-1.5 py-0.5 rounded">{s.trigger}</code></td>
                <td className="px-3 py-3 text-right tabular-nums text-ink-700">{s.runs.toLocaleString()}</td>
                <td className="px-3 py-3 text-right tabular-nums text-ink-700">{s.avg}</td>
                <td className="px-3 py-3 text-right tabular-nums">
                  <span className={s.errorRate > 10 ? "text-rose-600 font-semibold" : s.errorRate > 0 ? "text-amber-600" : "text-ink-500"}>
                    {s.errorRate}%
                  </span>
                </td>
                <td className="px-3 py-3"><Badge tone={s.tone} dot>{s.state}</Badge></td>
                <td className="px-3 py-3 text-ink-500 text-xs">{s.last}</td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </Card>
    </>
  );
}
