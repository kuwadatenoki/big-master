import { PageHeader, KpiCard, Card, Badge, Button, TagChip, SegmentedTabs } from "@/components/ui";

const jobs = [
  { id: "JOB-1842", type: "import", mgmt: "顧客管理", file: "customers_202604.csv", size: "124KB", rows: 124, ok: 122, ng: 2, state: "完了", tone: "brand" as const, actor: "桑田 天機", time: "3分前" },
  { id: "JOB-1841", type: "export", mgmt: "案件管理", file: "projects.json", size: "842KB", rows: 342, ok: 342, ng: 0, state: "完了", tone: "brand" as const, actor: "佐々木 健", time: "1時間前" },
  { id: "JOB-1840", type: "import", mgmt: "勤怠管理", file: "attendance.csv", size: "2.1MB", rows: 8410, ok: 0, ng: 0, state: "処理中", tone: "sky" as const, actor: "山田 花子", time: "5分前" },
  { id: "JOB-1839", type: "export", mgmt: "給与計算", file: "payroll_2026_03.csv", size: "48KB", rows: 38, ok: 38, ng: 0, state: "完了", tone: "brand" as const, actor: "山田 花子", time: "昨日 18:42" },
  { id: "JOB-1838", type: "import", mgmt: "顧客管理", file: "old_customers.csv", size: "286KB", rows: 420, ok: 0, ng: 420, state: "失敗", tone: "rose" as const, actor: "田中 美咲", time: "昨日 14:22" },
];

export default function IoPage() {
  return (
    <>
      <PageHeader
        breadcrumb="運用 / インポート・エクスポート"
        title="インポート / エクスポート"
        desc="CSV / JSON で全管理体系のデータを入出力。バックグラウンド処理で大量データにも対応。"
        actions={
          <>
            <Button>テンプレートをダウンロード</Button>
            <Button variant="primary">インポートを開始</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
        <KpiCard label="今月ジョブ数" value="128" tag="合計" tagTone="ink" />
        <KpiCard label="処理中" value="1" tag="進行中" tagTone="sky" />
        <KpiCard label="失敗率" value="0.8%" tag="良好" tagTone="brand" />
        <KpiCard label="取扱データ" value="42MB" tag="今月" tagTone="violet" />
      </div>

      <Card className="mb-6" title="新規インポート" desc="4ステップで完了します">
        <div className="flex items-center justify-between mb-6">
          {["ファイル", "マッピング", "ドライラン", "実行"].map((step, i) => (
            <div key={step} className="flex items-center flex-1 last:flex-initial">
              <div className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  i === 0 ? "bg-brand-500 text-white"
                  : i === 1 ? "bg-brand-500 text-white"
                  : "bg-ink-100 text-ink-400"
                }`}>{i + 1}</div>
                <div className={`text-sm ${i < 2 ? "text-ink-900 font-medium" : "text-ink-400"}`}>{step}</div>
              </div>
              {i < 3 && <div className={`flex-1 h-px mx-3 ${i < 1 ? "bg-brand-500" : "bg-ink-200"}`} />}
            </div>
          ))}
        </div>

        <div className="text-xs font-semibold text-ink-700 mb-2">マッピング — customers.csv → 顧客管理</div>
        <div className="rounded-lg border border-ink-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-ink-50/70 text-xs text-ink-500">
              <tr className="text-left">
                <th className="font-medium px-4 py-2">ファイル列</th>
                <th className="font-medium px-4 py-2">サンプル</th>
                <th className="font-medium px-4 py-2">→ フィールド</th>
                <th className="font-medium px-4 py-2">型</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {[
                { from: "name", sample: "株式会社ABC", to: "company_name", type: "テキスト", matched: true },
                { from: "email", sample: "info@abc.example", to: "email", type: "テキスト", matched: true },
                { from: "rank", sample: "S", to: "customer_rank", type: "選択肢", matched: true },
                { from: "notes", sample: "重要顧客", to: "—", type: "—", matched: false },
                { from: "created_at", sample: "2025-04-01", to: "registered_date", type: "日付", matched: true },
              ].map((m) => (
                <tr key={m.from}>
                  <td className="px-4 py-2.5 font-mono text-xs text-ink-700">{m.from}</td>
                  <td className="px-4 py-2.5 text-ink-500 text-xs truncate max-w-[180px]">{m.sample}</td>
                  <td className="px-4 py-2.5">
                    {m.matched ? (
                      <span className="inline-flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5 text-brand-500" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" d="M5 13l4 4L19 7"/></svg>
                        <code className="text-xs bg-brand-50 text-brand-700 px-1.5 py-0.5 rounded">{m.to}</code>
                      </span>
                    ) : (
                      <select className="text-xs border border-ink-200 rounded px-2 py-1">
                        <option>（無視）</option>
                        <option>notes フィールド</option>
                      </select>
                    )}
                  </td>
                  <td className="px-4 py-2.5 text-xs text-ink-500">{m.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between mt-4">
          <div className="text-xs text-ink-500">4 / 5 列が自動マッチしました</div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="ghost">戻る</Button>
            <Button size="sm" variant="primary">次へ：ドライラン</Button>
          </div>
        </div>
      </Card>

      <Card padded={false} title="ジョブ履歴" action={<SegmentedTabs options={["全て", "インポート", "エクスポート", "失敗のみ"]} active="全て" />}>
        <div className="overflow-x-auto"><table className="w-full min-w-[900px] text-sm">
          <thead className="text-xs text-ink-500 bg-ink-50/70">
            <tr className="text-left">
              <th className="font-medium px-5 py-2.5">ID</th>
              <th className="font-medium px-3 py-2.5">種類</th>
              <th className="font-medium px-3 py-2.5">管理</th>
              <th className="font-medium px-3 py-2.5">ファイル</th>
              <th className="font-medium px-3 py-2.5 text-right">件数</th>
              <th className="font-medium px-3 py-2.5">結果</th>
              <th className="font-medium px-3 py-2.5">状態</th>
              <th className="font-medium px-3 py-2.5">実行者</th>
              <th className="font-medium px-3 py-2.5">時刻</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {jobs.map((j) => (
              <tr key={j.id} className="hover:bg-ink-50/60 cursor-pointer">
                <td className="px-5 py-3 font-mono text-xs text-ink-500 tabular-nums">{j.id}</td>
                <td className="px-3 py-3">
                  <TagChip tone={j.type === "import" ? "sky" : "violet"}>
                    {j.type === "import" ? "IN" : "OUT"}
                  </TagChip>
                </td>
                <td className="px-3 py-3 font-medium text-ink-900">{j.mgmt}</td>
                <td className="px-3 py-3 text-ink-600 text-xs truncate max-w-[200px]">{j.file}</td>
                <td className="px-3 py-3 text-right tabular-nums text-ink-700">{j.rows.toLocaleString()}</td>
                <td className="px-3 py-3 text-xs tabular-nums">
                  {j.state === "処理中" ? (
                    <span className="text-sky-600">処理中...</span>
                  ) : (
                    <>
                      <span className="text-brand-600">✓ {j.ok}</span>
                      {j.ng > 0 && <span className="ml-2 text-rose-500">✗ {j.ng}</span>}
                    </>
                  )}
                </td>
                <td className="px-3 py-3"><Badge tone={j.tone} dot>{j.state}</Badge></td>
                <td className="px-3 py-3 text-ink-600 text-xs">{j.actor}</td>
                <td className="px-3 py-3 text-ink-500 text-xs">{j.time}</td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </Card>
    </>
  );
}
