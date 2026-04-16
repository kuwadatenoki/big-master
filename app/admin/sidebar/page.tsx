import { PageHeader, Card, Badge, Button, TagChip, SegmentedTabs } from "@/components/ui";
import { IconPlus } from "@/components/icons";

const sidebarItems = [
  { label: "ダッシュボード", section: "メイン", visible: true, source: "システム" },
  { label: "顧客管理", section: "管理", visible: true, source: "マスタ" },
  { label: "案件管理", section: "管理", visible: true, source: "マスタ" },
  { label: "議事録", section: "管理", visible: false, source: "マスタ" },
  { label: "勤怠管理", section: "管理", visible: true, source: "マスタ" },
  { label: "給与計算", section: "管理", visible: false, source: "マスタ" },
  { label: "タスク", section: "管理", visible: true, source: "マスタ" },
  { label: "メンバー", section: "設定", visible: false, source: "システム" },
  { label: "使用量・請求", section: "設定", visible: false, source: "システム" },
];

export default function SidebarDesignPage() {
  return (
    <>
      <PageHeader
        breadcrumb="構築 / サイドバー設計"
        title="サイドバー設計"
        desc="ロール別に表示するメニュー項目と並び順を設定します。社員の個別カスタム許可もここで制御。"
        actions={
          <>
            <Button>プレビュー</Button>
            <Button variant="primary">保存</Button>
          </>
        }
      />

      <div className="mb-4">
        <SegmentedTabs options={["admin", "営業", "経理", "閲覧のみ", "派遣スタッフ"]} active="営業" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card className="xl:col-span-2" title="営業ロール — 表示項目" desc="ドラッグで並び替え、トグルで表示/非表示">
          <SectionGroup title="メイン" items={sidebarItems.filter(i => i.section === "メイン")} />
          <SectionGroup title="管理" items={sidebarItems.filter(i => i.section === "管理")} />
          <SectionGroup title="設定" items={sidebarItems.filter(i => i.section === "設定")} />

          <div className="mt-4 pt-4 border-t border-ink-100">
            <Button size="sm" icon={<IconPlus className="w-3.5 h-3.5" />}>セクションを追加</Button>
          </div>
        </Card>

        <div className="space-y-5">
          <Card title="個別カスタム">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="mt-1 rounded border-ink-300" />
              <div>
                <div className="text-sm font-medium text-ink-800">社員が自分用にカスタムできる</div>
                <div className="text-xs text-ink-500 mt-0.5">表示/非表示と並び替えのみ可能。新規追加は不可。</div>
              </div>
            </label>
            <label className="flex items-start gap-3 cursor-pointer mt-4">
              <input type="checkbox" className="mt-1 rounded border-ink-300" />
              <div>
                <div className="text-sm font-medium text-ink-800">個別の「お気に入り」を作れる</div>
                <div className="text-xs text-ink-500 mt-0.5">よく使う管理をトップに固定できるように。</div>
              </div>
            </label>
          </Card>

          <Card title="プレビュー" desc="営業ロールの見え方">
            <div className="rounded-lg bg-ink-900 p-3 text-ink-100 text-xs">
              <div className="flex items-center gap-2 pb-2 mb-2 border-b border-white/10">
                <div className="w-5 h-5 rounded bg-brand-500 flex items-center justify-center text-[10px] font-bold">B</div>
                <div className="font-semibold text-white text-sm">Bloxy</div>
              </div>
              <div className="text-[9px] text-ink-400 tracking-wider mb-1">メイン</div>
              <div className="bg-white/10 rounded px-2 py-1 mb-2 text-white">ダッシュボード</div>
              <div className="text-[9px] text-ink-400 tracking-wider mb-1 mt-2">管理</div>
              <div className="space-y-0.5 text-ink-300">
                <div className="px-2 py-1">顧客管理</div>
                <div className="px-2 py-1">案件管理</div>
                <div className="px-2 py-1">勤怠管理</div>
                <div className="px-2 py-1">タスク</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}

function SectionGroup({ title, items }: { title: string; items: typeof sidebarItems }) {
  return (
    <div className="mb-5">
      <div className="flex items-center justify-between mb-2">
        <div className="text-xs font-semibold text-ink-500 tracking-wider">{title}</div>
        <button className="text-[11px] text-ink-400 hover:text-ink-700">編集</button>
      </div>
      <ul className="space-y-1.5">
        {items.map((item) => (
          <li key={item.label} className={`flex items-center gap-3 px-3 py-2 rounded-lg border ${item.visible ? "border-ink-200 bg-white" : "border-ink-100 bg-ink-50/40 opacity-70"}`}>
            <button className="text-ink-300 hover:text-ink-600 cursor-grab">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><circle cx="9" cy="6" r="1.2"/><circle cx="15" cy="6" r="1.2"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/><circle cx="9" cy="18" r="1.2"/><circle cx="15" cy="18" r="1.2"/></svg>
            </button>
            <div className="flex-1 min-w-0 flex items-center gap-2">
              <span className="text-sm font-medium text-ink-800 truncate">{item.label}</span>
              <TagChip tone="ink">{item.source}</TagChip>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0">
              <input type="checkbox" defaultChecked={item.visible} className="sr-only peer" />
              <div className="w-9 h-5 bg-ink-200 rounded-full peer-checked:bg-brand-500 transition-colors">
                <div className="w-4 h-4 bg-white rounded-full shadow translate-x-0.5 translate-y-0.5 peer-checked:translate-x-[18px] transition-transform" />
              </div>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
