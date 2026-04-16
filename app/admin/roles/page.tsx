"use client";

import { useMemo, useState } from "react";
import { PageHeader, Card, Badge, Button, TagChip } from "@/components/ui";
import { IconPlus } from "@/components/icons";

type Tone = "brand" | "sky" | "amber" | "violet" | "rose" | "ink";
type PermValue = boolean | "partial";

type ExtraFlags = {
  canInvite?: boolean;
  canUseAI?: boolean;
  canCustomDashboard?: boolean;
  canCustomSidebar?: boolean;
  canExport?: boolean;
};

type Role = {
  id: string;
  name: string;
  desc: string;
  tone: Tone;
  members: number;
  isAdmin?: boolean;
  // matrix[masterId][actionKey] = PermValue
  matrix: Record<string, Record<string, PermValue>>;
  extras: ExtraFlags;
};

const MASTERS = [
  { id: "customers",  name: "顧客管理",  tone: "brand" as Tone },
  { id: "projects",   name: "案件管理",  tone: "sky" as Tone },
  { id: "minutes",    name: "議事録",    tone: "amber" as Tone },
  { id: "attendance", name: "勤怠管理",  tone: "violet" as Tone },
  { id: "payroll",    name: "給与計算",  tone: "rose" as Tone },
  { id: "tasks",      name: "タスク",    tone: "ink" as Tone },
];

const ACTIONS = [
  { key: "view",   label: "閲覧" },
  { key: "create", label: "作成" },
  { key: "edit",   label: "編集" },
  { key: "delete", label: "削除" },
  { key: "import", label: "インポート" },
  { key: "export", label: "エクスポート" },
];

const fullMatrix = () =>
  MASTERS.reduce<Record<string, Record<string, PermValue>>>((acc, m) => {
    acc[m.id] = ACTIONS.reduce<Record<string, PermValue>>((a, ac) => { a[ac.key] = true; return a; }, {});
    return acc;
  }, {});

const emptyMatrix = () =>
  MASTERS.reduce<Record<string, Record<string, PermValue>>>((acc, m) => {
    acc[m.id] = ACTIONS.reduce<Record<string, PermValue>>((a, ac) => { a[ac.key] = false; return a; }, {});
    return acc;
  }, {});

const viewOnlyMatrix = () =>
  MASTERS.reduce<Record<string, Record<string, PermValue>>>((acc, m) => {
    acc[m.id] = ACTIONS.reduce<Record<string, PermValue>>((a, ac) => {
      a[ac.key] = ac.key === "view" || ac.key === "export";
      return a;
    }, {});
    return acc;
  }, {});

const salesMatrix = (): Record<string, Record<string, PermValue>> => ({
  customers:  { view: true,  create: true,  edit: true,  delete: false, import: true,  export: true },
  projects:   { view: true,  create: true,  edit: true,  delete: true,  import: true,  export: true },
  minutes:    { view: true,  create: true,  edit: true,  delete: false, import: false, export: true },
  attendance: { view: true,  create: false, edit: false, delete: false, import: false, export: false },
  payroll:    { view: false, create: false, edit: false, delete: false, import: false, export: false },
  tasks:      { view: true,  create: true,  edit: true,  delete: true,  import: false, export: true },
});

const accountingMatrix = (): Record<string, Record<string, PermValue>> => ({
  customers:  { view: true,  create: false, edit: false, delete: false, import: false, export: true },
  projects:   { view: true,  create: false, edit: false, delete: false, import: false, export: true },
  minutes:    { view: true,  create: false, edit: false, delete: false, import: false, export: true },
  attendance: { view: true,  create: false, edit: "partial", delete: false, import: false, export: true },
  payroll:    { view: true,  create: true,  edit: true,  delete: false, import: true,  export: true },
  tasks:      { view: true,  create: false, edit: false, delete: false, import: false, export: false },
});

const initialRoles: Role[] = [
  {
    id: "admin", name: "admin", desc: "全権限。ロール・マスタの編集が可能。",
    tone: "brand", members: 1, isAdmin: true,
    matrix: fullMatrix(),
    extras: { canInvite: true, canUseAI: true, canCustomDashboard: true, canCustomSidebar: true, canExport: true },
  },
  {
    id: "sales", name: "営業", desc: "顧客・案件の編集、見積作成。",
    tone: "sky", members: 18, matrix: salesMatrix(),
    extras: { canInvite: false, canUseAI: false, canCustomDashboard: true, canCustomSidebar: true, canExport: true },
  },
  {
    id: "accounting", name: "経理", desc: "請求・給与計算の編集、他は閲覧。",
    tone: "amber", members: 4, matrix: accountingMatrix(),
    extras: { canInvite: false, canUseAI: true, canCustomDashboard: true, canCustomSidebar: true, canExport: true },
  },
  {
    id: "viewer", name: "閲覧のみ", desc: "全マスタを閲覧のみ。CSVエクスポート可。",
    tone: "ink", members: 12, matrix: viewOnlyMatrix(),
    extras: { canInvite: false, canUseAI: false, canCustomDashboard: true, canCustomSidebar: false, canExport: true },
  },
  {
    id: "dispatch", name: "派遣スタッフ", desc: "指定マスタのみ編集、他は非表示。",
    tone: "violet", members: 3,
    matrix: {
      customers:  { view: false, create: false, edit: false, delete: false, import: false, export: false },
      projects:   { view: true,  create: false, edit: "partial", delete: false, import: false, export: false },
      minutes:    { view: false, create: false, edit: false, delete: false, import: false, export: false },
      attendance: { view: true,  create: true,  edit: true,  delete: false, import: false, export: false },
      payroll:    { view: false, create: false, edit: false, delete: false, import: false, export: false },
      tasks:      { view: true,  create: true,  edit: true,  delete: false, import: false, export: false },
    },
    extras: { canInvite: false, canUseAI: false, canCustomDashboard: false, canCustomSidebar: false, canExport: false },
  },
];

const EXTRA_META: { key: keyof ExtraFlags; label: string; desc: string; adminOnly?: boolean }[] = [
  { key: "canInvite", label: "他メンバーを招待できる", desc: "招待リンクを発行し、新しいメンバーを追加できます", adminOnly: true },
  { key: "canUseAI", label: "AI機能ビルダーを使える", desc: "自然言語でロジックを生成し、マスタに計算フィールドを追加できます" },
  { key: "canCustomDashboard", label: "ダッシュボードをカスタマイズできる", desc: "ウィジットの追加・並び替え・削除が可能です" },
  { key: "canCustomSidebar", label: "サイドバー表示を個別にカスタムできる", desc: "自分用に表示項目を絞り込めます" },
  { key: "canExport", label: "CSVエクスポートができる", desc: "マスタ単位のエクスポート権限とは別に、全体として許可するか" },
];

export default function RolesPage() {
  const [roles, setRoles] = useState<Role[]>(initialRoles);
  const [selectedId, setSelectedId] = useState<string>("sales");
  const [modal, setModal] = useState<null | "new" | { kind: "edit"; id: string } | { kind: "delete"; id: string }>(null);

  const selected = roles.find((r) => r.id === selectedId) ?? roles[0];

  const cycle = (v: PermValue): PermValue => v === true ? false : v === false ? "partial" : true;

  const updateMatrix = (masterId: string, action: string) => {
    if (selected.isAdmin) return;
    setRoles((rs) =>
      rs.map((r) => r.id === selected.id
        ? { ...r, matrix: { ...r.matrix, [masterId]: { ...r.matrix[masterId], [action]: cycle(r.matrix[masterId][action]) } } }
        : r
      )
    );
  };

  const toggleMasterRow = (masterId: string, value: PermValue) => {
    if (selected.isAdmin) return;
    setRoles((rs) =>
      rs.map((r) => r.id === selected.id
        ? { ...r, matrix: { ...r.matrix, [masterId]: ACTIONS.reduce<Record<string, PermValue>>((a, ac) => { a[ac.key] = value; return a; }, {}) } }
        : r
      )
    );
  };

  const toggleActionColumn = (action: string, value: PermValue) => {
    if (selected.isAdmin) return;
    setRoles((rs) =>
      rs.map((r) => r.id === selected.id
        ? { ...r, matrix: MASTERS.reduce<Record<string, Record<string, PermValue>>>((acc, m) => {
            acc[m.id] = { ...r.matrix[m.id], [action]: value };
            return acc;
          }, {}) }
        : r
      )
    );
  };

  const updateExtras = (key: keyof ExtraFlags, value: boolean) => {
    if (selected.isAdmin) return;
    setRoles((rs) =>
      rs.map((r) => r.id === selected.id ? { ...r, extras: { ...r.extras, [key]: value } } : r)
    );
  };

  const addRole = (draft: { name: string; desc: string; tone: Tone; copyFrom?: string }) => {
    const base = draft.copyFrom ? roles.find((r) => r.id === draft.copyFrom) : null;
    const id = `role_${Date.now()}`;
    const role: Role = {
      id, name: draft.name, desc: draft.desc, tone: draft.tone, members: 0,
      matrix: base ? JSON.parse(JSON.stringify(base.matrix)) : emptyMatrix(),
      extras: base ? { ...base.extras } : { canInvite: false, canUseAI: false, canCustomDashboard: true, canCustomSidebar: true, canExport: false },
    };
    setRoles((rs) => [...rs, role]);
    setSelectedId(id);
  };

  const updateRoleMeta = (id: string, patch: Partial<Role>) => {
    setRoles((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const deleteRole = (id: string) => {
    const r = roles.find((x) => x.id === id);
    if (!r || r.isAdmin) return;
    setRoles((rs) => rs.filter((x) => x.id !== id));
    if (selectedId === id) setSelectedId(roles[0]?.id ?? "");
  };

  const editingRole = modal && typeof modal === "object" && modal.kind === "edit" ? roles.find((r) => r.id === modal.id) : null;
  const deletingRole = modal && typeof modal === "object" && modal.kind === "delete" ? roles.find((r) => r.id === modal.id) : null;

  return (
    <>
      <PageHeader
        breadcrumb="組織 / ロール・権限"
        title="ロール / 権限"
        desc="マスタ × 操作の組み合わせで権限を定義します。セルをクリックで 許可 → 不許可 → 条件付き を切り替え。"
        actions={<Button variant="primary" icon={<IconPlus className="w-4 h-4" />} onClick={() => setModal("new")}>ロールを追加</Button>}
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card className="xl:col-span-1" title="ロール一覧" desc={`${roles.length}件`}>
          <ul className="space-y-2">
            {roles.map((r) => {
              const active = r.id === selected.id;
              return (
                <li
                  key={r.id}
                  onClick={() => setSelectedId(r.id)}
                  className={`p-3 rounded-lg border cursor-pointer transition ${
                    active ? "border-brand-400 bg-brand-50/40" : "border-ink-200 hover:bg-ink-50/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <Badge tone={r.tone}>{r.name}</Badge>
                      {r.isAdmin && <TagChip tone="ink">組込</TagChip>}
                    </div>
                    <span className="text-xs text-ink-500 tabular-nums shrink-0">{r.members}名</span>
                  </div>
                  <div className="text-xs text-ink-500 mt-1.5">{r.desc}</div>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card className="xl:col-span-2" padded={false} title={
          <span className="inline-flex items-center gap-2">
            <Badge tone={selected.tone}>{selected.name}</Badge>
            <span className="text-ink-400 font-normal">の権限設定</span>
          </span> as unknown as string
        } desc={selected.desc} action={
          !selected.isAdmin ? (
            <div className="flex items-center gap-2">
              <Button size="sm" onClick={() => setModal({ kind: "edit", id: selected.id })}>編集</Button>
              <Button size="sm" variant="danger" onClick={() => setModal({ kind: "delete", id: selected.id })}>削除</Button>
            </div>
          ) : (
            <TagChip tone="brand">全権限</TagChip>
          )
        }>
          {selected.isAdmin && (
            <div className="mx-5 mb-4 p-3 rounded-lg bg-brand-50 border border-brand-200 text-xs text-brand-800">
              adminロールは全権限固定です。編集・削除はできません。
            </div>
          )}

          <div className="overflow-x-auto px-5 pb-5">
            <table className="w-full min-w-[620px] text-sm">
              <thead>
                <tr>
                  <th className="text-left text-xs font-medium text-ink-500 pb-2 pr-3">マスタ</th>
                  {ACTIONS.map((a) => (
                    <th key={a.key} className="text-center text-xs font-medium text-ink-500 pb-2 px-2">
                      <button
                        onClick={() => toggleActionColumn(a.key, true)}
                        disabled={selected.isAdmin}
                        className="hover:text-ink-800 disabled:cursor-not-allowed"
                        title={selected.isAdmin ? "" : `列を一括ON`}
                      >
                        {a.label}
                      </button>
                    </th>
                  ))}
                  <th className="text-center text-xs font-medium text-ink-500 pb-2 px-2">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {MASTERS.map((m) => {
                  const row = selected.matrix[m.id] ?? {};
                  const allOn = ACTIONS.every((a) => row[a.key] === true);
                  const allOff = ACTIONS.every((a) => row[a.key] === false);
                  return (
                    <tr key={m.id}>
                      <td className="py-3 pr-3">
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: toneHex(m.tone) }} />
                          <span className="font-medium text-ink-800">{m.name}</span>
                        </div>
                      </td>
                      {ACTIONS.map((a) => (
                        <td key={a.key} className="text-center py-3 px-2">
                          <button
                            onClick={() => updateMatrix(m.id, a.key)}
                            disabled={selected.isAdmin}
                            className="disabled:cursor-not-allowed"
                          >
                            <PermCell allow={row[a.key] ?? false} />
                          </button>
                        </td>
                      ))}
                      <td className="text-center py-3 px-2">
                        <div className="inline-flex rounded-md border border-ink-200 overflow-hidden text-[10px]">
                          <button
                            onClick={() => toggleMasterRow(m.id, true)}
                            disabled={selected.isAdmin || allOn}
                            className="px-2 py-1 hover:bg-brand-50 hover:text-brand-700 disabled:opacity-30 disabled:cursor-not-allowed"
                            title="全て許可"
                          >全ON</button>
                          <button
                            onClick={() => toggleMasterRow(m.id, false)}
                            disabled={selected.isAdmin || allOff}
                            className="px-2 py-1 border-l border-ink-200 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-30 disabled:cursor-not-allowed"
                            title="全て不許可"
                          >全OFF</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mx-5 mb-5 flex items-center justify-between text-[11px] text-ink-500">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5"><PermCell allow={true} size="sm" /> 許可</span>
              <span className="inline-flex items-center gap-1.5"><PermCell allow={"partial"} size="sm" /> 条件付き（担当のみ等）</span>
              <span className="inline-flex items-center gap-1.5"><PermCell allow={false} size="sm" /> 不許可</span>
            </div>
            <span className="text-ink-400">セルをクリックで切替</span>
          </div>

          <div className="border-t border-ink-100 px-5 py-5 bg-ink-50/40">
            <div className="text-xs font-semibold text-ink-700 mb-3">追加設定</div>
            <div className="space-y-3">
              {EXTRA_META.map((e) => {
                const disabled = selected.isAdmin || (e.adminOnly && !selected.isAdmin && false);
                return (
                  <label key={e.key} className={`flex items-start gap-3 p-2.5 rounded-lg ${disabled ? "opacity-60" : "hover:bg-white cursor-pointer"}`}>
                    <input
                      type="checkbox"
                      checked={Boolean(selected.extras[e.key])}
                      disabled={disabled}
                      onChange={(ev) => updateExtras(e.key, ev.target.checked)}
                      className="mt-0.5 rounded border-ink-300"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <div className="text-sm font-medium text-ink-800">{e.label}</div>
                        {e.adminOnly && <TagChip tone="ink">管理者向け</TagChip>}
                      </div>
                      <div className="text-xs text-ink-500 mt-0.5">{e.desc}</div>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </Card>
      </div>

      {modal === "new" && (
        <RoleFormModal
          mode="new"
          roles={roles}
          onClose={() => setModal(null)}
          onSubmit={(d) => { addRole(d); setModal(null); }}
        />
      )}
      {editingRole && (
        <RoleFormModal
          mode="edit"
          roles={roles}
          initial={editingRole}
          onClose={() => setModal(null)}
          onSubmit={(d) => { updateRoleMeta(editingRole.id, { name: d.name, desc: d.desc, tone: d.tone }); setModal(null); }}
        />
      )}
      {deletingRole && (
        <DeleteConfirmModal
          role={deletingRole}
          onClose={() => setModal(null)}
          onConfirm={() => { deleteRole(deletingRole.id); setModal(null); }}
        />
      )}
    </>
  );
}

// ============ Permission Cell ============

function PermCell({ allow, size = "md" }: { allow: PermValue; size?: "sm" | "md" }) {
  const s = size === "sm" ? "w-5 h-5" : "w-6 h-6";
  if (allow === true) {
    return (
      <span className={`inline-flex ${s} rounded-full bg-brand-100 text-brand-700 items-center justify-center`}>
        <svg className={size === "sm" ? "w-3 h-3" : "w-3.5 h-3.5"} fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </span>
    );
  }
  if (allow === "partial") {
    return <span className={`inline-flex ${s} rounded-full bg-amber-100 text-amber-700 items-center justify-center text-xs font-bold`}>△</span>;
  }
  return <span className={`inline-flex ${s} rounded-full bg-ink-100 text-ink-400 items-center justify-center`}>—</span>;
}

// ============ Tone → hex ============

function toneHex(tone: Tone) {
  return ({
    brand: "#16a97e", sky: "#0ea5e9", amber: "#f59e0b",
    violet: "#8b5cf6", rose: "#f43f5e", ink: "#64748b",
  } as Record<Tone, string>)[tone];
}

// ============ Role Form Modal (new / edit) ============

const TONE_OPTIONS: { tone: Tone; label: string }[] = [
  { tone: "brand", label: "緑" },
  { tone: "sky", label: "青" },
  { tone: "amber", label: "橙" },
  { tone: "violet", label: "紫" },
  { tone: "rose", label: "赤" },
  { tone: "ink", label: "灰" },
];

function RoleFormModal({ mode, roles, initial, onClose, onSubmit }: {
  mode: "new" | "edit";
  roles: Role[];
  initial?: Role;
  onClose: () => void;
  onSubmit: (d: { name: string; desc: string; tone: Tone; copyFrom?: string }) => void;
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [desc, setDesc] = useState(initial?.desc ?? "");
  const [tone, setTone] = useState<Tone>(initial?.tone ?? "brand");
  const [copyFrom, setCopyFrom] = useState<string>("");

  return (
    <ModalShell
      title={mode === "new" ? "ロールを追加" : "ロールを編集"}
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>キャンセル</Button>
          <Button
            variant="primary"
            disabled={!name.trim()}
            onClick={() => onSubmit({ name: name.trim(), desc: desc.trim(), tone, copyFrom: copyFrom || undefined })}
          >
            {mode === "new" ? "作成" : "更新"}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">ロール名 <span className="text-rose-500">*</span></label>
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="例：マネージャー"
            className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">説明</label>
          <textarea
            rows={2}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="このロールの責任範囲を記述..."
            className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 resize-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">色</label>
          <div className="flex gap-1.5">
            {TONE_OPTIONS.map((o) => (
              <button
                key={o.tone}
                onClick={() => setTone(o.tone)}
                className="w-8 h-8 rounded-lg transition"
                style={{
                  backgroundColor: toneHex(o.tone),
                  outline: tone === o.tone ? "2px solid #242b3a" : "none",
                  outlineOffset: "2px",
                }}
                aria-label={o.label}
              />
            ))}
          </div>
        </div>
        {mode === "new" && (
          <div>
            <label className="block text-xs font-medium text-ink-600 mb-1">権限を他ロールからコピー（任意）</label>
            <select
              value={copyFrom}
              onChange={(e) => setCopyFrom(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
            >
              <option value="">（コピーしない）</option>
              {roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
            <div className="text-[11px] text-ink-500 mt-1">選択すると、そのロールの権限マトリクスをコピーして開始できます。</div>
          </div>
        )}
      </div>
    </ModalShell>
  );
}

// ============ Delete Confirm ============

function DeleteConfirmModal({ role, onClose, onConfirm }: { role: Role; onClose: () => void; onConfirm: () => void }) {
  return (
    <ModalShell
      title="ロールを削除"
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>キャンセル</Button>
          <Button variant="danger" onClick={onConfirm}>削除する</Button>
        </>
      }
    >
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <Badge tone={role.tone}>{role.name}</Badge>
          <span className="text-sm text-ink-600">{role.desc}</span>
        </div>
        <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
          このロールが割り当てられている <span className="font-semibold">{role.members}名</span> のメンバーは「閲覧のみ」に自動変更されます。
        </div>
      </div>
    </ModalShell>
  );
}

// ============ Modal Shell ============

function ModalShell({ title, onClose, children, footer }: { title: string; onClose: () => void; children: React.ReactNode; footer?: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-900/50" onClick={onClose}>
      <div
        className="relative w-full max-w-md bg-white rounded-xl shadow-pop border border-ink-200 overflow-hidden max-h-[90vh] flex flex-col"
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
