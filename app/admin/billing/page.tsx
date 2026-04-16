import { PageHeader, KpiCard, Card, Badge, Button } from "@/components/ui";

const invoices = [
  { no: "INV-2026-04", period: "2026/03", amount: "¥28,500", state: "請求済", tone: "sky" as const, due: "2026-04-30" },
  { no: "INV-2026-03", period: "2026/02", amount: "¥27,000", state: "支払済", tone: "brand" as const, due: "2026-03-31" },
  { no: "INV-2026-02", period: "2026/01", amount: "¥25,500", state: "支払済", tone: "brand" as const, due: "2026-02-28" },
  { no: "INV-2025-12", period: "2025/12", amount: "¥24,000", state: "支払済", tone: "brand" as const, due: "2026-01-31" },
];

export default function AdminBillingPage() {
  return (
    <>
      <PageHeader
        breadcrumb="運用 / 使用量・請求"
        title="使用量・請求"
        desc="ご契約プランは「ストレージ × アカウント数」の従量制です。"
        actions={<Button>お支払い方法を変更</Button>}
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
        <KpiCard label="当月予測" value="¥28,500" tag="請求予定" tagTone="brand" delta="+¥1,500" deltaTone="warn" />
        <KpiCard label="ストレージ" value="3.2 GB" tag="使用中" tagTone="sky" subValue="/ 10 GB">
          <div className="mt-3 h-1.5 bg-ink-100 rounded-full overflow-hidden">
            <div className="h-full bg-brand-500 rounded-full" style={{width:"32%"}} />
          </div>
        </KpiCard>
        <KpiCard label="アカウント数" value="38" tag="アクティブ" tagTone="violet" subValue="/ 50">
          <div className="mt-3 h-1.5 bg-ink-100 rounded-full overflow-hidden">
            <div className="h-full bg-violet-500 rounded-full" style={{width:"76%"}} />
          </div>
        </KpiCard>
        <KpiCard label="AI呼出数" value="9,840" tag="今月" tagTone="ink" subValue="/ 無制限" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-6">
        <Card className="xl:col-span-2" title="料金内訳（当月予測）">
          <ul className="space-y-4">
            <li className="flex items-center justify-between pb-4 border-b border-ink-100">
              <div>
                <div className="text-sm font-medium text-ink-900">ストレージ料金</div>
                <div className="text-xs text-ink-500 mt-0.5 tabular-nums">¥2,000 / GB × 3.2 GB (小数切り上げ)</div>
              </div>
              <div className="text-sm tabular-nums font-medium text-ink-900">¥8,000</div>
            </li>
            <li className="flex items-center justify-between pb-4 border-b border-ink-100">
              <div>
                <div className="text-sm font-medium text-ink-900">アカウント料金</div>
                <div className="text-xs text-ink-500 mt-0.5 tabular-nums">¥500 / 名 × 38 名</div>
              </div>
              <div className="text-sm tabular-nums font-medium text-ink-900">¥19,000</div>
            </li>
            <li className="flex items-center justify-between pb-4 border-b border-ink-100">
              <div>
                <div className="text-sm font-medium text-ink-900">AI機能追加料金</div>
                <div className="text-xs text-ink-500 mt-0.5">すべての機能が使い放題</div>
              </div>
              <div className="text-sm tabular-nums font-medium text-brand-600">¥0</div>
            </li>
            <li className="flex items-center justify-between pt-2">
              <div className="text-base font-semibold text-ink-900">合計（税抜）</div>
              <div className="text-2xl font-bold text-ink-900 tabular-nums">¥27,000</div>
            </li>
            <li className="flex items-center justify-between">
              <div className="text-xs text-ink-500">消費税</div>
              <div className="text-xs tabular-nums text-ink-500">¥2,700</div>
            </li>
            <li className="flex items-center justify-between pt-3 border-t border-ink-200">
              <div className="text-sm font-semibold text-ink-900">請求予定額（税込）</div>
              <div className="text-lg font-bold text-brand-700 tabular-nums">¥29,700</div>
            </li>
          </ul>
        </Card>

        <Card title="お支払い方法">
          <div className="p-4 rounded-lg bg-ink-50 mb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-7 rounded bg-gradient-to-br from-slate-700 to-slate-900 text-white text-[10px] font-bold flex items-center justify-center">VISA</div>
                <div>
                  <div className="text-sm font-medium text-ink-900 tabular-nums">•••• 4242</div>
                  <div className="text-[11px] text-ink-500">有効期限 12/2027</div>
                </div>
              </div>
              <Badge tone="brand">メイン</Badge>
            </div>
          </div>
          <Button size="sm">カードを追加</Button>

          <div className="mt-6 pt-4 border-t border-ink-100">
            <div className="text-xs font-semibold text-ink-700 mb-2">請求先情報</div>
            <div className="text-sm text-ink-800">株式会社クワデン</div>
            <div className="text-xs text-ink-500 mt-0.5">〒100-0001 東京都千代田区千代田1-1-1</div>
            <button className="text-xs text-brand-600 hover:underline mt-2">編集</button>
          </div>
        </Card>
      </div>

      <Card padded={false} title="請求履歴">
        <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-sm">
          <thead className="text-xs text-ink-500 bg-ink-50/70">
            <tr className="text-left">
              <th className="font-medium px-5 py-2.5">請求書No.</th>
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
                <td className="px-5 py-3 font-mono text-xs text-ink-700">{iv.no}</td>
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
