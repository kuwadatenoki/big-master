import Link from "next/link";
import { PageHeader, Card, Badge, Button, TagChip } from "@/components/ui";

export default function CustomerDetailPage() {
  return (
    <>
      <PageHeader
        breadcrumb={<><Link href="/app/customers" className="hover:underline">顧客管理</Link> / 詳細</>}
        title="株式会社ABC"
        desc="東京都港区 ・ Sランク ・ 担当: 佐々木"
        actions={
          <>
            <Button>編集</Button>
            <Button variant="primary">新規案件を作成</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 space-y-5">
          <Card title="基本情報">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
              {[
                ["会社名", "株式会社ABC"],
                ["代表者", "山本 太郎"],
                ["所在地", "東京都港区赤坂1-1-1"],
                ["電話", "03-1234-5678"],
                ["メール", "info@abc.example"],
                ["URL", "https://abc.example"],
                ["業種", "情報通信業"],
                ["従業員数", "120名"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs text-ink-500">{k}</dt>
                  <dd className="mt-1 text-ink-900 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card padded={false} title="配下の案件" desc="3件" action={<Button size="sm">+ 案件追加</Button>}>
            <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-sm">
              <thead className="text-xs text-ink-500 bg-ink-50/70">
                <tr className="text-left">
                  <th className="font-medium px-5 py-2.5">案件名</th>
                  <th className="font-medium px-3 py-2.5">ステータス</th>
                  <th className="font-medium px-3 py-2.5 text-right">金額</th>
                  <th className="font-medium px-3 py-2.5">担当</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {[
                  { t: "基幹システム刷新 Phase2", s: "進行中", sTone: "brand" as const, a: "¥4,200,000", o: "佐々木" },
                  { t: "運用保守（2026年度）", s: "契約済", sTone: "sky" as const, a: "¥960,000", o: "山田" },
                  { t: "基幹システム刷新 Phase1", s: "完了", sTone: "ink" as const, a: "¥3,800,000", o: "佐々木" },
                ].map((p) => (
                  <tr key={p.t} className="hover:bg-ink-50/60 cursor-pointer">
                    <td className="px-5 py-3 font-medium text-ink-900">{p.t}</td>
                    <td className="px-3 py-3"><Badge tone={p.sTone} dot>{p.s}</Badge></td>
                    <td className="px-3 py-3 text-right tabular-nums">{p.a}</td>
                    <td className="px-3 py-3 text-ink-600">{p.o}</td>
                  </tr>
                ))}
              </tbody>
            </table></div>
          </Card>

          <Card title="コメント・メモ">
            <div className="space-y-4 mb-4">
              {[
                { who: "佐々木", time: "昨日 15:20", text: "Phase2のキックオフ日程を調整中。先方CTOと再来週で合意見込み。" },
                { who: "田中", time: "先週", text: "年間契約の更新意向あり。4月中に書類を送付予定。" },
              ].map((c, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-sky-500 text-white flex items-center justify-center text-xs font-semibold shrink-0">{c.who.charAt(0)}</div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-ink-900">{c.who}</span>
                      <span className="text-[11px] text-ink-400">{c.time}</span>
                    </div>
                    <div className="text-sm text-ink-700 mt-1">{c.text}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input type="text" placeholder="コメントを追加..." className="flex-1 px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100" />
              <Button variant="primary" size="sm">送信</Button>
            </div>
          </Card>
        </div>

        <div className="space-y-5">
          <Card title="ステータス">
            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-ink-500">ランク</dt>
                <dd><Badge tone="brand">S</Badge></dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-ink-500">担当</dt>
                <dd className="text-ink-900 font-medium">佐々木 健</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-ink-500">累計取引</dt>
                <dd className="text-ink-900 font-semibold tabular-nums">¥12.4M</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-ink-500">最終接触</dt>
                <dd className="text-ink-900 tabular-nums">2026-04-12</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-ink-500">登録日</dt>
                <dd className="text-ink-500 tabular-nums text-xs">2023-05-18</dd>
              </div>
            </dl>
          </Card>

          <Card title="タグ">
            <div className="flex flex-wrap gap-1.5">
              <TagChip tone="brand">重点顧客</TagChip>
              <TagChip tone="sky">長期取引</TagChip>
              <TagChip tone="violet">紹介</TagChip>
              <button className="text-[10px] font-semibold px-1.5 py-0.5 rounded border border-dashed border-ink-300 text-ink-400 hover:border-sky-400 hover:text-sky-600">+ 追加</button>
            </div>
          </Card>

          <Card title="添付ファイル" desc="3件">
            <ul className="space-y-2">
              {[
                { t: "PDF", name: "契約書_v3.pdf", size: "842KB", tone: "bg-rose-50 text-rose-700" },
                { t: "XLSX", name: "見積_2026Q1.xlsx", size: "186KB", tone: "bg-sky-50 text-sky-700" },
                { t: "PNG", name: "ロゴ素材.png", size: "92KB", tone: "bg-ink-100 text-ink-600" },
              ].map((f) => (
                <li key={f.name} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded flex items-center justify-center text-[10px] font-bold shrink-0 ${f.tone}`}>{f.t}</div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm text-ink-800 truncate">{f.name}</div>
                    <div className="text-[11px] text-ink-500">{f.size}</div>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
}
