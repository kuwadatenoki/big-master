"use client";

import { useRouter } from "next/navigation";
import { PageHeader, Card, Badge, Button, SegmentedTabs } from "@/components/ui";
import { IconPlus, IconSearch } from "@/components/icons";

const customers = [
  { id: "abc", name: "株式会社ABC", rank: "S", rTone: "brand" as const, owner: "佐々木", projects: 3, addr: "東京都港区", tel: "03-1234-5678", updated: "3分前" },
  { id: "xyz", name: "合同会社XYZ", rank: "A", rTone: "sky" as const, owner: "田中", projects: 1, addr: "大阪府大阪市", tel: "06-2345-6789", updated: "1時間前" },
  { id: "meisei", name: "メイセイ工業", rank: "S", rTone: "brand" as const, owner: "山田", projects: 8, addr: "愛知県名古屋市", tel: "052-3456-7890", updated: "3時間前" },
  { id: "dot", name: "合同会社ドット", rank: "B", rTone: "amber" as const, owner: "桑田", projects: 0, addr: "福岡県福岡市", tel: "092-4567-8901", updated: "昨日" },
  { id: "d", name: "個人事業主D", rank: "C", rTone: "ink" as const, owner: "桑田", projects: 1, addr: "東京都世田谷区", tel: "090-xxxx-xxxx", updated: "2日前" },
  { id: "north", name: "株式会社ノース", rank: "A", rTone: "sky" as const, owner: "佐々木", projects: 2, addr: "北海道札幌市", tel: "011-5678-9012", updated: "先週" },
];

export default function CustomersPage() {
  const router = useRouter();
  return (
    <>
      <PageHeader
        breadcrumb="管理 / 顧客管理"
        title="顧客管理"
        desc="1,284社が登録されています。"
        actions={
          <>
            <Button>エクスポート</Button>
            <Button variant="primary" icon={<IconPlus className="w-4 h-4" />}>新規登録</Button>
          </>
        }
      />

      <Card padded={false} action={
        <div className="flex items-center gap-2">
          <SegmentedTabs options={["すべて", "担当", "お気に入り"]} active="すべて" />
        </div>
      } title="一覧" desc="6件表示">
        <div className="px-5 pb-3 flex items-center gap-2 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <IconSearch className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input placeholder="会社名で検索..." className="w-full pl-9 pr-3 py-2 rounded-lg bg-ink-50 border border-ink-200 text-sm outline-none focus:bg-white focus:border-sky-400 focus:ring-2 focus:ring-sky-100" />
          </div>
          <Button size="sm">フィルター</Button>
          <Button size="sm">列をカスタム</Button>
        </div>
        <div className="overflow-x-auto"><table className="w-full min-w-[820px] text-sm">
          <thead className="text-xs text-ink-500 bg-ink-50/70">
            <tr className="text-left">
              <th className="font-medium px-5 py-2.5">会社名</th>
              <th className="font-medium px-3 py-2.5">ランク</th>
              <th className="font-medium px-3 py-2.5">担当</th>
              <th className="font-medium px-3 py-2.5 text-right">案件数</th>
              <th className="font-medium px-3 py-2.5">所在地</th>
              <th className="font-medium px-3 py-2.5">電話</th>
              <th className="font-medium px-3 py-2.5">更新</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {customers.map((c) => (
              <tr
                key={c.id}
                onClick={() => router.push(`/app/customers/${c.id}`)}
                className="hover:bg-ink-50/60 cursor-pointer"
              >
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-sky-600 text-white flex items-center justify-center text-xs font-semibold shrink-0">
                      {c.name.charAt(0)}
                    </div>
                    <span className="font-medium text-ink-900">{c.name}</span>
                  </div>
                </td>
                <td className="px-3 py-3"><Badge tone={c.rTone}>{c.rank}</Badge></td>
                <td className="px-3 py-3 text-ink-600">{c.owner}</td>
                <td className="px-3 py-3 text-right tabular-nums text-ink-700">{c.projects}</td>
                <td className="px-3 py-3 text-ink-600 text-xs">{c.addr}</td>
                <td className="px-3 py-3 text-ink-600 text-xs tabular-nums">{c.tel}</td>
                <td className="px-3 py-3 text-ink-500 text-xs">{c.updated}</td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </Card>
    </>
  );
}
