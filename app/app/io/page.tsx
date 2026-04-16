import { PageHeader, Card, Badge, Button, TagChip, SegmentedTabs } from "@/components/ui";

const managements = [
  { name: "顧客管理", records: 1284, fields: 12, canImport: true, canExport: true, tone: "brand" as const },
  { name: "案件管理", records: 342, fields: 18, canImport: true, canExport: true, tone: "sky" as const },
  { name: "議事録", records: 1842, fields: 8, canImport: false, canExport: true, tone: "amber" as const },
  { name: "勤怠管理", records: 8410, fields: 9, canImport: true, canExport: true, tone: "violet" as const },
  { name: "タスク", records: 602, fields: 11, canImport: true, canExport: true, tone: "ink" as const },
];

const recent = [
  { type: "export", mgmt: "案件管理", file: "projects.json", time: "1時間前", state: "完了", tone: "brand" as const },
  { type: "import", mgmt: "顧客管理", file: "customers_202604.csv", time: "3分前", state: "完了", tone: "brand" as const },
];

export default function EmployeeIoPage() {
  return (
    <>
      <PageHeader
        breadcrumb="その他 / インポート・エクスポート"
        title="インポート / エクスポート"
        desc="CSVやJSONでデータをまとめて読み込み・書き出しできます。"
      />

      <Card className="mb-6" title="管理体系を選択">
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {managements.map((m) => (
            <li key={m.name} className="p-4 rounded-lg border border-ink-200 hover:border-sky-400 hover:bg-sky-50/30 cursor-pointer">
              <div className="flex items-center gap-2">
                <Badge tone={m.tone} dot>{m.name}</Badge>
              </div>
              <div className="text-[11px] text-ink-500 mt-1.5 tabular-nums">
                {m.records.toLocaleString()} 件 / {m.fields} フィールド
              </div>
              <div className="flex items-center gap-2 mt-3">
                {m.canImport && (
                  <button className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 8V6a2 2 0 012-2h12a2 2 0 012 2v2M7 14l5-5 5 5M12 9v12"/></svg>
                    インポート
                  </button>
                )}
                {m.canExport && (
                  <button className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg bg-ink-100 text-ink-700 hover:bg-ink-200">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3"/></svg>
                    エクスポート
                  </button>
                )}
                {!m.canImport && <span className="text-[11px] text-ink-400">インポート権限なし</span>}
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="mb-6" title="ファイルをアップロード" desc="顧客管理 へインポート">
        <div className="rounded-xl border-2 border-dashed border-ink-200 hover:border-sky-400 hover:bg-sky-50/40 bg-ink-50/50 p-8 text-center cursor-pointer transition">
          <div className="w-12 h-12 rounded-full bg-white border border-ink-200 flex items-center justify-center mx-auto mb-3">
            <svg className="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m-4-4l4-4 4 4M5 20h14"/></svg>
          </div>
          <div className="text-sm text-ink-800 font-medium">ドラッグ&ドロップ、または <span className="text-sky-600 hover:underline">ファイルを選択</span></div>
          <div className="text-xs text-ink-500 mt-1">CSV / JSON ・ 最大10MB</div>
        </div>
        <div className="mt-4 flex items-center justify-between text-xs">
          <button className="text-sky-600 hover:underline">テンプレートをダウンロード</button>
          <div className="text-ink-500">対応形式：UTF-8 / Shift_JIS</div>
        </div>
      </Card>

      <Card padded={false} title="自分のジョブ履歴" action={<SegmentedTabs options={["全て", "インポート", "エクスポート"]} active="全て" />}>
        <ul className="divide-y divide-ink-100">
          {recent.map((j, i) => (
            <li key={i} className="flex items-center gap-3 px-5 py-3 hover:bg-ink-50/60">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                j.type === "import" ? "bg-sky-50 text-sky-700" : "bg-amber-50 text-amber-700"
              }`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  {j.type === "import" ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V6a2 2 0 012-2h12a2 2 0 012 2v2M7 14l5-5 5 5M12 9v12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
                  )}
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <TagChip tone={j.type === "import" ? "sky" : "amber"}>
                    {j.type === "import" ? "IN" : "OUT"}
                  </TagChip>
                  <span className="text-sm font-medium text-ink-900">{j.mgmt}</span>
                  <span className="text-xs text-ink-500 truncate">{j.file}</span>
                </div>
                <div className="text-[11px] text-ink-400 mt-0.5">{j.time}</div>
              </div>
              <Badge tone={j.tone} dot>{j.state}</Badge>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
