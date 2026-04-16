"use client";

import { useMemo, useState } from "react";
import { PageHeader, KpiCard, Card, Badge, Button, SegmentedTabs, TagChip } from "@/components/ui";
import { IconPlus, IconSearch } from "@/components/icons";

type Role = "admin" | "営業" | "経理" | "閲覧のみ";
type MemberState = "有効" | "招待中" | "停止";

type Member = {
  id: string;
  name: string;
  email: string;
  role: Role;
  state: MemberState;
  joined: string;
  last: string;
};

type TabKey = "全て" | "有効" | "招待中" | "停止";

const ROLE_TONE: Record<Role, "brand" | "sky" | "amber" | "ink"> = {
  admin: "brand",
  "営業": "sky",
  "経理": "amber",
  "閲覧のみ": "ink",
};

const STATE_TONE: Record<MemberState, "brand" | "amber" | "rose"> = {
  "有効": "brand",
  "招待中": "amber",
  "停止": "rose",
};

const initialMembers: Member[] = [
  { id: "m1", name: "桑田 天機", email: "kuwada@example.com", role: "admin", state: "有効", joined: "2025-04-01", last: "2分前" },
  { id: "m2", name: "佐々木 健", email: "sasaki@example.com", role: "営業", state: "有効", joined: "2025-04-12", last: "5分前" },
  { id: "m3", name: "田中 美咲", email: "tanaka@example.com", role: "営業", state: "有効", joined: "2025-05-22", last: "1時間前" },
  { id: "m4", name: "山田 花子", email: "yamada@example.com", role: "経理", state: "有効", joined: "2025-06-10", last: "3時間前" },
  { id: "m5", name: "鈴木 一郎", email: "suzuki@example.com", role: "閲覧のみ", state: "有効", joined: "2025-08-01", last: "昨日" },
  { id: "m6", name: "山本 次郎", email: "yamamoto@example.com", role: "営業", state: "招待中", joined: "2026-04-10", last: "—" },
  { id: "m7", name: "高橋 真", email: "takahashi@example.com", role: "閲覧のみ", state: "停止", joined: "2024-11-05", last: "先月" },
];

const SEAT_LIMIT = 50;

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [tab, setTab] = useState<TabKey>("全て");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<Role | "">("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const [modal, setModal] = useState<null | "invite" | "csv" | { kind: "edit"; id: string }>(null);

  const active = members.filter((m) => m.state === "有効").length;
  const invited = members.filter((m) => m.state === "招待中").length;
  const stopped = members.filter((m) => m.state === "停止").length;

  const filtered = useMemo(() => {
    return members.filter((m) => {
      if (tab !== "全て" && m.state !== tab) return false;
      if (roleFilter && m.role !== roleFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        if (!m.name.toLowerCase().includes(q) && !m.email.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [members, tab, roleFilter, search]);

  const toggleSelect = (id: string) =>
    setSelected((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });

  const selectAll = () => {
    if (selected.size === filtered.length) setSelected(new Set());
    else setSelected(new Set(filtered.map((m) => m.id)));
  };

  const addMembers = (drafts: { name: string; email: string; role: Role }[]) => {
    const today = new Date().toISOString().slice(0, 10);
    const newMembers: Member[] = drafts.map((d, i) => ({
      id: `m_${Date.now()}_${i}`,
      name: d.name,
      email: d.email,
      role: d.role,
      state: "招待中",
      joined: today,
      last: "—",
    }));
    setMembers((ms) => [...ms, ...newMembers]);
  };

  const updateMember = (id: string, patch: Partial<Member>) => {
    setMembers((ms) => ms.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  };

  const deleteMember = (id: string) => {
    if (!confirm("このメンバーを削除しますか？（履歴は残ります）")) return;
    setMembers((ms) => ms.filter((m) => m.id !== id));
    setSelected((s) => { const n = new Set(s); n.delete(id); return n; });
  };

  const bulkSetState = (state: MemberState) => {
    setMembers((ms) => ms.map((m) => (selected.has(m.id) ? { ...m, state } : m)));
    setSelected(new Set());
  };

  const bulkDelete = () => {
    if (!confirm(`${selected.size}名のメンバーを削除しますか？`)) return;
    setMembers((ms) => ms.filter((m) => !selected.has(m.id)));
    setSelected(new Set());
  };

  const resendInvite = (id: string) => {
    alert("招待メールを再送しました（デモ動作）");
  };

  const editing = modal && typeof modal === "object" && modal.kind === "edit"
    ? members.find((m) => m.id === modal.id) : null;

  return (
    <>
      <PageHeader
        breadcrumb="組織 / メンバー管理"
        title="メンバー管理"
        desc="メンバーを招待し、ロールを割り当てます。アクティブ数が請求の基準です。"
        actions={
          <>
            <Button onClick={() => setModal("csv")}>CSVで一括招待</Button>
            <Button variant="primary" icon={<IconPlus className="w-4 h-4" />} onClick={() => setModal("invite")}>招待する</Button>
          </>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 mb-6">
        <KpiCard label="アクティブ" value={String(active)} tag="課金対象" tagTone="brand" />
        <KpiCard label="招待中" value={String(invited)} tag="未参加" tagTone="amber" />
        <KpiCard label="停止中" value={String(stopped)} tag="除外" tagTone="ink" />
        <KpiCard
          label="上限まで"
          value={String(Math.max(0, SEAT_LIMIT - active))}
          tag={`${SEAT_LIMIT}まで`}
          tagTone="sky"
          subValue={`あと${Math.max(0, SEAT_LIMIT - active)}名`}
        />
      </div>

      {selected.size > 0 && (
        <div className="mb-4 p-3 rounded-lg bg-ink-900 text-white flex items-center gap-3 flex-wrap">
          <span className="text-sm font-medium">{selected.size}名 選択中</span>
          <div className="flex items-center gap-1.5 flex-wrap ml-auto">
            <button onClick={() => bulkSetState("有効")} className="text-xs px-2.5 py-1.5 rounded bg-white/10 hover:bg-white/20">有効化</button>
            <button onClick={() => bulkSetState("停止")} className="text-xs px-2.5 py-1.5 rounded bg-white/10 hover:bg-white/20">停止</button>
            <button onClick={bulkDelete} className="text-xs px-2.5 py-1.5 rounded bg-rose-500 hover:bg-rose-600">削除</button>
            <button onClick={() => setSelected(new Set())} className="text-xs px-2.5 py-1.5 rounded hover:bg-white/10">解除</button>
          </div>
        </div>
      )}

      <Card padded={false} title="メンバー一覧" desc={`${filtered.length}名`} action={
        <SegmentedTabs options={["全て", "有効", "招待中", "停止"]} active={tab} onChange={(v) => setTab(v as TabKey)} />
      }>
        <div className="px-5 pb-3 flex items-center gap-2 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <IconSearch className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="名前・メールで検索..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-ink-50 border border-ink-200 text-sm outline-none focus:bg-white focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
            />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as Role | "")}
            className="px-3 py-2 rounded-lg bg-ink-50 border border-ink-200 text-sm outline-none focus:bg-white focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          >
            <option value="">ロール：すべて</option>
            <option value="admin">admin</option>
            <option value="営業">営業</option>
            <option value="経理">経理</option>
            <option value="閲覧のみ">閲覧のみ</option>
          </select>
        </div>
        <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm">
          <thead className="text-xs text-ink-500 bg-ink-50/70">
            <tr className="text-left">
              <th className="font-medium px-5 py-2.5">
                <input
                  type="checkbox"
                  checked={filtered.length > 0 && selected.size === filtered.length}
                  onChange={selectAll}
                  className="rounded border-ink-300"
                />
              </th>
              <th className="font-medium py-2.5">名前</th>
              <th className="font-medium px-3 py-2.5">メール</th>
              <th className="font-medium px-3 py-2.5">ロール</th>
              <th className="font-medium px-3 py-2.5">状態</th>
              <th className="font-medium px-3 py-2.5">参加日</th>
              <th className="font-medium px-3 py-2.5">最終</th>
              <th className="font-medium px-3 py-2.5"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {filtered.map((m) => (
              <tr
                key={m.id}
                onClick={() => setModal({ kind: "edit", id: m.id })}
                className="hover:bg-ink-50/60 cursor-pointer"
              >
                <td className="px-5 py-3" onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={selected.has(m.id)}
                    onChange={() => toggleSelect(m.id)}
                    className="rounded border-ink-300"
                  />
                </td>
                <td className="py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-white flex items-center justify-center text-xs font-semibold">
                      {m.name.charAt(0)}
                    </div>
                    <div className="font-medium text-ink-900">{m.name}</div>
                  </div>
                </td>
                <td className="px-3 py-3 text-ink-600 text-xs">{m.email}</td>
                <td className="px-3 py-3" onClick={(e) => e.stopPropagation()}>
                  <select
                    value={m.role}
                    onChange={(e) => updateMember(m.id, { role: e.target.value as Role })}
                    disabled={m.role === "admin" && members.filter((x) => x.role === "admin").length <= 1}
                    className="text-xs px-2 py-1 rounded border border-ink-200 bg-white outline-none focus:border-brand-400 disabled:opacity-50 disabled:cursor-not-allowed"
                    title={m.role === "admin" ? "最後のadminは変更できません" : ""}
                  >
                    {(["admin","営業","経理","閲覧のみ"] as Role[]).map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </td>
                <td className="px-3 py-3"><Badge tone={STATE_TONE[m.state]} dot>{m.state}</Badge></td>
                <td className="px-3 py-3 text-ink-500 text-xs tabular-nums">{m.joined}</td>
                <td className="px-3 py-3 text-ink-500 text-xs">{m.last}</td>
                <td className="px-3 py-3" onClick={(e) => e.stopPropagation()}>
                  <div className="relative">
                    <button
                      onClick={() => setMenuFor(menuFor === m.id ? null : m.id)}
                      className="p-1.5 rounded hover:bg-ink-100 text-ink-400 hover:text-ink-800"
                      aria-label="メニュー"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>
                    </button>
                    {menuFor === m.id && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setMenuFor(null)} />
                        <div className="absolute right-0 top-full z-20 mt-1 w-44 bg-white rounded-lg shadow-pop border border-ink-200 py-1 text-sm">
                          <button onClick={() => { setModal({ kind: "edit", id: m.id }); setMenuFor(null); }}
                            className="w-full text-left px-3 py-2 hover:bg-ink-50">編集</button>
                          {m.state === "招待中" && (
                            <button onClick={() => { resendInvite(m.id); setMenuFor(null); }}
                              className="w-full text-left px-3 py-2 hover:bg-ink-50">招待メール再送</button>
                          )}
                          {m.state === "有効" && (
                            <button onClick={() => { updateMember(m.id, { state: "停止" }); setMenuFor(null); }}
                              className="w-full text-left px-3 py-2 hover:bg-ink-50">停止</button>
                          )}
                          {m.state === "停止" && (
                            <button onClick={() => { updateMember(m.id, { state: "有効" }); setMenuFor(null); }}
                              className="w-full text-left px-3 py-2 hover:bg-ink-50">有効化</button>
                          )}
                          <div className="border-t border-ink-100 my-1" />
                          <button onClick={() => { deleteMember(m.id); setMenuFor(null); }}
                            className="w-full text-left px-3 py-2 text-rose-600 hover:bg-rose-50">削除</button>
                        </div>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="px-5 py-12 text-center text-sm text-ink-500">
                  該当するメンバーがいません
                </td>
              </tr>
            )}
          </tbody>
        </table></div>
      </Card>

      {modal === "invite" && (
        <InviteModal
          onClose={() => setModal(null)}
          onSubmit={(ds) => { addMembers(ds); setModal(null); }}
        />
      )}
      {modal === "csv" && (
        <CsvInviteModal
          onClose={() => setModal(null)}
          onSubmit={(ds) => { addMembers(ds); setModal(null); }}
        />
      )}
      {editing && (
        <EditMemberModal
          member={editing}
          onClose={() => setModal(null)}
          onSubmit={(patch) => { updateMember(editing.id, patch); setModal(null); }}
        />
      )}
    </>
  );
}

// ============ Invite Modal ============

type Invitee = { name: string; email: string; role: Role; error?: string };

function InviteModal({ onClose, onSubmit }: { onClose: () => void; onSubmit: (d: { name: string; email: string; role: Role }[]) => void }) {
  const [rows, setRows] = useState<Invitee[]>([{ name: "", email: "", role: "営業" }]);

  const update = (i: number, patch: Partial<Invitee>) =>
    setRows((rs) => rs.map((r, idx) => (idx === i ? { ...r, ...patch } : r)));

  const addRow = () => setRows((rs) => [...rs, { name: "", email: "", role: "営業" }]);
  const removeRow = (i: number) => setRows((rs) => rs.filter((_, idx) => idx !== i));

  const validate = (): Invitee[] => {
    return rows.map((r) => {
      if (!r.email.trim()) return { ...r, error: "メール必須" };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email)) return { ...r, error: "メール形式が不正" };
      return { ...r, error: undefined };
    });
  };

  const submit = () => {
    const v = validate();
    setRows(v);
    if (v.some((r) => r.error || !r.email.trim())) return;
    onSubmit(v.map((r) => ({ name: r.name.trim() || r.email.split("@")[0], email: r.email.trim(), role: r.role })));
  };

  return (
    <ModalShell title="メンバーを招待" onClose={onClose} size="lg" footer={
      <>
        <Button variant="ghost" size="sm" onClick={onClose}>キャンセル</Button>
        <Button variant="primary" onClick={submit}>{rows.length}名に招待メールを送る</Button>
      </>
    }>
      <div className="space-y-3">
        <div className="text-xs text-ink-500">
          招待メールが送信され、メンバーがアクセスすると「招待中」→「有効」に変わります。
        </div>
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-12 gap-2 items-start">
            <input
              placeholder="氏名（任意）"
              value={r.name}
              onChange={(e) => update(i, { name: e.target.value })}
              className="col-span-4 px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
            />
            <div className="col-span-5">
              <input
                placeholder="email@example.com"
                value={r.email}
                onChange={(e) => update(i, { email: e.target.value, error: undefined })}
                className={`w-full px-3 py-2 text-sm rounded-lg bg-white border outline-none ${
                  r.error ? "border-rose-400 ring-2 ring-rose-100" : "border-ink-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
                }`}
              />
              {r.error && <div className="text-[11px] text-rose-500 mt-1">{r.error}</div>}
            </div>
            <select
              value={r.role}
              onChange={(e) => update(i, { role: e.target.value as Role })}
              className="col-span-2 px-2 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
            >
              {(["admin","営業","経理","閲覧のみ"] as Role[]).map((role) => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
            <button
              onClick={() => removeRow(i)}
              disabled={rows.length === 1}
              className="col-span-1 p-2 rounded hover:bg-rose-50 text-ink-400 hover:text-rose-600 disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="削除"
            >
              <svg className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
        ))}
        <button onClick={addRow} className="text-sm text-brand-600 hover:underline inline-flex items-center gap-1">
          <IconPlus className="w-3.5 h-3.5" /> もう1人追加
        </button>
      </div>
    </ModalShell>
  );
}

// ============ CSV Invite Modal ============

function CsvInviteModal({ onClose, onSubmit }: { onClose: () => void; onSubmit: (d: { name: string; email: string; role: Role }[]) => void }) {
  const [text, setText] = useState("佐藤 次郎,sato@example.com,営業\n鈴木 花,suzuki-h@example.com,経理");

  const parsed = useMemo(() => {
    return text
      .split(/\n+/)
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line) => {
        const parts = line.split(",").map((p) => p.trim());
        const [name, email, rawRole] = parts;
        const validRoles: Role[] = ["admin", "営業", "経理", "閲覧のみ"];
        const role: Role = validRoles.includes(rawRole as Role) ? (rawRole as Role) : "閲覧のみ";
        const valid = email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        return { name: name ?? "", email: email ?? "", role, valid };
      });
  }, [text]);

  const validCount = parsed.filter((p) => p.valid).length;

  const submit = () => {
    const ds = parsed.filter((p) => p.valid).map((p) => ({
      name: p.name || p.email.split("@")[0],
      email: p.email,
      role: p.role,
    }));
    if (ds.length === 0) return;
    onSubmit(ds);
  };

  return (
    <ModalShell title="CSVで一括招待" onClose={onClose} size="lg" footer={
      <>
        <Button variant="ghost" size="sm" onClick={onClose}>キャンセル</Button>
        <Button variant="primary" disabled={validCount === 0} onClick={submit}>{validCount}名を招待</Button>
      </>
    }>
      <div className="space-y-4">
        <div className="p-3 rounded-lg bg-ink-50 border border-ink-200 text-xs text-ink-700">
          <div className="font-semibold mb-1">形式</div>
          <code className="font-mono text-[11px]">氏名,メールアドレス,ロール</code>
          <div className="text-[11px] text-ink-500 mt-1">ロールは admin / 営業 / 経理 / 閲覧のみ のいずれか。不正な場合は「閲覧のみ」になります。</div>
        </div>
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">CSVテキスト</label>
          <textarea
            rows={6}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 font-mono outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 resize-none"
          />
        </div>
        <div>
          <div className="text-[10px] font-semibold text-ink-500 tracking-wider mb-2">プレビュー ({validCount}/{parsed.length}件が有効)</div>
          <div className="max-h-48 overflow-y-auto rounded-lg border border-ink-200">
            <table className="w-full text-xs">
              <thead className="bg-ink-50 text-ink-500">
                <tr>
                  <th className="text-left px-3 py-2 font-medium">氏名</th>
                  <th className="text-left px-3 py-2 font-medium">メール</th>
                  <th className="text-left px-3 py-2 font-medium">ロール</th>
                  <th className="px-3 py-2 font-medium">判定</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {parsed.map((p, i) => (
                  <tr key={i} className={p.valid ? "" : "bg-rose-50/40"}>
                    <td className="px-3 py-2 text-ink-800">{p.name || <span className="text-ink-400">—</span>}</td>
                    <td className="px-3 py-2 text-ink-700">{p.email}</td>
                    <td className="px-3 py-2"><TagChip tone={ROLE_TONE[p.role]}>{p.role}</TagChip></td>
                    <td className="px-3 py-2 text-center">
                      {p.valid ? <span className="text-brand-600">✓</span> : <span className="text-rose-500">✗</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

// ============ Edit Member Modal ============

function EditMemberModal({ member, onClose, onSubmit }: { member: Member; onClose: () => void; onSubmit: (p: Partial<Member>) => void }) {
  const [name, setName] = useState(member.name);
  const [email, setEmail] = useState(member.email);
  const [role, setRole] = useState<Role>(member.role);

  return (
    <ModalShell title="メンバーを編集" onClose={onClose} footer={
      <>
        <Button variant="ghost" size="sm" onClick={onClose}>キャンセル</Button>
        <Button variant="primary" onClick={() => onSubmit({ name, email, role })}>更新</Button>
      </>
    }>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">氏名</label>
          <input value={name} onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100" />
        </div>
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">メール</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100" />
        </div>
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">ロール</label>
          <select value={role} onChange={(e) => setRole(e.target.value as Role)}
            className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100">
            {(["admin","営業","経理","閲覧のみ"] as Role[]).map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <div className="p-3 rounded-lg bg-ink-50 text-xs text-ink-600">
          参加日: <span className="tabular-nums font-medium">{member.joined}</span> ／ 最終アクセス: <span className="font-medium">{member.last}</span>
        </div>
      </div>
    </ModalShell>
  );
}

// ============ Modal Shell ============

function ModalShell({ title, onClose, children, footer, size = "md" }: { title: string; onClose: () => void; children: React.ReactNode; footer?: React.ReactNode; size?: "md" | "lg" }) {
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
