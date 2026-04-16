import { PageHeader, KpiCard, Card, Badge, Button, FilterBar, SegmentedTabs } from "@/components/ui";
import { IconPlus, IconSearch } from "@/components/icons";

const tenants = [
  { name: "株式会社クワデン", plan: "Standard", users: 38, storage: "3.2 GB", mrr: "¥28,500", state: "アクティブ", tone: "brand" as const, joined: "2025-11-02" },
  { name: "メイセイ工業", plan: "Standard", users: 112, storage: "18.4 GB", mrr: "¥84,000", state: "アクティブ", tone: "brand" as const, joined: "2025-08-14" },
  { name: "合同会社ドット", plan: "Free", users: 3, storage: "42 MB", mrr: "¥0", state: "トライアル", tone: "amber" as const, joined: "2026-04-01" },
  { name: "株式会社ノース", plan: "Standard", users: 21, storage: "1.1 GB", mrr: "¥15,750", state: "アクティブ", tone: "brand" as const, joined: "2025-12-22" },
  { name: "ソラリス法律事務所", plan: "Standard", users: 6, storage: "880 MB", mrr: "¥4,500", state: "滞納", tone: "rose" as const, joined: "2025-06-03" },
  { name: "東和ロジスティクス", plan: "Standard", users: 54, storage: "7.8 GB", mrr: "¥40,500", state: "アクティブ", tone: "brand" as const, joined: "2025-04-18" },
  { name: "三村建築設計", plan: "Free", users: 4, storage: "310 MB", mrr: "¥0", state: "トライアル", tone: "amber" as const, joined: "2026-03-28" },
  { name: "Baryon Labs", plan: "Standard", users: 12, storage: "620 MB", mrr: "¥9,000", state: "停止", tone: "ink" as const, joined: "2024-09-10" },
];

export default function TenantsPage() {
  return (
    <>
      <PageHeader
        breadcrumb="運営 / テナント管理"
        title="テナント管理"
        desc="契約企業の一覧。プラン、使用量、支払状況を確認できます。"
        actions={<Button variant="primary" icon={<IconPlus className="w-4 h-4" />}>テナント追加</Button>}
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
        <KpiCard label="総テナント数" value="128" tag="全体" tagTone="ink" />
        <KpiCard label="アクティブ" value="112" tag="稼働中" tagTone="brand" delta="+6" deltaTone="up" />
        <KpiCard label="トライアル" value="11" tag="無料" tagTone="amber" />
        <KpiCard label="滞納・停止" value="5" tag="要対応" tagTone="rose" />
      </div>

      <Card padded={false} title="テナント一覧" desc="128社 中 8件表示" action={
        <div className="flex items-center gap-2">
          <SegmentedTabs options={["すべて", "Standard", "Free", "停止"]} active="すべて" />
          <Button size="sm">エクスポート</Button>
        </div>
      }>
        <div className="px-5 pb-3">
          <FilterBar>
            <div className="relative flex-1 max-w-xs">
              <IconSearch className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
              <input placeholder="会社名で検索..." className="w-full pl-9 pr-3 py-2 rounded-lg bg-ink-50 border border-ink-200 text-sm outline-none focus:bg-white focus:border-brand-400 focus:ring-2 focus:ring-brand-100" />
            </div>
            <Button size="sm">フィルター</Button>
          </FilterBar>
        </div>
        <div className="overflow-x-auto"><table className="w-full min-w-[800px] text-sm">
          <thead className="text-xs text-ink-500 bg-ink-50/70">
            <tr className="text-left">
              <th className="font-medium px-5 py-2.5">会社名</th>
              <th className="font-medium px-3 py-2.5">プラン</th>
              <th className="font-medium px-3 py-2.5 text-right">ユーザー</th>
              <th className="font-medium px-3 py-2.5 text-right">ストレージ</th>
              <th className="font-medium px-3 py-2.5 text-right">MRR</th>
              <th className="font-medium px-3 py-2.5">状態</th>
              <th className="font-medium px-3 py-2.5">登録</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {tenants.map((t) => (
              <tr key={t.name} className="hover:bg-ink-50/60 cursor-pointer">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 text-white flex items-center justify-center text-xs font-semibold">
                      {t.name.charAt(0)}
                    </div>
                    <div className="font-medium text-ink-900">{t.name}</div>
                  </div>
                </td>
                <td className="px-3 py-3 text-ink-600">{t.plan}</td>
                <td className="px-3 py-3 text-right tabular-nums text-ink-700">{t.users}</td>
                <td className="px-3 py-3 text-right tabular-nums text-ink-700">{t.storage}</td>
                <td className="px-3 py-3 text-right tabular-nums font-medium text-ink-900">{t.mrr}</td>
                <td className="px-3 py-3"><Badge tone={t.tone} dot>{t.state}</Badge></td>
                <td className="px-3 py-3 text-ink-500 text-xs tabular-nums">{t.joined}</td>
              </tr>
            ))}
          </tbody>
        </table></div>
        <div className="flex items-center justify-between px-5 py-3 border-t border-ink-100 text-xs text-ink-500">
          <div>1〜8 / 128 件</div>
          <div className="flex items-center gap-1">
            <button className="px-2 py-1 rounded hover:bg-ink-100">前へ</button>
            <button className="px-2 py-1 rounded bg-ink-100 text-ink-800 font-medium">1</button>
            <button className="px-2 py-1 rounded hover:bg-ink-100">2</button>
            <button className="px-2 py-1 rounded hover:bg-ink-100">3</button>
            <span>…</span>
            <button className="px-2 py-1 rounded hover:bg-ink-100">16</button>
            <button className="px-2 py-1 rounded hover:bg-ink-100">次へ</button>
          </div>
        </div>
      </Card>
    </>
  );
}
