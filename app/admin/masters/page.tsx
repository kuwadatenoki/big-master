"use client";

import { useMemo, useState } from "react";
import { PageHeader, Card, Button, TagChip, SegmentedTabs } from "@/components/ui";
import { IconPlus } from "@/components/icons";

// ============ Types ============

type FieldType =
  | "text" | "longtext" | "url" | "email" | "phone"
  | "number" | "currency" | "percent"
  | "date" | "time"
  | "select" | "multiselect" | "checkbox"
  | "file" | "image"
  | "reference" | "user"
  | "formula" | "aggregation";

type DefaultKind = "fixed" | "now" | "login_user" | "autonumber";
type ComputeMode = "realtime" | "on_save" | "snapshot";
type AggFunction = "sum" | "avg" | "count" | "max" | "min";
type AggPeriod = "all" | "this_month" | "last_month" | "ytd" | "custom";

type Field = {
  id: string;
  masterId: string;
  name: string;
  key: string;
  type: FieldType;
  required: boolean;
  placeholder?: string;
  defaultValue?: string;
  defaultKind?: DefaultKind;
  refTo?: string;
  options?: string[];

  // Computation (formula / aggregation)
  computeMode?: ComputeMode;
  formula?: string;             // for type=formula
  aggTarget?: string;           // for type=aggregation: target master id (child)
  aggFunction?: AggFunction;
  aggField?: string;            // field id on target master
  aggPeriod?: AggPeriod;
};

type ListConfig = {
  displayFields: string[];
  searchableFields: string[];
  sortField: string;
  sortDir: "asc" | "desc";
};

type MasterKind = "regular" | "aggregation";

type AggConfig = {
  source: string;             // master id to aggregate from
  groupBy: string[];          // field ids on source
  schedule: "monthly" | "weekly" | "daily";
};

type Master = {
  id: string;
  name: string;
  apiKey: string;
  parentId?: string;
  showAsTab?: boolean;
  color: string;
  records: number;
  updated: string;
  listConfig: ListConfig;

  kind?: MasterKind;          // default "regular"
  aggConfig?: AggConfig;      // for kind=aggregation
};

type Relation = { id: string; from: string; to: string; kind: "child" | "ref"; label?: string; showAsTab?: boolean };

// ============ Presets ============

const PRESET_COLORS = [
  "#16a97e", "#10b981", "#14b8a6", "#06b6d4", "#0ea5e9", "#3b82f6",
  "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e", "#ef4444",
  "#f97316", "#f59e0b", "#eab308", "#84cc16", "#64748b",
];

const TYPE_GROUPS: { label: string; types: FieldType[] }[] = [
  { label: "文字", types: ["text", "longtext", "url", "email", "phone"] },
  { label: "数値", types: ["number", "currency", "percent"] },
  { label: "日時", types: ["date", "time"] },
  { label: "選択", types: ["select", "multiselect", "checkbox"] },
  { label: "メディア", types: ["file", "image"] },
  { label: "参照", types: ["reference", "user"] },
  { label: "計算", types: ["formula", "aggregation"] },
];

const TYPE_META: Record<FieldType, { label: string; icon: string }> = {
  text:        { label: "テキスト",    icon: "Aa" },
  longtext:    { label: "長文テキスト", icon: "¶" },
  url:         { label: "URL",         icon: "🔗" },
  email:       { label: "メール",      icon: "✉" },
  phone:       { label: "電話番号",    icon: "📞" },
  number:      { label: "数値",        icon: "#" },
  currency:    { label: "通貨",        icon: "¥" },
  percent:     { label: "パーセント",   icon: "%" },
  date:        { label: "日付",        icon: "📅" },
  time:        { label: "時刻",        icon: "⏰" },
  select:      { label: "選択肢",      icon: "◎" },
  multiselect: { label: "複数選択",    icon: "☰" },
  checkbox:    { label: "チェック",    icon: "✓" },
  file:        { label: "ファイル",    icon: "📎" },
  image:       { label: "画像",        icon: "🖼" },
  reference:   { label: "参照",        icon: "↗" },
  user:        { label: "ユーザー参照", icon: "👤" },
  formula:     { label: "計算",        icon: "ƒ" },
  aggregation: { label: "集計",        icon: "Σ" },
};

const TEXT_TYPES: FieldType[] = ["text", "longtext", "url", "email", "phone"];
const DATE_TYPES: FieldType[] = ["date", "time"];
const NUMBER_TYPES: FieldType[] = ["number", "currency", "percent"];
const COMPUTED_TYPES: FieldType[] = ["formula", "aggregation"];

const COMPUTE_MODES: { value: ComputeMode; label: string; icon: string; desc: string }[] = [
  { value: "realtime", label: "リアルタイム", icon: "⚡", desc: "参照元が変わるたび再計算。値は保存しない" },
  { value: "on_save",  label: "保存時計算",  icon: "💾", desc: "作成/更新時に計算して保存。後から手動編集も可" },
  { value: "snapshot", label: "スナップショット", icon: "📸", desc: "ボタン or cronで確定・凍結。給与等の締め処理向け" },
];

const AGG_FUNCTIONS: { value: AggFunction; label: string }[] = [
  { value: "sum",   label: "SUM（合計）" },
  { value: "avg",   label: "AVG（平均）" },
  { value: "count", label: "COUNT（件数）" },
  { value: "max",   label: "MAX（最大）" },
  { value: "min",   label: "MIN（最小）" },
];

const AGG_PERIODS: { value: AggPeriod; label: string }[] = [
  { value: "all",         label: "全期間" },
  { value: "this_month",  label: "今月" },
  { value: "last_month",  label: "先月" },
  { value: "ytd",         label: "年初から今日まで" },
  { value: "custom",      label: "カスタム" },
];

const AGG_SCHEDULES: { value: AggConfig["schedule"]; label: string; detail: string }[] = [
  { value: "monthly", label: "毎月1日 0:00", detail: "前月1日〜月末のレコードを集計" },
  { value: "weekly",  label: "毎週月曜 0:00", detail: "前週月曜〜日曜のレコードを集計" },
  { value: "daily",   label: "毎日 0:00",    detail: "前日0:00〜23:59のレコードを集計" },
];

// ============ Initial Data ============

const DEFAULT_LIST_CONFIG = (): ListConfig => ({
  displayFields: [],
  searchableFields: [],
  sortField: "__created_at",
  sortDir: "desc",
});

const initialFields: Field[] = [
  { id: "f1", masterId: "projects", name: "案件名", key: "title", type: "text", required: true, placeholder: "例：基幹システム刷新 Phase2" },
  { id: "f2", masterId: "projects", name: "顧客", key: "customer", type: "reference", required: true, refTo: "customers" },
  { id: "f3", masterId: "projects", name: "担当者", key: "owner", type: "user", required: false, defaultKind: "login_user" },
  { id: "f4", masterId: "projects", name: "ステータス", key: "status", type: "select", required: true, options: ["進行中","提案中","契約済","完了"], defaultKind: "fixed", defaultValue: "提案中" },
  { id: "f5", masterId: "projects", name: "契約金額", key: "amount", type: "currency", required: false },
  { id: "f6", masterId: "projects", name: "開始日", key: "start_date", type: "date", required: false, defaultKind: "now" },
  { id: "f7", masterId: "projects", name: "納期", key: "due_date", type: "date", required: false },
  { id: "f8", masterId: "projects", name: "進捗率", key: "progress", type: "percent", required: false, defaultKind: "fixed", defaultValue: "0" },
  { id: "f9", masterId: "projects", name: "添付資料", key: "attachments", type: "file", required: false },

  // 勤怠管理のサンプル
  { id: "at1", masterId: "attendance", name: "社員", key: "employee", type: "user", required: true },
  { id: "at2", masterId: "attendance", name: "日付", key: "date", type: "date", required: true, defaultKind: "now" },
  { id: "at3", masterId: "attendance", name: "出勤時刻", key: "clock_in", type: "time", required: false },
  { id: "at4", masterId: "attendance", name: "退勤時刻", key: "clock_out", type: "time", required: false },
  { id: "at5", masterId: "attendance", name: "勤務時間", key: "work_hours", type: "formula", required: false,
    computeMode: "on_save", formula: "({clock_out} - {clock_in}) / 3600" },

  // 顧客マスタに月次売上集計フィールド（リアルタイム）
  { id: "c1", masterId: "customers", name: "会社名", key: "company_name", type: "text", required: true },
  { id: "c2", masterId: "customers", name: "ランク", key: "rank", type: "select", required: false, options: ["S","A","B","C"] },
  { id: "c3", masterId: "customers", name: "今月の売上", key: "monthly_revenue", type: "aggregation", required: false,
    computeMode: "realtime", aggTarget: "projects", aggField: "f5", aggFunction: "sum", aggPeriod: "this_month" },

  // 月次勤務集計マスタのフィールド（スナップショット生成用）
  { id: "ms1", masterId: "monthly_attendance", name: "社員", key: "employee", type: "user", required: true },
  { id: "ms2", masterId: "monthly_attendance", name: "対象月", key: "target_month", type: "date", required: true },
  { id: "ms3", masterId: "monthly_attendance", name: "勤務時間合計", key: "total_work_hours", type: "aggregation", required: false,
    computeMode: "snapshot", aggTarget: "attendance", aggField: "at5", aggFunction: "sum", aggPeriod: "custom" },
  { id: "ms4", masterId: "monthly_attendance", name: "出勤日数", key: "working_days", type: "aggregation", required: false,
    computeMode: "snapshot", aggTarget: "attendance", aggField: "at2", aggFunction: "count", aggPeriod: "custom" },
];

const initialMasters: Master[] = [
  { id: "customers", name: "顧客管理", apiKey: "customers", color: "#16a97e", records: 1284, updated: "3日前", listConfig: DEFAULT_LIST_CONFIG() },
  { id: "projects", name: "案件", apiKey: "projects", parentId: "customers", showAsTab: true, color: "#0ea5e9", records: 342, updated: "1時間前",
    listConfig: { displayFields: ["f1","f2","f3","f4","f5","f7"], searchableFields: ["f1"], sortField: "__updated_at", sortDir: "desc" } },
  { id: "minutes", name: "議事録", apiKey: "minutes", parentId: "projects", showAsTab: true, color: "#f59e0b", records: 1842, updated: "12分前", listConfig: DEFAULT_LIST_CONFIG() },
  { id: "attendance", name: "勤怠管理", apiKey: "attendance", color: "#8b5cf6", records: 8410, updated: "4分前", listConfig: DEFAULT_LIST_CONFIG() },
  { id: "payroll", name: "給与計算", apiKey: "payroll", color: "#f43f5e", records: 418, updated: "昨日", listConfig: DEFAULT_LIST_CONFIG() },
  { id: "tasks", name: "タスク", apiKey: "tasks", parentId: "projects", showAsTab: false, color: "#64748b", records: 602, updated: "1時間前", listConfig: DEFAULT_LIST_CONFIG() },
  // 集計マスタのサンプル
  { id: "monthly_attendance", name: "月次勤務集計", apiKey: "monthly_attendance", color: "#8b5cf6", records: 42, updated: "毎月1日 0:00 自動生成",
    listConfig: DEFAULT_LIST_CONFIG(),
    kind: "aggregation",
    aggConfig: { source: "attendance", groupBy: ["at1"], schedule: "monthly" } },
];

const initialRelations: Relation[] = [
  { id: "r1", from: "projects", to: "minutes", kind: "child", showAsTab: true },
  { id: "r2", from: "projects", to: "tasks", kind: "child", showAsTab: false },
];

// ============ Utils ============

function suggestKey(n: string) {
  return n.toLowerCase().replace(/[^a-z0-9ぁ-んァ-ヶー一-龯]/g, "_").replace(/^_|_$/g, "").replace(/_+/g, "_");
}

function isValidHex(s: string) {
  return /^#[0-9a-fA-F]{6}$/.test(s);
}

// ============ Main Page ============

type Tab = "basic" | "fields" | "relations" | "list";

export default function MastersPage() {
  const [masters, setMasters] = useState<Master[]>(initialMasters);
  const [fields, setFields] = useState<Field[]>(initialFields);
  const [relations, setRelations] = useState<Relation[]>(initialRelations);
  const [selectedId, setSelectedId] = useState("projects");
  const [tab, setTab] = useState<Tab>("basic");
  const [modal, setModal] = useState<null | "newMaster" | "newField" | "newRelation" | { kind: "editField"; id: string }>(null);

  const selected = masters.find((m) => m.id === selectedId) ?? masters[0];
  const selectedFields = useMemo(() => fields.filter((f) => f.masterId === selected.id), [fields, selected]);
  const selectedRelations = useMemo(() => relations.filter((r) => r.from === selected.id), [relations, selected]);

  const updateSelected = (patch: Partial<Master>) => {
    setMasters((ms) => ms.map((m) => (m.id === selected.id ? { ...m, ...patch } : m)));
  };

  const updateListConfig = (patch: Partial<ListConfig>) => {
    updateSelected({ listConfig: { ...selected.listConfig, ...patch } });
  };

  const addMaster = (draft: { name: string; apiKey: string; parentId?: string; showAsTab?: boolean; color: string; kind?: MasterKind; aggConfig?: AggConfig }) => {
    const id = draft.apiKey || `master_${Date.now()}`;
    const newMaster: Master = { ...draft, id, records: 0, updated: "たった今", listConfig: DEFAULT_LIST_CONFIG() };
    setMasters((ms) => [...ms, newMaster]);
    setSelectedId(id);
    setTab("basic");
  };

  const deleteMaster = (id: string) => {
    if (!confirm("このマスタを削除しますか？（レコードも削除されます）")) return;
    const remaining = masters.filter((m) => m.id !== id);
    setMasters(remaining);
    setFields((fs) => fs.filter((f) => f.masterId !== id));
    setRelations((rs) => rs.filter((r) => r.from !== id && r.to !== id));
    if (selectedId === id) setSelectedId(remaining[0]?.id ?? "");
  };

  const addField = (draft: Omit<Field, "id" | "masterId">) => {
    const field: Field = { id: `f_${Date.now()}`, masterId: selected.id, ...draft };
    setFields((fs) => [...fs, field]);
  };

  const updateField = (id: string, patch: Partial<Field>) => {
    setFields((fs) => fs.map((f) => (f.id === id ? { ...f, ...patch } : f)));
  };

  const deleteField = (id: string) => {
    if (!confirm("このフィールドを削除しますか？")) return;
    setFields((fs) => fs.filter((f) => f.id !== id));
    updateListConfig({
      displayFields: selected.listConfig.displayFields.filter((x) => x !== id),
      searchableFields: selected.listConfig.searchableFields.filter((x) => x !== id),
      sortField: selected.listConfig.sortField === id ? "__created_at" : selected.listConfig.sortField,
    });
  };

  const addRelation = (draft: { to: string; kind: "child" | "ref"; label?: string; showAsTab?: boolean }) => {
    setRelations((rs) => [...rs, { id: `r_${Date.now()}`, from: selected.id, ...draft }]);
  };

  const updateRelation = (id: string, patch: Partial<Relation>) => {
    setRelations((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const deleteRelation = (id: string) => {
    setRelations((rs) => rs.filter((r) => r.id !== id));
  };

  const editingField = modal && typeof modal === "object" && modal.kind === "editField"
    ? fields.find((f) => f.id === modal.id) ?? null
    : null;

  const TABS: { id: Tab; label: string; count?: number }[] = [
    { id: "basic", label: "基本設定" },
    { id: "fields", label: "フィールド", count: selectedFields.length },
    { id: "relations", label: "リレーション", count: selectedRelations.length },
    { id: "list", label: "一覧表示" },
  ];

  return (
    <>
      <PageHeader
        breadcrumb="構築 / マスタ管理"
        title="マスタ管理"
        desc="「顧客管理」「案件管理」のような一覧＋詳細からなるマスタを、自社で自由に発行・設計できます。"
        actions={<Button variant="primary" icon={<IconPlus className="w-4 h-4" />} onClick={() => setModal("newMaster")}>マスタを新規発行</Button>}
      />

      {/* Master Selector */}
      <Card className="mb-5" padded={false}>
        <div className="p-3 sm:p-4">
          <div className="text-[11px] font-semibold text-ink-500 tracking-wider mb-2">マスタを選択</div>
          <div className="flex flex-wrap gap-1.5">
            {masters.map((m) => {
              const active = m.id === selected.id;
              const parent = masters.find((p) => p.id === m.parentId);
              const isAgg = m.kind === "aggregation";
              return (
                <button
                  key={m.id}
                  onClick={() => setSelectedId(m.id)}
                  className={`inline-flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg border text-sm transition ${
                    active
                      ? "border-ink-900 bg-ink-900 text-white shadow-sm"
                      : "border-ink-200 bg-white text-ink-700 hover:border-ink-300"
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: m.color }} />
                  <span className="font-medium">{m.name}</span>
                  {isAgg && (
                    <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded ${
                      active ? "bg-white/20 text-white" : "bg-violet-50 text-violet-700"
                    }`}>Σ 集計</span>
                  )}
                  {parent && (
                    <span className={`text-[10px] ${active ? "text-white/60" : "text-ink-400"}`}>/ {parent.name}</span>
                  )}
                  <span className={`text-[10px] tabular-nums ${active ? "text-white/70" : "text-ink-500"}`}>
                    {m.records.toLocaleString()}
                  </span>
                </button>
              );
            })}
            <button
              onClick={() => setModal("newMaster")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-ink-300 text-sm text-ink-500 hover:border-brand-400 hover:text-brand-600 hover:bg-brand-50/40"
            >
              <IconPlus className="w-3.5 h-3.5" />
              新規
            </button>
          </div>
        </div>
      </Card>

      {/* Selected master header + tabs */}
      <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold shrink-0" style={{ backgroundColor: selected.color }}>
            {selected.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <div className="text-lg font-semibold text-ink-900 truncate">{selected.name}</div>
            <div className="text-[11px] text-ink-500 tabular-nums">
              {selected.records.toLocaleString()}件 / {selectedFields.length}フィールド / 更新 {selected.updated}
            </div>
          </div>
        </div>
        <Button size="sm" variant="danger" onClick={() => deleteMaster(selected.id)}>マスタを削除</Button>
      </div>

      <div className="mb-5 -mx-1">
        <div className="inline-flex rounded-lg border border-ink-200 bg-white p-0.5 text-sm max-w-full overflow-x-auto scroll-hide">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={
                "px-3 py-1.5 rounded-md whitespace-nowrap inline-flex items-center gap-1.5 " +
                (tab === t.id ? "bg-ink-100 text-ink-800 font-medium" : "text-ink-500 hover:text-ink-800")
              }
            >
              {t.label}
              {typeof t.count === "number" && (
                <span className={`text-[10px] tabular-nums px-1.5 py-0.5 rounded-full ${
                  tab === t.id ? "bg-white text-ink-700" : "bg-ink-100 text-ink-500"
                }`}>{t.count}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab contents */}
      {tab === "basic" && (
        <BasicSettingsCard
          master={selected}
          masters={masters}
          onUpdate={updateSelected}
        />
      )}

      {tab === "fields" && (
        <Card padded={false} title="フィールド設計" desc={`${selectedFields.length}フィールド`} action={
          <Button size="sm" icon={<IconPlus className="w-3.5 h-3.5" />} onClick={() => setModal("newField")}>フィールド追加</Button>
        }>
          {selectedFields.length === 0 ? (
            <div className="px-5 py-12 text-center text-sm text-ink-500">
              まだフィールドがありません。
              <button onClick={() => setModal("newField")} className="text-brand-600 hover:underline ml-1">追加</button>してください。
            </div>
          ) : (
            <ul className="divide-y divide-ink-100">
              {selectedFields.map((f) => (
                <FieldRow key={f.id} field={f} masters={masters} allFields={fields}
                  onEdit={() => setModal({ kind: "editField", id: f.id })}
                  onDelete={() => deleteField(f.id)} />
              ))}
            </ul>
          )}
        </Card>
      )}

      {tab === "relations" && (
        <Card title="リレーション" desc="他マスタとの紐付け">
          {selectedRelations.length > 0 && (
            <ul className="space-y-2 mb-4">
              {selectedRelations.map((r) => {
                const target = masters.find((m) => m.id === r.to);
                const bg = r.kind === "child" ? "bg-brand-50/60 border-brand-200" : "bg-sky-50/60 border-sky-200";
                return (
                  <li key={r.id} className={`flex items-center gap-3 p-3 rounded-lg border ${bg} flex-wrap`}>
                    <div className="flex items-center gap-2 text-sm min-w-0 flex-1">
                      <span className="text-ink-700">{selected.name}</span>
                      <span className="text-ink-400">{r.kind === "child" ? "→" : "⇄"}</span>
                      <span className="font-medium text-ink-900">{target?.name ?? r.to}</span>
                      <span className="text-[11px] text-ink-500">（{r.kind === "child" ? "子として" : r.label ?? "参照"}）</span>
                    </div>
                    {r.kind === "child" && (
                      <label className="inline-flex items-center gap-2 cursor-pointer shrink-0">
                        <input
                          type="checkbox"
                          checked={r.showAsTab ?? false}
                          onChange={(e) => updateRelation(r.id, { showAsTab: e.target.checked })}
                          className="rounded border-ink-300"
                        />
                        <span className="text-[11px] text-ink-700">親にタブ表示</span>
                      </label>
                    )}
                    <button onClick={() => deleteRelation(r.id)} className="text-ink-400 hover:text-rose-500 shrink-0" aria-label="削除">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" d="M6 18L18 6M6 6l12 12"/></svg>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
          <Button size="sm" icon={<IconPlus className="w-3.5 h-3.5" />} onClick={() => setModal("newRelation")}>
            リレーションを追加
          </Button>
        </Card>
      )}

      {tab === "list" && (
        <ListViewConfigCard master={selected} fields={selectedFields} onChange={updateListConfig} />
      )}

      {/* Modals */}
      {modal === "newMaster" && (
        <NewMasterModal
          masters={masters}
          onClose={() => setModal(null)}
          onSubmit={(d) => { addMaster(d); setModal(null); }}
        />
      )}
      {modal === "newField" && (
        <FieldModal
          masters={masters}
          currentMasterId={selected.id}
          allFields={fields}
          onClose={() => setModal(null)}
          onSubmit={(d) => { addField(d); setModal(null); }}
        />
      )}
      {editingField && (
        <FieldModal
          masters={masters}
          currentMasterId={selected.id}
          allFields={fields}
          initial={editingField}
          onClose={() => setModal(null)}
          onSubmit={(d) => { updateField(editingField.id, d); setModal(null); }}
        />
      )}
      {modal === "newRelation" && (
        <NewRelationModal
          masters={masters.filter((m) => m.id !== selected.id)}
          fromName={selected.name}
          onClose={() => setModal(null)}
          onSubmit={(d) => { addRelation(d); setModal(null); }}
        />
      )}
    </>
  );
}

// ============ Basic Settings Card ============

function BasicSettingsCard({ master, masters, onUpdate }: {
  master: Master; masters: Master[]; onUpdate: (p: Partial<Master>) => void;
}) {
  return (
    <Card title="基本設定">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">マスタ名 <span className="text-rose-500">*</span></label>
          <input
            value={master.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
            className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">識別子 (API)</label>
          <input
            value={master.apiKey}
            onChange={(e) => onUpdate({ apiKey: e.target.value.replace(/[^a-z0-9_]/g, "") })}
            className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 font-mono text-xs outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">親マスタ（階層）</label>
          <div className="relative">
            <select
              value={master.parentId ?? ""}
              onChange={(e) => onUpdate({ parentId: e.target.value || undefined })}
              className="w-full appearance-none px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 pr-8 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
            >
              <option value="">（なし）</option>
              {masters.filter((m) => m.id !== master.id).map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
            <svg className="w-4 h-4 absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-400 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" d="M6 9l6 6 6-6"/></svg>
          </div>
        </div>
        <ColorPicker value={master.color} onChange={(c) => onUpdate({ color: c })} />
      </div>
      {master.parentId && (
        <div className="mt-4 pt-4 border-t border-ink-100">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={master.showAsTab ?? false}
              onChange={(e) => onUpdate({ showAsTab: e.target.checked })}
              className="mt-0.5 rounded border-ink-300"
            />
            <div className="min-w-0">
              <div className="text-sm font-medium text-ink-800">
                親マスタの詳細画面に「{master.name}」タブを表示する
              </div>
              <div className="text-[11px] text-ink-500 mt-0.5">
                ONの場合、<span className="font-medium">{masters.find((p) => p.id === master.parentId)?.name}</span>の各レコード詳細ページに、紐づく{master.name}の一覧がタブとして表示されます。
              </div>
            </div>
          </label>
        </div>
      )}

      {master.kind === "aggregation" && master.aggConfig && (
        <div className="mt-4 pt-4 border-t border-ink-100">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded bg-violet-50 text-violet-700 flex items-center justify-center text-sm">Σ</span>
            <div className="text-sm font-semibold text-ink-900">集計マスタ設定</div>
            <TagChip tone="violet">スナップショット</TagChip>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-ink-600 mb-1">集計元マスタ</label>
              <select
                value={master.aggConfig.source}
                onChange={(e) => onUpdate({ aggConfig: { ...master.aggConfig!, source: e.target.value } })}
                className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              >
                {masters.filter((m) => m.kind !== "aggregation" && m.id !== master.id).map((m) => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-ink-600 mb-1">生成タイミング</label>
              <select
                value={master.aggConfig.schedule}
                onChange={(e) => onUpdate({ aggConfig: { ...master.aggConfig!, schedule: e.target.value as AggConfig["schedule"] } })}
                className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              >
                {AGG_SCHEDULES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>
          </div>
          <div className="mt-3 p-3 rounded-lg bg-violet-50/50 border border-violet-200 text-[11px] text-violet-800 space-y-1">
            <div>
              <span className="font-medium">実行タイミング：</span>
              <span className="tabular-nums">{AGG_SCHEDULES.find((s) => s.value === master.aggConfig!.schedule)?.label}</span>
            </div>
            <div>
              <span className="font-medium">集計範囲：</span>
              {AGG_SCHEDULES.find((s) => s.value === master.aggConfig!.schedule)?.detail}
              （<span className="font-medium">{masters.find((m) => m.id === master.aggConfig!.source)?.name}</span>から）
            </div>
            <div className="text-violet-700">
              集計結果がこのマスタに新しいレコードとして保存され、以降は凍結されます。
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}

// ============ Field Row ============

function FieldRow({ field, masters, allFields, onEdit, onDelete }: {
  field: Field; masters: Master[]; allFields: Field[]; onEdit: () => void; onDelete: () => void;
}) {
  const t = TYPE_META[field.type];
  const refName = field.refTo ? masters.find((m) => m.id === field.refTo)?.name : null;
  const defaultDesc = describeDefault(field);
  const mode = field.computeMode ? COMPUTE_MODES.find((m) => m.value === field.computeMode) : null;

  let computeDesc: string | null = null;
  if (field.type === "formula" && field.formula) {
    computeDesc = field.formula;
  } else if (field.type === "aggregation" && field.aggTarget) {
    const tgt = masters.find((m) => m.id === field.aggTarget);
    const fld = allFields.find((f) => f.id === field.aggField);
    const fn = field.aggFunction?.toUpperCase() ?? "SUM";
    const per = AGG_PERIODS.find((p) => p.value === field.aggPeriod)?.label ?? "—";
    computeDesc = `${fn}(${tgt?.name ?? "?"}${fld ? "." + fld.name : ""}) / ${per}`;
  }

  return (
    <li
      onClick={onEdit}
      className="flex items-center gap-3 px-5 py-3 hover:bg-ink-50/60 cursor-pointer"
    >
      <div className="w-8 h-8 rounded-lg bg-ink-100 text-ink-700 flex items-center justify-center text-sm shrink-0">{t.icon}</div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="text-sm font-medium text-ink-900">{field.name}</div>
          {field.required && <span className="text-[10px] text-rose-500 font-bold">必須</span>}
          {mode && (
            <TagChip tone={field.computeMode === "snapshot" ? "violet" : field.computeMode === "on_save" ? "brand" : "sky"}>
              {mode.icon} {mode.label}
            </TagChip>
          )}
        </div>
        <div className="flex items-center gap-2 mt-0.5 flex-wrap">
          <code className="text-[10px] bg-ink-100 text-ink-600 px-1 py-0.5 rounded font-mono">{field.key}</code>
          <span className="text-[11px] text-ink-500">{t.label}{refName && ` → ${refName}`}</span>
          {computeDesc && <code className="text-[10px] bg-ink-100 text-ink-700 px-1.5 py-0.5 rounded font-mono">{computeDesc}</code>}
          {defaultDesc && <TagChip tone="sky">初期値: {defaultDesc}</TagChip>}
          {field.placeholder && <span className="text-[10px] text-ink-400 italic">placeholder: {field.placeholder}</span>}
        </div>
      </div>
      <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onDelete}
          className="p-1.5 rounded hover:bg-rose-50 text-ink-400 hover:text-rose-600"
          aria-label="削除"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m1 0v14a2 2 0 01-2 2H8a2 2 0 01-2-2V6"/></svg>
        </button>
      </div>
    </li>
  );
}

function describeDefault(f: Field): string | null {
  if (f.defaultKind === "now") return "現在日時";
  if (f.defaultKind === "login_user") return "ログイン中のユーザー";
  if (f.defaultKind === "autonumber") return f.defaultValue ? `自動採番 開始${f.defaultValue}` : "自動採番";
  if (f.defaultValue) return f.defaultValue;
  return null;
}

// ============ List View Config Card ============

function ListViewConfigCard({ master, fields, onChange }: {
  master: Master; fields: Field[]; onChange: (p: Partial<ListConfig>) => void;
}) {
  const cfg = master.listConfig;
  const textFields = fields.filter((f) => TEXT_TYPES.includes(f.type));
  const nonTextSearchable = fields.filter((f) => !TEXT_TYPES.includes(f.type) && ["select","multiselect","date","time","number","currency","percent","checkbox","reference","user"].includes(f.type));

  const toggle = (list: string[], id: string) =>
    list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

  const moveDisplay = (id: string, dir: -1 | 1) => {
    const arr = [...cfg.displayFields];
    const i = arr.indexOf(id);
    if (i < 0) return;
    const j = i + dir;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    onChange({ displayFields: arr });
  };

  return (
    <Card title="一覧表示の設定" desc="社員が一覧画面を開いた時の初期表示・検索・並び順を決めます">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Display fields */}
        <div>
          <div className="text-xs font-semibold text-ink-700 mb-2">表示する列（並び順も指定）</div>
          <div className="space-y-1.5">
            {fields.map((f) => {
              const checked = cfg.displayFields.includes(f.id);
              const pos = cfg.displayFields.indexOf(f.id);
              return (
                <label key={f.id} className={`flex items-center gap-3 px-3 py-2 rounded-lg border cursor-pointer ${
                  checked ? "border-ink-200 bg-white" : "border-ink-100 bg-ink-50/40 opacity-60"
                }`}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onChange({ displayFields: toggle(cfg.displayFields, f.id) })}
                    className="rounded border-ink-300"
                  />
                  <span className="text-sm shrink-0">{TYPE_META[f.type].icon}</span>
                  <span className="text-sm text-ink-800 flex-1 truncate">{f.name}</span>
                  <span className="text-[10px] text-ink-400">{TYPE_META[f.type].label}</span>
                  {checked && (
                    <div className="flex items-center gap-0.5 ml-1">
                      <button onClick={(e) => { e.preventDefault(); moveDisplay(f.id, -1); }} disabled={pos === 0}
                        className="p-1 rounded hover:bg-ink-100 text-ink-400 disabled:opacity-30" aria-label="上">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" d="M5 15l7-7 7 7"/></svg>
                      </button>
                      <button onClick={(e) => { e.preventDefault(); moveDisplay(f.id, 1); }} disabled={pos === cfg.displayFields.length - 1}
                        className="p-1 rounded hover:bg-ink-100 text-ink-400 disabled:opacity-30" aria-label="下">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" d="M19 9l-7 7-7-7"/></svg>
                      </button>
                    </div>
                  )}
                </label>
              );
            })}
          </div>
        </div>

        {/* Right: Search + Sort */}
        <div className="space-y-6">
          <div>
            <div className="text-xs font-semibold text-ink-700 mb-2">検索対象</div>
            <div className="text-[11px] text-ink-500 mb-2">テキスト系は <span className="font-semibold">1つの検索欄</span> にまとめて検索されます。それ以外はフィルタとして表示。</div>
            {textFields.length > 0 && (
              <div className="p-3 rounded-lg bg-sky-50/50 border border-sky-200 mb-3">
                <div className="text-[11px] font-semibold text-sky-700 tracking-wider mb-2">統合検索欄（テキスト系）</div>
                <div className="flex flex-wrap gap-1.5">
                  {textFields.map((f) => {
                    const on = cfg.searchableFields.includes(f.id);
                    return (
                      <button key={f.id}
                        onClick={() => onChange({ searchableFields: toggle(cfg.searchableFields, f.id) })}
                        className={`text-xs px-2.5 py-1 rounded-full border ${on ? "border-sky-500 bg-sky-500 text-white" : "border-ink-200 text-ink-600 hover:bg-white"}`}>
                        {f.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            {nonTextSearchable.length > 0 && (
              <div className="p-3 rounded-lg bg-ink-50 border border-ink-200">
                <div className="text-[11px] font-semibold text-ink-700 tracking-wider mb-2">個別フィルタ</div>
                <div className="flex flex-wrap gap-1.5">
                  {nonTextSearchable.map((f) => {
                    const on = cfg.searchableFields.includes(f.id);
                    return (
                      <button key={f.id}
                        onClick={() => onChange({ searchableFields: toggle(cfg.searchableFields, f.id) })}
                        className={`text-xs px-2.5 py-1 rounded-full border inline-flex items-center gap-1 ${on ? "border-brand-500 bg-brand-500 text-white" : "border-ink-200 text-ink-600 hover:bg-white"}`}>
                        <span className="text-[10px]">{TYPE_META[f.type].icon}</span>
                        {f.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div>
            <div className="text-xs font-semibold text-ink-700 mb-2">初期ソート</div>
            <div className="flex items-center gap-2 flex-wrap">
              <select
                value={cfg.sortField}
                onChange={(e) => onChange({ sortField: e.target.value })}
                className="px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              >
                <optgroup label="システム">
                  <option value="__created_at">作成日</option>
                  <option value="__updated_at">更新日</option>
                </optgroup>
                {fields.length > 0 && (
                  <optgroup label="フィールド">
                    {fields.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
                  </optgroup>
                )}
              </select>
              <div className="inline-flex rounded-lg border border-ink-200 bg-white p-0.5 text-sm">
                <button onClick={() => onChange({ sortDir: "asc" })}
                  className={`px-3 py-1.5 rounded-md ${cfg.sortDir === "asc" ? "bg-ink-100 text-ink-800 font-medium" : "text-ink-500"}`}>
                  ↑ 昇順
                </button>
                <button onClick={() => onChange({ sortDir: "desc" })}
                  className={`px-3 py-1.5 rounded-md ${cfg.sortDir === "desc" ? "bg-ink-100 text-ink-800 font-medium" : "text-ink-500"}`}>
                  ↓ 降順
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="mt-6 pt-4 border-t border-ink-100">
        <div className="text-[11px] font-semibold text-ink-500 tracking-wider mb-2">プレビュー</div>
        <div className="rounded-lg border border-ink-200 bg-ink-50/40 p-3 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-white border border-ink-200 text-ink-400">
              🔍 {cfg.searchableFields.filter(id => {
                const f = fields.find(x => x.id === id);
                return f && TEXT_TYPES.includes(f.type);
              }).length > 0 ? "テキストを検索..." : "（テキスト検索なし）"}
            </div>
            {cfg.searchableFields.filter(id => {
              const f = fields.find(x => x.id === id);
              return f && !TEXT_TYPES.includes(f.type);
            }).map(id => {
              const f = fields.find(x => x.id === id);
              if (!f) return null;
              return <span key={id} className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white border border-ink-200 text-ink-500">{f.name} ▾</span>;
            })}
          </div>
          <div className="mt-2 text-ink-600">
            並び順: <span className="font-medium">{cfg.sortField === "__created_at" ? "作成日" : cfg.sortField === "__updated_at" ? "更新日" : fields.find(f => f.id === cfg.sortField)?.name ?? "—"}</span> ({cfg.sortDir === "asc" ? "↑昇順" : "↓降順"})
          </div>
          <div className="mt-2 flex gap-2 flex-wrap">
            {cfg.displayFields.map(id => {
              const f = fields.find(x => x.id === id);
              if (!f) return null;
              return <span key={id} className="px-2 py-0.5 rounded bg-white border border-ink-200 text-ink-700">{f.name}</span>;
            })}
          </div>
        </div>
      </div>
    </Card>
  );
}

// ============ Color Picker ============

function ColorPicker({ value, onChange }: { value: string; onChange: (c: string) => void }) {
  const [hex, setHex] = useState(value);

  return (
    <div>
      <label className="block text-xs font-medium text-ink-600 mb-1">アイコン色</label>
      <div className="flex flex-wrap gap-1.5 mb-2">
        {PRESET_COLORS.map((c) => (
          <button
            key={c}
            onClick={() => { setHex(c); onChange(c); }}
            className="w-7 h-7 rounded-lg transition"
            style={{
              backgroundColor: c,
              outline: value.toLowerCase() === c.toLowerCase() ? "2px solid #242b3a" : "none",
              outlineOffset: "2px",
            }}
            aria-label={c}
          />
        ))}
      </div>
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg border border-ink-200 shrink-0" style={{ backgroundColor: isValidHex(hex) ? hex : "#fff" }} />
        <input
          value={hex}
          onChange={(e) => {
            const v = e.target.value.startsWith("#") ? e.target.value : "#" + e.target.value;
            setHex(v);
            if (isValidHex(v)) onChange(v);
          }}
          placeholder="#rrggbb"
          className="flex-1 px-3 py-1.5 text-xs font-mono rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
        />
      </div>
    </div>
  );
}

// ============ Modal ============

function Modal({ title, onClose, children, footer, size = "md" }: { title: string; onClose: () => void; children: React.ReactNode; footer?: React.ReactNode; size?: "md" | "lg" }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-900/50" onClick={onClose}>
      <div
        className={`relative w-full ${size === "lg" ? "max-w-2xl" : "max-w-md"} bg-white rounded-xl shadow-pop border border-ink-200 overflow-hidden max-h-[90vh] flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3 border-b border-ink-100 shrink-0">
          <div className="text-base font-semibold text-ink-900">{title}</div>
          <button onClick={onClose} className="p-1 rounded hover:bg-ink-100 text-ink-400 hover:text-ink-800" aria-label="閉じる">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        <div className="p-5 overflow-y-auto flex-1">{children}</div>
        {footer && <div className="flex items-center justify-end gap-2 px-5 py-3 border-t border-ink-100 bg-ink-50/50 shrink-0">{footer}</div>}
      </div>
    </div>
  );
}

// ============ New Master Modal ============

function NewMasterModal({ masters, onClose, onSubmit }: {
  masters: Master[]; onClose: () => void;
  onSubmit: (d: { name: string; apiKey: string; parentId?: string; showAsTab?: boolean; color: string; kind?: MasterKind; aggConfig?: AggConfig }) => void;
}) {
  const [name, setName] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [parentId, setParentId] = useState("");
  const [showAsTab, setShowAsTab] = useState(true);
  const [color, setColor] = useState("#16a97e");
  const [kind, setKind] = useState<MasterKind>("regular");
  const [aggSource, setAggSource] = useState("");
  const [aggSchedule, setAggSchedule] = useState<AggConfig["schedule"]>("monthly");

  const parent = masters.find((m) => m.id === parentId);
  const sourceMaster = masters.find((m) => m.id === aggSource);

  return (
    <Modal
      title="マスタを新規発行"
      size="lg"
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>キャンセル</Button>
          <Button
            variant="primary"
            size="md"
            disabled={!name.trim() || (kind === "aggregation" && !aggSource)}
            onClick={() => onSubmit({
              name: name.trim(),
              apiKey: apiKey || suggestKey(name),
              parentId: kind === "regular" && parentId ? parentId : undefined,
              showAsTab: kind === "regular" && parentId ? showAsTab : undefined,
              color,
              kind: kind === "aggregation" ? "aggregation" : undefined,
              aggConfig: kind === "aggregation" && aggSource
                ? { source: aggSource, groupBy: [], schedule: aggSchedule }
                : undefined,
            })}
          >
            発行する
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-2">マスタの種類</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button onClick={() => setKind("regular")}
              className={`p-3 rounded-lg border text-left ${kind === "regular" ? "border-brand-500 bg-brand-50" : "border-ink-200 hover:bg-ink-50"}`}>
              <div className="text-sm font-medium text-ink-900">📋 通常マスタ</div>
              <div className="text-[11px] text-ink-500 mt-0.5">手動または他マスタ経由でレコードを作成する</div>
            </button>
            <button onClick={() => setKind("aggregation")}
              className={`p-3 rounded-lg border text-left ${kind === "aggregation" ? "border-brand-500 bg-brand-50" : "border-ink-200 hover:bg-ink-50"}`}>
              <div className="text-sm font-medium text-ink-900">📸 集計マスタ</div>
              <div className="text-[11px] text-ink-500 mt-0.5">他マスタを集計して定期的にスナップショットを作成する</div>
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">マスタ名 <span className="text-rose-500">*</span></label>
          <input
            autoFocus
            value={name}
            onChange={(e) => { setName(e.target.value); if (!apiKey) setApiKey(suggestKey(e.target.value)); }}
            placeholder={kind === "aggregation" ? "例：月次売上集計" : "例：備品管理"}
            className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">識別子 (API)</label>
          <input
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value.replace(/[^a-z0-9_]/g, ""))}
            placeholder="equipment"
            className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 font-mono text-xs outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
          <div className="text-[11px] text-ink-500 mt-1">マスタ名から自動生成されます。手動で変更可。</div>
        </div>

        {kind === "regular" && (
          <>
            <div>
              <label className="block text-xs font-medium text-ink-600 mb-1">親マスタ（任意）</label>
              <select
                value={parentId}
                onChange={(e) => setParentId(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              >
                <option value="">（なし / トップレベル）</option>
                {masters.filter((m) => m.kind !== "aggregation").map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            </div>
            {parentId && (
              <div className="p-3 rounded-lg bg-brand-50/40 border border-brand-200">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" checked={showAsTab} onChange={(e) => setShowAsTab(e.target.checked)} className="mt-0.5 rounded border-ink-300" />
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-ink-800">
                      {parent?.name}の詳細画面にタブを表示する
                    </div>
                    <div className="text-[11px] text-ink-500 mt-0.5">
                      ONにすると、{parent?.name}の各レコード詳細ページに紐づく{name || "（このマスタ）"}の一覧がタブで表示されます。
                    </div>
                  </div>
                </label>
              </div>
            )}
          </>
        )}

        {kind === "aggregation" && (
          <div className="p-4 rounded-lg border border-violet-200 bg-violet-50/40 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded bg-violet-100 text-violet-700 flex items-center justify-center text-sm">Σ</span>
              <div className="text-sm font-semibold text-ink-900">集計マスタの設定</div>
            </div>
            <div>
              <label className="block text-xs font-medium text-ink-600 mb-1">集計元マスタ <span className="text-rose-500">*</span></label>
              <select
                value={aggSource}
                onChange={(e) => setAggSource(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              >
                <option value="">—</option>
                {masters.filter((m) => m.kind !== "aggregation").map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
              <div className="text-[11px] text-ink-500 mt-1">
                {sourceMaster ? `${sourceMaster.name}のレコードを集計してスナップショットを作ります。` : "集計対象のマスタを選択してください。"}
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-ink-600 mb-1">生成タイミング</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {AGG_SCHEDULES.map((s) => (
                  <button
                    key={s.value}
                    onClick={() => setAggSchedule(s.value)}
                    className={`text-left p-2.5 rounded-lg border ${
                      aggSchedule === s.value ? "border-brand-500 bg-brand-50" : "border-ink-200 hover:bg-white"
                    }`}
                  >
                    <div className={`text-xs font-medium tabular-nums ${aggSchedule === s.value ? "text-brand-700" : "text-ink-800"}`}>{s.label}</div>
                    <div className={`text-[10px] mt-0.5 ${aggSchedule === s.value ? "text-brand-600" : "text-ink-500"}`}>{s.detail}</div>
                  </button>
                ))}
              </div>
            </div>
            <div className="p-2.5 rounded bg-white border border-violet-100 text-[11px] text-ink-600">
              <span className="font-medium text-violet-700">💡 次のステップ</span>：
              発行後、「フィールド」タブでグループ化キー（社員・部署など）と集計フィールド（SUM, AVGなど）を追加します。
            </div>
          </div>
        )}

        <ColorPicker value={color} onChange={setColor} />
      </div>
    </Modal>
  );
}

// ============ Field Modal ============

function FieldModal({ masters, currentMasterId, allFields, initial, onClose, onSubmit }: {
  masters: Master[]; currentMasterId: string; allFields: Field[]; initial?: Field; onClose: () => void;
  onSubmit: (d: Omit<Field, "id" | "masterId">) => void;
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [key, setKey] = useState(initial?.key ?? "");
  const [keyTouched, setKeyTouched] = useState(Boolean(initial));
  const [type, setType] = useState<FieldType>(initial?.type ?? "text");
  const [required, setRequired] = useState(initial?.required ?? false);
  const [placeholder, setPlaceholder] = useState(initial?.placeholder ?? "");
  const [defaultKind, setDefaultKind] = useState<DefaultKind>(initial?.defaultKind ?? "fixed");
  const [defaultValue, setDefaultValue] = useState(initial?.defaultValue ?? "");
  const [refTo, setRefTo] = useState(initial?.refTo ?? masters[0]?.id ?? "");
  const [optionsText, setOptionsText] = useState((initial?.options ?? []).join(", "));

  // Computed field state
  const [computeMode, setComputeMode] = useState<ComputeMode>(initial?.computeMode ?? "realtime");
  const [formula, setFormula] = useState(initial?.formula ?? "");
  const [aggTarget, setAggTarget] = useState(initial?.aggTarget ?? "");
  const [aggFunction, setAggFunction] = useState<AggFunction>(initial?.aggFunction ?? "sum");
  const [aggField, setAggField] = useState(initial?.aggField ?? "");
  const [aggPeriod, setAggPeriod] = useState<AggPeriod>(initial?.aggPeriod ?? "this_month");

  const isComputed = COMPUTED_TYPES.includes(type);
  const supportsPlaceholder = ["text","longtext","url","email","phone","number","currency","percent"].includes(type);

  // Fields from current master (for formula references) — 数値系のみ
  const currentMasterFields = allFields.filter((f) =>
    f.masterId === currentMasterId
    && f.id !== initial?.id
    && NUMBER_TYPES.includes(f.type)
  );
  // Fields from aggregation target master (for aggregation's "which field to sum")
  // COUNT 以外は数値系のみ。COUNT はフィールド指定不要。
  const targetMasterFields = allFields.filter((f) =>
    f.masterId === aggTarget && NUMBER_TYPES.includes(f.type)
  );
  // Candidate target masters for aggregation (children + same-tenant masters)
  const aggTargetOptions = masters.filter((m) => m.id !== currentMasterId);

  const dynamicOptions: { value: DefaultKind; label: string; icon: string; applicable: boolean; requiresType: string }[] = [
    { value: "fixed", label: "固定値", icon: "✎", applicable: true, requiresType: "すべての型" },
    { value: "now", label: type === "time" ? "現在時刻" : "現在日時", icon: "⏱", applicable: DATE_TYPES.includes(type), requiresType: "日付・時刻型のみ" },
    { value: "login_user", label: "ログインユーザー", icon: "👤", applicable: type === "user", requiresType: "ユーザー参照型のみ" },
    { value: "autonumber", label: "連番（自動採番）", icon: "#", applicable: NUMBER_TYPES.includes(type), requiresType: "数値・通貨・パーセント型" },
  ];

  const ensureValidKind = (k: DefaultKind) => {
    const opt = dynamicOptions.find((o) => o.value === k);
    return opt?.applicable ? k : "fixed";
  };

  const insertFieldRef = (fkey: string) => {
    setFormula((s) => s + (s.length && !s.endsWith(" ") ? " " : "") + `{${fkey}}`);
  };

  return (
    <Modal
      title={initial ? "フィールドを編集" : "フィールドを追加"}
      size="lg"
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>キャンセル</Button>
          <Button
            variant="primary"
            disabled={!name.trim()}
            onClick={() => onSubmit({
              name: name.trim(),
              key: key || suggestKey(name),
              type,
              required,
              placeholder: supportsPlaceholder ? (placeholder || undefined) : undefined,
              defaultKind: !isComputed ? ensureValidKind(defaultKind) : undefined,
              defaultValue: !isComputed ? (defaultValue || undefined) : undefined,
              refTo: type === "reference" ? refTo : undefined,
              options: (type === "select" || type === "multiselect") ? optionsText.split(",").map((s) => s.trim()).filter(Boolean) : undefined,
              computeMode: isComputed ? computeMode : undefined,
              formula: type === "formula" ? (formula || undefined) : undefined,
              aggTarget: type === "aggregation" ? (aggTarget || undefined) : undefined,
              aggFunction: type === "aggregation" ? aggFunction : undefined,
              aggField: type === "aggregation" ? (aggField || undefined) : undefined,
              aggPeriod: type === "aggregation" ? aggPeriod : undefined,
            })}
          >
            {initial ? "更新" : "追加"}
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">フィールド名 <span className="text-rose-500">*</span></label>
          <input
            autoFocus
            value={name}
            onChange={(e) => { setName(e.target.value); if (!keyTouched) setKey(suggestKey(e.target.value)); }}
            placeholder="例：契約金額"
            className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">識別子 <span className="text-[10px] font-normal text-ink-400">(自動生成)</span></label>
          <input
            value={key}
            onChange={(e) => { setKey(e.target.value.replace(/[^a-z0-9_]/g, "")); setKeyTouched(true); }}
            className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 font-mono text-xs outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-xs font-medium text-ink-600 mb-2">型</label>
        <div className="space-y-3">
          {TYPE_GROUPS.map((g) => (
            <div key={g.label}>
              <div className="text-[10px] font-semibold text-ink-500 tracking-wider mb-1.5">{g.label}</div>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                {g.types.map((t) => {
                  const info = TYPE_META[t];
                  const active = type === t;
                  return (
                    <button key={t} onClick={() => setType(t)}
                      className={`flex flex-col items-center gap-1 p-2 rounded-lg border text-xs ${
                        active ? "border-brand-500 bg-brand-50 text-brand-700 font-medium" : "border-ink-200 text-ink-600 hover:bg-ink-50"
                      }`}>
                      <span className="text-base">{info.icon}</span>
                      {info.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {type === "reference" && (
        <div className="mt-4">
          <label className="block text-xs font-medium text-ink-600 mb-1">参照先マスタ</label>
          <select value={refTo} onChange={(e) => setRefTo(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100">
            {masters.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
      )}
      {(type === "select" || type === "multiselect") && (
        <div className="mt-4">
          <label className="block text-xs font-medium text-ink-600 mb-1">選択肢（カンマ区切り）</label>
          <input value={optionsText} onChange={(e) => setOptionsText(e.target.value)}
            placeholder="進行中, 提案中, 契約済, 完了"
            className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"/>
        </div>
      )}

      {/* Formula configuration */}
      {type === "formula" && (
        <div className="mt-4 p-4 rounded-lg border border-ink-200 bg-ink-50/40">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded bg-brand-50 text-brand-700 flex items-center justify-center text-sm font-semibold">ƒ</span>
            <div className="text-sm font-semibold text-ink-900">計算式</div>
          </div>
          <label className="block text-xs font-medium text-ink-600 mb-1">数式</label>
          <textarea
            rows={2}
            value={formula}
            onChange={(e) => setFormula(e.target.value)}
            placeholder="例：{work_hours} * {hourly_rate}"
            className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 font-mono outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 resize-none"
          />
          <div className="text-[11px] text-ink-500 mt-1">
            同じレコード内の <span className="font-medium">数値・通貨・パーセント型</span> のフィールドを <code className="bg-ink-100 px-1 rounded">{"{識別子}"}</code> で参照。四則演算、条件式（IF）、関数が使えます。
          </div>

          <div className="mt-3">
            <div className="text-[10px] font-semibold text-ink-500 tracking-wider mb-1.5">
              参照できるフィールド（クリックで挿入）
            </div>
            {currentMasterFields.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {currentMasterFields.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => insertFieldRef(f.key)}
                    className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded bg-white border border-ink-200 hover:border-brand-400 hover:bg-brand-50/50 text-ink-700"
                  >
                    <span>{TYPE_META[f.type].icon}</span>
                    <span className="font-mono text-[10px]">{`{${f.key}}`}</span>
                    <span className="text-ink-500">{f.name}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-[11px] text-ink-500 p-2.5 rounded bg-white border border-dashed border-ink-200">
                このマスタには数値型のフィールドがまだありません。先に数値・通貨・パーセント型のフィールドを追加してください。
              </div>
            )}
          </div>
        </div>
      )}

      {/* Aggregation configuration */}
      {type === "aggregation" && (
        <div className="mt-4 p-4 rounded-lg border border-ink-200 bg-ink-50/40">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded bg-violet-50 text-violet-700 flex items-center justify-center text-sm font-semibold">Σ</span>
            <div className="text-sm font-semibold text-ink-900">集計設定</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-ink-600 mb-1">集計対象マスタ</label>
              <select value={aggTarget} onChange={(e) => { setAggTarget(e.target.value); setAggField(""); }}
                className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100">
                <option value="">—</option>
                {aggTargetOptions.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-ink-600 mb-1">集計関数</label>
              <select value={aggFunction} onChange={(e) => setAggFunction(e.target.value as AggFunction)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100">
                {AGG_FUNCTIONS.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-ink-600 mb-1">集計フィールド</label>
              <select value={aggField} onChange={(e) => setAggField(e.target.value)}
                disabled={!aggTarget || aggFunction === "count"}
                className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 disabled:bg-ink-50 disabled:text-ink-400">
                <option value="">—</option>
                {targetMasterFields.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
              </select>
              {aggFunction === "count" ? (
                <div className="text-[11px] text-ink-500 mt-1">COUNT ではレコード件数を数えるのでフィールド不要です。</div>
              ) : aggTarget && targetMasterFields.length === 0 ? (
                <div className="text-[11px] text-amber-600 mt-1">対象マスタに数値型のフィールドがありません。</div>
              ) : (
                <div className="text-[11px] text-ink-500 mt-1">数値・通貨・パーセント型のフィールドから選択。</div>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-ink-600 mb-1">対象期間</label>
              <select value={aggPeriod} onChange={(e) => setAggPeriod(e.target.value as AggPeriod)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100">
                {AGG_PERIODS.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
              </select>
            </div>
          </div>

          {aggTarget && aggField && (
            <div className="mt-3 text-xs text-ink-600">
              <span className="font-medium">集計式：</span>
              <code className="bg-white border border-ink-200 px-1.5 py-0.5 rounded font-mono">
                {AGG_FUNCTIONS.find((f) => f.value === aggFunction)?.value.toUpperCase()}
                ({masters.find((m) => m.id === aggTarget)?.name}.{targetMasterFields.find((f) => f.id === aggField)?.name ?? "—"})
                WHERE 期間 = {AGG_PERIODS.find((p) => p.value === aggPeriod)?.label}
              </code>
            </div>
          )}
        </div>
      )}

      {/* Compute mode (shared by formula & aggregation) */}
      {isComputed && (
        <div className="mt-4">
          <label className="block text-xs font-medium text-ink-600 mb-2">計算モード</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {COMPUTE_MODES.map((m) => {
              const active = computeMode === m.value;
              return (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => setComputeMode(m.value)}
                  className={`text-left p-3 rounded-lg border ${
                    active ? "border-brand-500 bg-brand-50" : "border-ink-200 hover:bg-ink-50"
                  }`}
                >
                  <div className={`flex items-center gap-1.5 text-sm font-medium ${active ? "text-brand-700" : "text-ink-800"}`}>
                    <span>{m.icon}</span>
                    {m.label}
                  </div>
                  <div className={`text-[11px] mt-1 ${active ? "text-brand-600" : "text-ink-500"}`}>{m.desc}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {supportsPlaceholder && (
        <div className="mt-4">
          <label className="block text-xs font-medium text-ink-600 mb-1">プレースホルダー</label>
          <input value={placeholder} onChange={(e) => setPlaceholder(e.target.value)}
            placeholder="入力欄に薄く表示される例文"
            className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"/>
        </div>
      )}

      {!isComputed && <div className="mt-4">
        <label className="block text-xs font-medium text-ink-600 mb-1">初期値（レコード作成時に自動セット）</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mb-2">
          {dynamicOptions.map((o) => {
            const active = defaultKind === o.value;
            const disabled = !o.applicable;
            return (
              <button
                key={o.value}
                disabled={disabled}
                title={disabled ? `この型では使用できません（${o.requiresType}）` : ""}
                onClick={() => setDefaultKind(o.value)}
                className={`flex flex-col items-start gap-0.5 p-2.5 rounded-lg border text-xs text-left transition ${
                  active
                    ? "border-brand-500 bg-brand-50 text-brand-700"
                    : disabled
                    ? "border-ink-100 bg-ink-50/40 text-ink-300 cursor-not-allowed"
                    : "border-ink-200 text-ink-700 hover:bg-ink-50"
                }`}
              >
                <div className="flex items-center gap-1.5 font-medium">
                  <span className="text-sm">{o.icon}</span>
                  {o.label}
                </div>
                <div className={`text-[10px] ${disabled ? "text-ink-300" : active ? "text-brand-600" : "text-ink-400"}`}>
                  {o.requiresType}
                </div>
              </button>
            );
          })}
        </div>

        {defaultKind === "fixed" && (
          <input value={defaultValue} onChange={(e) => setDefaultValue(e.target.value)}
            placeholder={type === "checkbox" ? "true または false" : "初期値（空欄なら未設定）"}
            className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"/>
        )}
        {defaultKind === "now" && (
          <div className="p-3 rounded-lg bg-sky-50/60 border border-sky-200 text-xs text-sky-800">
            <div className="font-medium">レコード作成時に、その瞬間の{type === "time" ? "時刻" : "日付"}が自動で入ります。</div>
            <div className="mt-1 text-sky-600">例：「2026-04-15」が自動セットされます。</div>
          </div>
        )}
        {defaultKind === "login_user" && (
          <div className="p-3 rounded-lg bg-sky-50/60 border border-sky-200 text-xs text-sky-800">
            <div className="font-medium">レコードを作成した本人が自動でセットされます。</div>
          </div>
        )}
        {defaultKind === "autonumber" && (
          <div>
            <label className="block text-[11px] font-medium text-ink-600 mb-1">開始番号</label>
            <input
              type="number"
              value={defaultValue}
              onChange={(e) => setDefaultValue(e.target.value.replace(/[^0-9]/g, ""))}
              placeholder="1"
              className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 tabular-nums outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
            />
            <div className="text-[11px] text-ink-500 mt-1">
              レコード作成のたびに、指定した番号から1ずつ増えた値が入ります（例: 1, 2, 3, ...）。
            </div>
          </div>
        )}
      </div>}

      <label className="flex items-center gap-2.5 mt-4">
        <input type="checkbox" checked={required} onChange={(e) => setRequired(e.target.checked)} className="rounded border-ink-300" />
        <span className="text-sm text-ink-800">必須フィールドにする</span>
      </label>

      <div className="mt-6 pt-4 border-t border-ink-100">
        <div className="text-[11px] font-semibold text-ink-500 tracking-wider mb-2">
          {isComputed ? "計算結果のイメージ" : "入力欄プレビュー"}
        </div>
        {isComputed ? (
          <ComputedPreview
            type={type}
            formula={formula}
            aggTarget={aggTarget}
            aggFunction={aggFunction}
            aggField={aggField}
            aggPeriod={aggPeriod}
            computeMode={computeMode}
            masters={masters}
            allFields={allFields}
          />
        ) : (
          <FieldPreview type={type} placeholder={placeholder} defaultValue={defaultValue} defaultKind={defaultKind} options={optionsText} />
        )}
      </div>
    </Modal>
  );
}

// ============ Computed Preview ============

function ComputedPreview({ type, formula, aggTarget, aggFunction, aggField, aggPeriod, computeMode, masters, allFields }: {
  type: FieldType;
  formula: string;
  aggTarget: string;
  aggFunction: AggFunction;
  aggField: string;
  aggPeriod: AggPeriod;
  computeMode: ComputeMode;
  masters: Master[];
  allFields: Field[];
}) {
  const modeInfo = COMPUTE_MODES.find((m) => m.value === computeMode);
  const modeHint = modeInfo
    ? {
        realtime: "参照元が変わった瞬間に自動で再計算されます（値は保存しない）",
        on_save: "レコード作成 / 更新時に計算結果を保存します",
        snapshot: "ボタンまたは cron で実行された時に確定・凍結されます",
      }[computeMode]
    : "";

  if (type === "formula") {
    return (
      <div className="p-3 rounded-lg bg-white border border-ink-200">
        <div className="text-[11px] text-ink-500 mb-1">計算結果（例）</div>
        <div className="flex items-center gap-3">
          <code className="flex-1 text-xs bg-ink-50 text-ink-700 px-3 py-2 rounded font-mono truncate">
            {formula || "例：{work_hours} * {hourly_rate}"}
          </code>
          <span className="text-ink-400">=</span>
          <span className="text-sm font-semibold text-ink-900 tabular-nums">48,000</span>
        </div>
        <div className="mt-2 text-[11px] text-sky-600">
          <span className="font-medium">{modeInfo?.icon} {modeInfo?.label}</span> — {modeHint}
        </div>
      </div>
    );
  }

  if (type === "aggregation") {
    const tgt = masters.find((m) => m.id === aggTarget);
    const fld = allFields.find((f) => f.id === aggField);
    const periodLabel = AGG_PERIODS.find((p) => p.value === aggPeriod)?.label ?? "—";
    const fnLabel = AGG_FUNCTIONS.find((f) => f.value === aggFunction)?.label ?? "SUM";
    return (
      <div className="p-3 rounded-lg bg-white border border-ink-200">
        <div className="text-[11px] text-ink-500 mb-1">集計結果（例）</div>
        <div className="flex items-center gap-3 flex-wrap">
          <code className="flex-1 min-w-0 text-xs bg-ink-50 text-ink-700 px-3 py-2 rounded font-mono">
            {fnLabel.split("（")[0]}({tgt?.name ?? "?"}{fld ? "." + fld.name : ""}) / {periodLabel}
          </code>
          <span className="text-ink-400">=</span>
          <span className="text-sm font-semibold text-ink-900 tabular-nums">
            {aggFunction === "count" ? "42件" : aggFunction === "avg" ? "¥284,500" : "¥1,284,000"}
          </span>
        </div>
        <div className="mt-2 text-[11px] text-sky-600">
          <span className="font-medium">{modeInfo?.icon} {modeInfo?.label}</span> — {modeHint}
        </div>
      </div>
    );
  }
  return null;
}

// ============ Field Preview ============

function FieldPreview({ type, placeholder, defaultValue, defaultKind, options }: {
  type: FieldType; placeholder?: string; defaultValue?: string; defaultKind: DefaultKind; options: string;
}) {
  const [pct, setPct] = useState(Number(defaultKind === "fixed" && defaultValue ? defaultValue : 0) || 0);
  const hint = defaultKind === "now" ? "（保存時に現在日時がセットされます）"
             : defaultKind === "login_user" ? "（保存時にログインユーザーがセットされます）"
             : defaultKind === "autonumber" ? `（保存時に自動採番: ${defaultValue || "1"} から連番）`
             : null;
  const dv = defaultKind === "fixed" ? defaultValue : "";
  const autoStart = defaultKind === "autonumber" ? (defaultValue || "1") : "";
  const commonInput = "w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100";

  const body = (() => {
    switch (type) {
      case "text":
      case "url":
      case "email":
      case "phone":
        return <input type={type === "email" ? "email" : type === "url" ? "url" : "text"} defaultValue={dv} placeholder={placeholder} className={commonInput} />;
      case "longtext":
        return <textarea rows={3} defaultValue={dv} placeholder={placeholder} className={commonInput + " resize-none"} />;
      case "number":
        return <input type="number" defaultValue={autoStart || dv} placeholder={placeholder} className={commonInput + " tabular-nums text-right"} />;
      case "currency":
        return (
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400 text-sm">¥</span>
            <input type="text" defaultValue={autoStart || dv} placeholder={placeholder ?? "0"} className={commonInput + " pl-7 tabular-nums text-right"} />
          </div>
        );
      case "percent":
        return (
          <div className="flex items-center gap-3">
            <input type="range" min={0} max={100} value={pct}
              onChange={(e) => setPct(Number(e.target.value))}
              className="flex-1 accent-brand-500" />
            <div className="relative w-24 shrink-0">
              <input type="number" min={0} max={100} value={pct}
                onChange={(e) => setPct(Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
                className={commonInput + " pr-7 tabular-nums text-right"} />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 text-sm">%</span>
            </div>
          </div>
        );
      case "date":
        return <input type="date" defaultValue={dv} className={commonInput} />;
      case "time":
        return <input type="time" defaultValue={dv} className={commonInput} />;
      case "select": {
        const opts = options.split(",").map((s) => s.trim()).filter(Boolean);
        return (
          <select defaultValue={dv} className={commonInput}>
            <option value="">—</option>
            {opts.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        );
      }
      case "multiselect": {
        const opts = options.split(",").map((s) => s.trim()).filter(Boolean);
        return (
          <div className="min-h-[38px] flex flex-wrap items-center gap-1.5 px-2 py-1.5 rounded-lg bg-white border border-ink-200">
            {opts.slice(0, 2).map((o) => (
              <span key={o} className="inline-flex items-center gap-1 text-xs bg-brand-50 text-brand-700 px-2 py-0.5 rounded-full">{o}</span>
            ))}
            <span className="text-xs text-ink-400">追加...</span>
          </div>
        );
      }
      case "checkbox":
        return (
          <label className="inline-flex items-center gap-2.5 cursor-pointer">
            <input type="checkbox" defaultChecked={dv === "true"} className="w-4 h-4 rounded border-ink-300" />
            <span className="text-sm text-ink-800">はい</span>
          </label>
        );
      case "file":
        return (
          <div className="rounded-lg border-2 border-dashed border-ink-200 p-4 text-center text-xs text-ink-500">
            ファイルをドラッグ&ドロップ
          </div>
        );
      case "image":
        return (
          <div className="rounded-lg border-2 border-dashed border-ink-200 p-6 text-center text-xs text-ink-500">
            🖼 画像をアップロード
          </div>
        );
      case "reference":
        return (
          <div className="relative">
            <input placeholder="参照先を検索..." className={commonInput + " pr-8"} />
            <svg className="w-4 h-4 absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" d="M6 9l6 6 6-6"/>
            </svg>
          </div>
        );
      case "user":
        return (
          <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg bg-white border border-ink-200">
            <span className="inline-flex items-center gap-1.5 text-xs bg-ink-100 text-ink-800 pl-0.5 pr-2 py-0.5 rounded-full">
              <span className="w-5 h-5 rounded-full bg-brand-500 text-white flex items-center justify-center font-semibold text-[10px]">桑</span>
              桑田 天機
            </span>
          </div>
        );
    }
  })();

  return (
    <div className="p-3 rounded-lg bg-ink-50/60 border border-ink-100">
      {body}
      {hint && <div className="text-[11px] text-sky-600 mt-1.5">{hint}</div>}
    </div>
  );
}

// ============ New Relation Modal ============

function NewRelationModal({ masters, onClose, onSubmit, fromName }: {
  masters: Master[]; onClose: () => void; fromName: string;
  onSubmit: (d: { to: string; kind: "child" | "ref"; label?: string; showAsTab?: boolean }) => void;
}) {
  const [to, setTo] = useState(masters[0]?.id ?? "");
  const [kind, setKind] = useState<"child" | "ref">("ref");
  const [label, setLabel] = useState("");
  const [showAsTab, setShowAsTab] = useState(true);

  const target = masters.find((m) => m.id === to);

  return (
    <Modal
      title="リレーションを追加"
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>キャンセル</Button>
          <Button
            variant="primary"
            disabled={!to}
            onClick={() => onSubmit({
              to, kind,
              label: label || undefined,
              showAsTab: kind === "child" ? showAsTab : undefined,
            })}
          >
            追加
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">関連先マスタ</label>
          <select value={to} onChange={(e) => setTo(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100">
            {masters.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">関係の種類</label>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => setKind("child")}
              className={`p-3 rounded-lg border text-left ${kind === "child" ? "border-brand-500 bg-brand-50" : "border-ink-200 hover:bg-ink-50"}`}>
              <div className="text-sm font-medium text-ink-900">子として</div>
              <div className="text-[11px] text-ink-500 mt-0.5">親の配下のデータとして扱う</div>
            </button>
            <button onClick={() => setKind("ref")}
              className={`p-3 rounded-lg border text-left ${kind === "ref" ? "border-brand-500 bg-brand-50" : "border-ink-200 hover:bg-ink-50"}`}>
              <div className="text-sm font-medium text-ink-900">参照</div>
              <div className="text-[11px] text-ink-500 mt-0.5">双方向の紐付け</div>
            </button>
          </div>
        </div>
        {kind === "child" && (
          <div className="p-3 rounded-lg bg-brand-50/40 border border-brand-200">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={showAsTab}
                onChange={(e) => setShowAsTab(e.target.checked)}
                className="mt-0.5 rounded border-ink-300"
              />
              <div className="min-w-0">
                <div className="text-sm font-medium text-ink-800">
                  {fromName}の詳細画面にタブを表示する
                </div>
                <div className="text-[11px] text-ink-500 mt-0.5">
                  ONにすると、{fromName}の各レコード詳細ページに紐づく{target?.name ?? "子マスタ"}の一覧がタブで表示されます。
                </div>
              </div>
            </label>
          </div>
        )}
        {kind === "ref" && (
          <div>
            <label className="block text-xs font-medium text-ink-600 mb-1">ラベル（任意）</label>
            <input value={label} onChange={(e) => setLabel(e.target.value)}
              placeholder="例：担当"
              className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"/>
          </div>
        )}
      </div>
    </Modal>
  );
}
