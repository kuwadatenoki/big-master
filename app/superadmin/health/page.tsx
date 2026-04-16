import { PageHeader, KpiCard, Card, Badge, Button, SegmentedTabs } from "@/components/ui";

const services = [
  { name: "Next.js (Vercel)", state: "ok", uptime: "99.99%", latency: "p95 182ms", region: "hnd1, iad1", note: "Fluid Compute / 24 instances" },
  { name: "Postgres (Neon)", state: "ok", uptime: "99.98%", latency: "p95 12ms", region: "ap-northeast-1", note: "connections 128 / 500" },
  { name: "AI Gateway", state: "warn", uptime: "99.84%", latency: "p95 1.2s", region: "global", note: "Baryon Labs のみレート制限発動" },
  { name: "Vercel Sandbox", state: "ok", uptime: "100%", latency: "起動 1.8s", region: "iad1", note: "実行 142件/日" },
  { name: "Blob Storage", state: "ok", uptime: "100%", latency: "p95 48ms", region: "global", note: "412 GB 使用" },
  { name: "Clerk (Auth)", state: "ok", uptime: "99.97%", latency: "p95 92ms", region: "global", note: "認証イベント 8,420/日" },
];

const incidents = [
  { time: "2026-04-12 13:18", title: "AI Gateway レート制限を引き上げ", severity: "対応済", tone: "brand" as const },
  { time: "2026-04-10 02:45", title: "Neon Postgres 一時的なレイテンシ増", severity: "解決", tone: "brand" as const },
  { time: "2026-04-05 22:10", title: "Vercel デプロイ失敗 → ロールバック", severity: "解決", tone: "brand" as const },
  { time: "2026-03-28 11:30", title: "Sandbox メモリ上限超過多発", severity: "対応済", tone: "brand" as const },
];

const dot = { ok: "bg-brand-500", warn: "bg-amber-500", ng: "bg-rose-500" } as const;
const stateLabel = { ok: "正常", warn: "注意", ng: "障害" } as const;
const stateTone = { ok: "brand", warn: "amber", ng: "rose" } as const;

export default function HealthPage() {
  return (
    <>
      <PageHeader
        breadcrumb="運営 / システムヘルス"
        title="システムヘルス"
        desc="稼働状況・レイテンシ・インシデント履歴。"
        actions={<Button>アラート設定</Button>}
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
        <KpiCard label="総合ステータス" value="正常" tag="稼働中" tagTone="brand">
          <div className="mt-2 flex items-center gap-1.5 text-xs text-ink-500">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
            1サービスに注意
          </div>
        </KpiCard>
        <KpiCard label="稼働率（30日）" value="99.96%" tag="SLA 99.9%" tagTone="brand" delta="+0.02%" deltaTone="up" />
        <KpiCard label="エラー率（24h）" value="0.03%" tag="良好" tagTone="brand" />
        <KpiCard label="インシデント（今月）" value="2" tag="解決済" tagTone="ink" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-6">
        <Card className="xl:col-span-2" title="リクエスト処理時間" desc="過去24時間 / p50 / p95 / p99" action={<SegmentedTabs options={["24h", "7d", "30d"]} active="24h" />}>
          <svg viewBox="0 0 600 180" className="w-full h-44">
            <g stroke="#eceef3" strokeWidth="1">
              <line x1="0" y1="30" x2="600" y2="30" />
              <line x1="0" y1="90" x2="600" y2="90" />
              <line x1="0" y1="150" x2="600" y2="150" />
            </g>
            <path d="M0,130 L30,132 L60,128 L90,130 L120,125 L150,128 L180,122 L210,124 L240,120 L270,118 L300,122 L330,115 L360,118 L390,112 L420,115 L450,108 L480,112 L510,105 L540,108 L570,102 L600,105"
                  fill="none" stroke="#16a97e" strokeWidth="2.5" />
            <path d="M0,110 L30,108 L60,112 L90,105 L120,108 L150,100 L180,104 L210,98 L240,102 L270,95 L300,98 L330,90 L360,94 L390,88 L420,92 L450,85 L480,88 L510,82 L540,86 L570,80 L600,82"
                  fill="none" stroke="#0ea5e9" strokeWidth="2" strokeDasharray="4 3" />
            <path d="M0,80 L30,75 L60,82 L90,70 L120,68 L150,72 L180,65 L210,60 L240,55 L270,70 L300,45 L330,50 L360,40 L390,58 L420,35 L450,48 L480,30 L510,42 L540,28 L570,32 L600,25"
                  fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="2 2" />
            <g fontSize="10" fill="#8691a5">
              <text x="8" y="15">ms</text>
            </g>
          </svg>
          <div className="flex items-center gap-4 text-xs mt-2">
            <div className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-brand-500" />p50</div>
            <div className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-sky-500" />p95</div>
            <div className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-amber-500" />p99</div>
          </div>
        </Card>

        <Card title="地域別トラフィック" desc="今日">
          <ul className="space-y-4">
            {[
              { r: "ap-northeast-1 (東京)", req: "820K", pct: 68, color: "bg-brand-500" },
              { r: "iad1 (米東)", req: "142K", pct: 18, color: "bg-sky-500" },
              { r: "fra1 (欧州)", req: "68K", pct: 8, color: "bg-violet-500" },
              { r: "その他", req: "42K", pct: 6, color: "bg-ink-300" },
            ].map((r) => (
              <li key={r.r}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-ink-800">{r.r}</span>
                  <span className="tabular-nums text-ink-500 text-xs">{r.req}</span>
                </div>
                <div className="h-1.5 bg-ink-100 rounded-full overflow-hidden"><div className={`h-full rounded-full ${r.color}`} style={{width:`${r.pct}%`}}/></div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card className="xl:col-span-2" padded={false} title="サービス稼働状況">
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm">
            <thead className="text-xs text-ink-500 bg-ink-50/70">
              <tr className="text-left">
                <th className="font-medium px-5 py-2.5">サービス</th>
                <th className="font-medium px-3 py-2.5">状態</th>
                <th className="font-medium px-3 py-2.5">稼働率</th>
                <th className="font-medium px-3 py-2.5">レイテンシ</th>
                <th className="font-medium px-3 py-2.5">リージョン</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {services.map((s) => (
                <tr key={s.name} className="hover:bg-ink-50/60 cursor-pointer">
                  <td className="px-5 py-3">
                    <div className="font-medium text-ink-900">{s.name}</div>
                    <div className="text-[11px] text-ink-500 mt-0.5">{s.note}</div>
                  </td>
                  <td className="px-3 py-3">
                    <span className="inline-flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${dot[s.state as keyof typeof dot]}`} />
                      <Badge tone={stateTone[s.state as keyof typeof stateTone]}>{stateLabel[s.state as keyof typeof stateLabel]}</Badge>
                    </span>
                  </td>
                  <td className="px-3 py-3 tabular-nums text-ink-700">{s.uptime}</td>
                  <td className="px-3 py-3 tabular-nums text-ink-700 text-xs">{s.latency}</td>
                  <td className="px-3 py-3 text-ink-500 text-xs">{s.region}</td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </Card>

        <Card title="インシデント履歴" desc="最近30日">
          <ul className="space-y-4">
            {incidents.map((i, idx) => (
              <li key={idx} className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-brand-400 mt-1.5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-sm text-ink-800">{i.title}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge tone={i.tone}>{i.severity}</Badge>
                    <span className="text-[11px] text-ink-400 tabular-nums">{i.time}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
