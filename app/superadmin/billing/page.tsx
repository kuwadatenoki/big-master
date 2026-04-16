import { PageHeader, KpiCard, Card, Badge, Button, SegmentedTabs } from "@/components/ui";

const invoices = [
  { no: "INV-2026-0412", tenant: "メイセイ工業", period: "2026/03", amount: "¥84,000", due: "2026-04-30", state: "請求済", tone: "sky" as const },
  { no: "INV-2026-0411", tenant: "株式会社クワデン", period: "2026/03", amount: "¥28,500", due: "2026-04-30", state: "支払済", tone: "brand" as const },
  { no: "INV-2026-0410", tenant: "東和ロジスティクス", period: "2026/03", amount: "¥40,500", due: "2026-04-30", state: "支払済", tone: "brand" as const },
  { no: "INV-2026-0409", tenant: "株式会社ノース", period: "2026/03", amount: "¥15,750", due: "2026-04-30", state: "請求済", tone: "sky" as const },
  { no: "INV-2026-0312", tenant: "ソラリス法律事務所", period: "2026/02", amount: "¥4,500", due: "2026-03-31", state: "滞納", tone: "rose" as const },
  { no: "INV-2026-0311", tenant: "Baryon Labs", period: "2026/02", amount: "¥9,000", due: "2026-03-31", state: "滞納", tone: "rose" as const },
];

export default function BillingPage() {
  return (
    <>
      <PageHeader
        breadcrumb="運営 / 請求・課金"
        title="請求・課金"
        desc="使用量ベースの自動計算、請求書発行、支払状況の管理。"
        actions={
          <>
            <Button size="md">今月分を一括発行</Button>
            <Button variant="primary">督促メール送信</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
        <KpiCard label="今月MRR" value="¥3.42M" tag="確定" tagTone="brand" delta="+8.4%" deltaTone="up" />
        <KpiCard label="請求済（未回収）" value="¥1.28M" tag="9社" tagTone="sky" />
        <KpiCard label="支払済" value="¥2.10M" tag="42社" tagTone="brand" />
        <KpiCard label="滞納" value="¥13.5K" tag="2社" tagTone="rose" deltaTone="down" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-6">
        <Card className="xl:col-span-2" title="月次売上推移" desc="請求確定ベース / 過去12ヶ月">
          <svg viewBox="0 0 600 180" className="w-full h-44">
            <g stroke="#eceef3" strokeWidth="1">
              <line x1="0" y1="30" x2="600" y2="30" />
              <line x1="0" y1="75" x2="600" y2="75" />
              <line x1="0" y1="120" x2="600" y2="120" />
            </g>
            {[40, 55, 50, 70, 68, 82, 78, 95, 90, 110, 125, 138].map((v, i) => (
              <rect key={i} x={10 + i * 48} y={160 - v} width="36" height={v} rx="3" fill={i === 11 ? "#16a97e" : "#aeecd5"} />
            ))}
            <g fontSize="9" fill="#8691a5">
              {["5月","6月","7月","8月","9月","10月","11月","12月","1月","2月","3月","4月"].map((m, i) => (
                <text key={m} x={12 + i * 48} y="175">{m}</text>
              ))}
            </g>
          </svg>
        </Card>

        <Card title="プラン別売上" desc="今月">
          <ul className="space-y-4">
            <li>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="text-ink-800 font-medium">Standard</span>
                <span className="tabular-nums text-ink-900 font-semibold">¥3.38M</span>
              </div>
              <div className="h-2 bg-ink-100 rounded-full overflow-hidden"><div className="h-full bg-brand-500 rounded-full" style={{width:"98%"}}/></div>
              <div className="text-[11px] text-ink-500 mt-1">112社 ・ 平均 ¥30,200/月</div>
            </li>
            <li>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="text-ink-800 font-medium">Free</span>
                <span className="tabular-nums text-ink-900 font-semibold">¥0</span>
              </div>
              <div className="h-2 bg-ink-100 rounded-full overflow-hidden"><div className="h-full bg-ink-300 rounded-full" style={{width:"2%"}}/></div>
              <div className="text-[11px] text-ink-500 mt-1">11社（トライアル）</div>
            </li>
            <li>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="text-ink-800 font-medium">オーバーエイジ</span>
                <span className="tabular-nums text-ink-900 font-semibold">¥42K</span>
              </div>
              <div className="h-2 bg-ink-100 rounded-full overflow-hidden"><div className="h-full bg-amber-500 rounded-full" style={{width:"6%"}}/></div>
              <div className="text-[11px] text-ink-500 mt-1">ストレージ超過 8社</div>
            </li>
          </ul>
        </Card>
      </div>

      <Card padded={false} title="請求書一覧" action={<SegmentedTabs options={["すべて", "支払済", "請求済", "滞納"]} active="すべて" />}>
        <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm">
          <thead className="text-xs text-ink-500 bg-ink-50/70">
            <tr className="text-left">
              <th className="font-medium px-5 py-2.5">請求書No.</th>
              <th className="font-medium px-3 py-2.5">テナント</th>
              <th className="font-medium px-3 py-2.5">対象月</th>
              <th className="font-medium px-3 py-2.5 text-right">金額</th>
              <th className="font-medium px-3 py-2.5">支払期限</th>
              <th className="font-medium px-3 py-2.5">状態</th>
              <th className="font-medium px-3 py-2.5"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {invoices.map((iv) => (
              <tr key={iv.no} className="hover:bg-ink-50/60 cursor-pointer">
                <td className="px-5 py-3 font-mono text-xs text-ink-700 tabular-nums">{iv.no}</td>
                <td className="px-3 py-3 font-medium text-ink-900">{iv.tenant}</td>
                <td className="px-3 py-3 text-ink-600 tabular-nums">{iv.period}</td>
                <td className="px-3 py-3 text-right tabular-nums font-medium text-ink-900">{iv.amount}</td>
                <td className="px-3 py-3 text-ink-600 text-xs tabular-nums">{iv.due}</td>
                <td className="px-3 py-3"><Badge tone={iv.tone} dot>{iv.state}</Badge></td>
                <td className="px-3 py-3 text-right"><button className="text-xs text-brand-600 hover:underline">PDF</button></td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </Card>
    </>
  );
}
