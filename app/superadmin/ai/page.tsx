import { PageHeader, KpiCard, Card, Badge, Button, SegmentedTabs } from "@/components/ui";

const tenantUsage = [
  { name: "メイセイ工業", calls: 18420, cost: "$142.8", trend: "up", limit: 80 },
  { name: "株式会社クワデン", calls: 9840, cost: "$76.2", trend: "up", limit: 52 },
  { name: "東和ロジスティクス", calls: 6102, cost: "$48.1", trend: "flat", limit: 31 },
  { name: "株式会社ノース", calls: 4210, cost: "$32.6", trend: "up", limit: 22 },
  { name: "Baryon Labs", calls: 28102, cost: "$218.4", trend: "warn", limit: 148 },
  { name: "ソラリス法律事務所", calls: 1810, cost: "$14.2", trend: "flat", limit: 9 },
];

export default function AiPage() {
  return (
    <>
      <PageHeader
        breadcrumb="運営 / AI使用量モニタ"
        title="AI使用量モニタ"
        desc="Vercel AI Gateway経由の呼出状況、コスト、異常検知。"
        actions={
          <>
            <Button>レート制限を設定</Button>
            <Button variant="primary">プロバイダ切替</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
        <KpiCard label="今月コスト" value="$842" tag="AI Gateway" tagTone="violet" delta="+22%" deltaTone="warn" />
        <KpiCard label="呼出回数" value="128,402" tag="合計" tagTone="ink" delta="+18%" deltaTone="up" />
        <KpiCard label="平均レイテンシ" value="1.2s" tag="p95" tagTone="brand" />
        <KpiCard label="異常検知" value="1" tag="要確認" tagTone="rose" subValue="Baryon Labs" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-6">
        <Card className="xl:col-span-2" title="日別コスト推移" desc="過去30日 / USD" action={<SegmentedTabs options={["コスト", "呼出数", "レイテンシ"]} active="コスト" />}>
          <svg viewBox="0 0 600 180" className="w-full h-44">
            <g stroke="#eceef3" strokeWidth="1">
              <line x1="0" y1="30" x2="600" y2="30" />
              <line x1="0" y1="90" x2="600" y2="90" />
              <line x1="0" y1="150" x2="600" y2="150" />
            </g>
            <path d="M0,140 L20,135 L40,130 L60,128 L80,110 L100,115 L120,100 L140,95 L160,90 L180,82 L200,75 L220,70 L240,75 L260,60 L280,55 L300,50 L320,42 L340,48 L360,35 L380,40 L400,30 L420,42 L440,48 L460,55 L480,45 L500,38 L520,30 L540,25 L560,28 L580,20 L600,18"
                  fill="none" stroke="#8b5cf6" strokeWidth="2.5" />
            <path d="M0,140 L20,135 L40,130 L60,128 L80,110 L100,115 L120,100 L140,95 L160,90 L180,82 L200,75 L220,70 L240,75 L260,60 L280,55 L300,50 L320,42 L340,48 L360,35 L380,40 L400,30 L420,42 L440,48 L460,55 L480,45 L500,38 L520,30 L540,25 L560,28 L580,20 L600,18 L600,180 L0,180 Z"
                  fill="#ddd6fe" fillOpacity="0.5" />
          </svg>
        </Card>

        <Card title="プロバイダ別">
          <ul className="space-y-4">
            {[
              { name: "Claude Opus 4.6", pct: 48, cost: "$404", color: "bg-violet-500" },
              { name: "Claude Sonnet 4.6", pct: 32, cost: "$269", color: "bg-sky-500" },
              { name: "Claude Haiku 4.5", pct: 14, cost: "$118", color: "bg-brand-500" },
              { name: "フォールバック", pct: 6, cost: "$51", color: "bg-amber-500" },
            ].map((p) => (
              <li key={p.name}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-ink-800 font-medium">{p.name}</span>
                  <span className="tabular-nums text-ink-900 font-semibold">{p.cost}</span>
                </div>
                <div className="h-1.5 bg-ink-100 rounded-full overflow-hidden"><div className={`h-full rounded-full ${p.color}`} style={{width:`${p.pct}%`}}/></div>
                <div className="text-[11px] text-ink-500 mt-1 tabular-nums">{p.pct}%</div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card padded={false} title="テナント別使用量" desc="上位6社 / 今月" action={<Button size="sm">エクスポート</Button>}>
        <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm">
          <thead className="text-xs text-ink-500 bg-ink-50/70">
            <tr className="text-left">
              <th className="font-medium px-5 py-2.5">テナント</th>
              <th className="font-medium px-3 py-2.5 text-right">呼出回数</th>
              <th className="font-medium px-3 py-2.5 text-right">コスト</th>
              <th className="font-medium px-3 py-2.5">制限</th>
              <th className="font-medium px-3 py-2.5">状態</th>
              <th className="font-medium px-3 py-2.5"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {tenantUsage.map((t) => (
              <tr key={t.name} className="hover:bg-ink-50/60 cursor-pointer">
                <td className="px-5 py-3 font-medium text-ink-900">{t.name}</td>
                <td className="px-3 py-3 text-right tabular-nums text-ink-700">{t.calls.toLocaleString()}</td>
                <td className="px-3 py-3 text-right tabular-nums font-medium text-ink-900">{t.cost}</td>
                <td className="px-3 py-3 w-40">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-ink-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${t.limit > 100 ? "bg-rose-500" : t.limit > 70 ? "bg-amber-500" : "bg-brand-500"}`} style={{width:`${Math.min(t.limit,100)}%`}} />
                    </div>
                    <span className="text-xs tabular-nums text-ink-600 w-9 text-right">{t.limit}%</span>
                  </div>
                </td>
                <td className="px-3 py-3">
                  {t.trend === "warn" ? <Badge tone="rose" dot>超過</Badge>
                    : t.trend === "up" ? <Badge tone="sky" dot>増加傾向</Badge>
                    : <Badge tone="ink" dot>安定</Badge>}
                </td>
                <td className="px-3 py-3 text-right"><button className="text-xs text-brand-600 hover:underline">詳細</button></td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </Card>
    </>
  );
}
