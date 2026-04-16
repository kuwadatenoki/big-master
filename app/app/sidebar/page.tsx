import { PageHeader, Card, Button, TagChip } from "@/components/ui";

const items = [
  { section: "メイン", label: "マイダッシュボード", visible: true, locked: true },
  { section: "メイン", label: "通知", visible: true, locked: false },
  { section: "管理", label: "顧客管理", visible: true, locked: false },
  { section: "管理", label: "案件管理", visible: true, locked: false },
  { section: "管理", label: "勤怠管理", visible: true, locked: false },
  { section: "管理", label: "タスク", visible: false, locked: false },
  { section: "その他", label: "インポート / エクスポート", visible: true, locked: false },
  { section: "その他", label: "機能要望・投票", visible: true, locked: false },
  { section: "その他", label: "プロフィール", visible: true, locked: true },
];

export default function MySidebarPage() {
  return (
    <>
      <PageHeader
        breadcrumb="その他 / サイドバーをカスタム"
        title="サイドバーをカスタム"
        desc="よく使う項目だけ表示して、自分用に整理できます。並び替えもドラッグでOK。"
        actions={
          <>
            <Button>初期設定に戻す</Button>
            <Button variant="primary">保存</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card className="xl:col-span-2" title="表示項目" desc="管理者が設定した範囲内でカスタムできます">
          {["メイン", "管理", "その他"].map((section) => (
            <div key={section} className="mb-5 last:mb-0">
              <div className="text-xs font-semibold text-ink-500 tracking-wider mb-2">{section}</div>
              <ul className="space-y-1.5">
                {items.filter(i => i.section === section).map((item) => (
                  <li key={item.label} className={`flex items-center gap-3 px-3 py-2 rounded-lg border ${
                    item.visible ? "border-ink-200 bg-white" : "border-ink-100 bg-ink-50/40 opacity-70"
                  }`}>
                    <button className={`text-ink-300 hover:text-ink-600 ${item.locked ? "cursor-not-allowed opacity-40" : "cursor-grab"}`}>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><circle cx="9" cy="6" r="1.2"/><circle cx="15" cy="6" r="1.2"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/><circle cx="9" cy="18" r="1.2"/><circle cx="15" cy="18" r="1.2"/></svg>
                    </button>
                    <div className="flex-1 min-w-0 flex items-center gap-2">
                      <span className="text-sm font-medium text-ink-800 truncate">{item.label}</span>
                      {item.locked && <TagChip tone="ink">必須</TagChip>}
                    </div>
                    <label className={`relative inline-flex items-center shrink-0 ${item.locked ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}>
                      <input type="checkbox" defaultChecked={item.visible} disabled={item.locked} className="sr-only peer" />
                      <div className="w-9 h-5 bg-ink-200 rounded-full peer-checked:bg-sky-500 transition-colors">
                        <div className="w-4 h-4 bg-white rounded-full shadow translate-x-0.5 translate-y-0.5 peer-checked:translate-x-[18px] transition-transform" />
                      </div>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Card>

        <Card title="プレビュー" desc="現在の設定">
          <div className="rounded-lg bg-ink-900 p-3 text-ink-100 text-xs">
            <div className="flex items-center gap-2 pb-2 mb-2 border-b border-white/10">
              <div className="w-5 h-5 rounded bg-sky-500 flex items-center justify-center text-[10px] font-bold">B</div>
              <div className="font-semibold text-white text-sm">Bloxy</div>
            </div>
            {["メイン", "管理", "その他"].map((s) => (
              <div key={s}>
                <div className="text-[9px] text-ink-400 tracking-wider mb-1 mt-2">{s}</div>
                <div className="space-y-0.5 text-ink-300">
                  {items.filter(i => i.section === s && i.visible).map((i) => (
                    <div key={i.label} className="px-2 py-1 truncate">{i.label}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
