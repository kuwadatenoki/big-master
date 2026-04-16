"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHeader, KpiCard, Card, Badge, Button, TagChip } from "@/components/ui";
import { IconPlus } from "@/components/icons";

// ============ Widget types ============

type Tone = "brand" | "sky" | "amber" | "rose" | "violet" | "ink";
type CustomKind = "number" | "progress" | "list" | "mini";

type Widget = {
  id: string;
  kind:
    | "kpi-customers" | "kpi-projects" | "kpi-storage" | "kpi-members"
    | "masters"
    | "revenue-chart"
    | "activity"
    | "recent-projects"
    | "quick-form"
    | "custom";
  colSpan: 1 | 2 | 3 | 4;
  custom?: {
    title: string;
    desc?: string;
    kind: CustomKind;
    value?: string;
    tag?: string;
    tagTone?: Tone;
    delta?: string;
    deltaTone?: "up" | "down" | "warn";
    subValue?: string;
    percent?: number;
    items?: string[];
    miniBars?: number[];
  };
};

const initialWidgets: Widget[] = [
  { id: "w1", kind: "kpi-customers", colSpan: 1 },
  { id: "w2", kind: "kpi-projects", colSpan: 1 },
  { id: "w3", kind: "kpi-storage", colSpan: 1 },
  { id: "w4", kind: "kpi-members", colSpan: 1 },
  { id: "w5", kind: "masters", colSpan: 4 },
  { id: "w6", kind: "revenue-chart", colSpan: 2 },
  { id: "w7", kind: "activity", colSpan: 2 },
  { id: "w8", kind: "recent-projects", colSpan: 3 },
  { id: "w9", kind: "quick-form", colSpan: 1 },
];

const COL_SPAN: Record<Widget["colSpan"], string> = {
  1: "xl:col-span-1",
  2: "xl:col-span-2",
  3: "xl:col-span-3",
  4: "xl:col-span-4",
};

// ============ Page ============

export default function AdminDashboard() {
  const [widgets, setWidgets] = useState<Widget[]>(initialWidgets);
  const [editMode, setEditMode] = useState(false);
  const [modal, setModal] = useState<null | "add">(null);

  const moveWidget = (id: string, dir: -1 | 1) => {
    const i = widgets.findIndex((w) => w.id === id);
    if (i < 0) return;
    const j = i + dir;
    if (j < 0 || j >= widgets.length) return;
    const next = [...widgets];
    [next[i], next[j]] = [next[j], next[i]];
    setWidgets(next);
  };

  const deleteWidget = (id: string) => {
    setWidgets((ws) => ws.filter((w) => w.id !== id));
  };

  const addWidget = (prompt: string) => {
    const w = generateWidget(prompt);
    setWidgets((ws) => [...ws, w]);
    setModal(null);
  };

  return (
    <>
      <PageHeader
        breadcrumb="ホーム / ダッシュボード"
        title="ダッシュボード"
        desc="自分用にウィジットを配置できます。並び替え・削除はいつでも可能です。"
        actions={
          <>
            <Button
              icon={
                editMode ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path strokeLinecap="round" strokeLinejoin="round" d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>
                )
              }
              onClick={() => setEditMode(!editMode)}
            >
              {editMode ? "設定を終える" : "ウィジット設定"}
            </Button>
            <Button variant="primary" icon={<IconPlus className="w-4 h-4" />} onClick={() => setModal("add")}>
              ウィジットを追加
            </Button>
          </>
        }
      />

      {editMode && (
        <div className="mb-4 p-3 rounded-lg bg-brand-50 border border-brand-200 flex items-center gap-3 text-sm text-brand-800">
          <span className="text-lg">🎛</span>
          <div className="flex-1">
            <span className="font-medium">ウィジット設定モード</span>
            <span className="ml-2 text-brand-600 text-xs">↑↓ボタンで並べ替え、×ボタンで削除できます</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {widgets.map((w, i) => (
          <WidgetFrame
            key={w.id}
            widget={w}
            editMode={editMode}
            isFirst={i === 0}
            isLast={i === widgets.length - 1}
            onMoveUp={() => moveWidget(w.id, -1)}
            onMoveDown={() => moveWidget(w.id, 1)}
            onDelete={() => deleteWidget(w.id)}
          />
        ))}

        {editMode && (
          <button
            onClick={() => setModal("add")}
            className="xl:col-span-4 h-24 rounded-xl border-2 border-dashed border-ink-200 text-ink-400 hover:border-brand-400 hover:text-brand-600 flex items-center justify-center gap-2 text-sm"
          >
            <IconPlus className="w-4 h-4" />
            AIでウィジットを追加
          </button>
        )}
      </div>

      {modal === "add" && (
        <AddWidgetModal onClose={() => setModal(null)} onSubmit={addWidget} />
      )}
    </>
  );
}

// ============ Widget Frame ============

function WidgetFrame({
  widget, editMode, isFirst, isLast, onMoveUp, onMoveDown, onDelete,
}: {
  widget: Widget; editMode: boolean;
  isFirst: boolean; isLast: boolean;
  onMoveUp: () => void; onMoveDown: () => void; onDelete: () => void;
}) {
  return (
    <div className={`relative ${COL_SPAN[widget.colSpan]}`}>
      {editMode && (
        <div className="absolute -top-2 -right-2 z-10 flex items-center gap-1 bg-white rounded-lg shadow-pop border border-ink-200 p-1">
          <button onClick={onMoveUp} disabled={isFirst}
            className="p-1 rounded hover:bg-ink-100 text-ink-500 disabled:opacity-30" aria-label="前へ">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <button onClick={onMoveDown} disabled={isLast}
            className="p-1 rounded hover:bg-ink-100 text-ink-500 disabled:opacity-30" aria-label="次へ">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" d="M9 5l7 7-7 7"/></svg>
          </button>
          <div className="w-px h-4 bg-ink-200" />
          <button onClick={onDelete}
            className="p-1 rounded hover:bg-rose-50 text-ink-400 hover:text-rose-600" aria-label="削除">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
      )}
      <div className={editMode ? "ring-2 ring-brand-300 ring-offset-2 rounded-xl" : ""}>
        {renderWidget(widget)}
      </div>
    </div>
  );
}

// ============ Widget renderers ============

function renderWidget(w: Widget) {
  switch (w.kind) {
    case "kpi-customers": return <KpiCustomers />;
    case "kpi-projects":  return <KpiProjects />;
    case "kpi-storage":   return <KpiStorage />;
    case "kpi-members":   return <KpiMembers />;
    case "masters":       return <MastersWidget />;
    case "revenue-chart": return <RevenueChart />;
    case "activity":      return <ActivityWidget />;
    case "recent-projects": return <RecentProjects />;
    case "quick-form":    return <QuickForm />;
    case "custom":        return <CustomWidget w={w} />;
  }
}

// ---- Built-in widgets ----

function KpiCustomers() {
  return (
    <KpiCard label="顧客数" value="1,284" tag="顧客管理" tagTone="brand" delta="+12.4%" deltaTone="up">
      <MiniBars bars={[{ h: 40, c: "bg-brand-100" }, { h: 55, c: "bg-brand-100" }, { h: 48, c: "bg-brand-200" }, { h: 70, c: "bg-brand-200" }, { h: 65, c: "bg-brand-300" }, { h: 85, c: "bg-brand-400" }, { h: 95, c: "bg-brand-500" }]} />
    </KpiCard>
  );
}

function KpiProjects() {
  return (
    <KpiCard label="進行中案件" value="46" tag="案件管理" tagTone="sky" delta="-3 件" deltaTone="down">
      <div className="mt-3 text-xs text-ink-500">
        納期超過 <span className="font-semibold text-rose-500">2件</span> / 今週締切{" "}
        <span className="font-semibold text-amber-600">7件</span>
      </div>
    </KpiCard>
  );
}

function KpiStorage() {
  return (
    <KpiCard label="ストレージ使用量" value="3.2 GB" tag="請求対象" tagTone="ink" subValue="/ 10 GB">
      <div className="mt-3 h-1.5 bg-ink-100 rounded-full overflow-hidden">
        <div className="h-full bg-brand-500 rounded-full" style={{ width: "32%" }} />
      </div>
    </KpiCard>
  );
}

function KpiMembers() {
  return (
    <KpiCard label="アクティブ人数" value="38" tag="メンバー" tagTone="violet" subValue="/ 50">
      <div className="mt-3 flex -space-x-2">
        {["桑","佐","田","山"].map((n, i) => (
          <div key={i} className={`w-6 h-6 rounded-full border-2 border-white text-[10px] text-white flex items-center justify-center font-semibold ${
            ["bg-brand-500","bg-sky-500","bg-amber-500","bg-violet-500"][i]
          }`}>{n}</div>
        ))}
        <div className="w-6 h-6 rounded-full bg-ink-200 border-2 border-white text-[10px] text-ink-700 flex items-center justify-center font-semibold">+34</div>
      </div>
    </KpiCard>
  );
}

function MastersWidget() {
  return (
    <Card padded={false} title="発行済みマスタ" desc="自社で発行した「○○管理」一覧。新規発行でBloxyを自社仕様に育てられます。" action={
      <Link href="/admin/masters" className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white">
        <IconPlus className="w-3.5 h-3.5" />
        マスタを発行
      </Link>
    }>
      <ul className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 px-5 pb-5">
        {[
          { name: "顧客管理", parent: null, records: 1284, tone: "brand" as const },
          { name: "案件", parent: "顧客管理", records: 342, tone: "sky" as const },
          { name: "議事録", parent: "案件", records: 1842, tone: "amber" as const },
          { name: "勤怠管理", parent: null, records: 8410, tone: "violet" as const },
          { name: "給与計算", parent: null, records: 418, tone: "rose" as const },
          { name: "タスク", parent: "案件", records: 602, tone: "ink" as const },
        ].map((m) => (
          <Link key={m.name} href="/admin/masters" className="p-3 rounded-lg border border-ink-200 hover:border-brand-400 hover:bg-brand-50/30 transition">
            <div className="flex items-center gap-2">
              <Badge tone={m.tone} dot>{m.name}</Badge>
            </div>
            {m.parent && <div className="mt-1.5"><TagChip tone="ink">{m.parent}の配下</TagChip></div>}
            <div className="text-[11px] text-ink-500 mt-1.5 tabular-nums">{m.records.toLocaleString()} 件</div>
          </Link>
        ))}
      </ul>
    </Card>
  );
}

function RevenueChart() {
  return (
    <Card title="月次売上推移" desc="案件管理 → 契約金額フィールドから自動集計" action={
      <div className="flex items-center gap-3 text-xs">
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-brand-500" />今年</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-ink-300" />昨年</div>
      </div>
    }>
      <svg viewBox="0 0 600 200" className="w-full h-44">
        <defs>
          <linearGradient id="a1" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#16a97e" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#16a97e" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g stroke="#eceef3" strokeWidth="1">
          <line x1="0" y1="40" x2="600" y2="40" />
          <line x1="0" y1="90" x2="600" y2="90" />
          <line x1="0" y1="140" x2="600" y2="140" />
        </g>
        <path d="M0,150 C60,140 90,130 120,120 S200,80 260,90 S360,60 420,50 S520,30 600,40 L600,200 L0,200 Z" fill="url(#a1)" />
        <path d="M0,150 C60,140 90,130 120,120 S200,80 260,90 S360,60 420,50 S520,30 600,40" fill="none" stroke="#16a97e" strokeWidth="2.5" />
        <path d="M0,170 C60,165 90,160 120,155 S200,140 260,145 S360,120 420,115 S520,100 600,95" fill="none" stroke="#b2bac9" strokeWidth="2" strokeDasharray="4 4" />
        <g fontSize="10" fill="#8691a5">
          {["4月","5月","6月","7月","8月","9月","10月"].map((m,i) => <text key={m} x={i*100} y="195">{m}</text>)}
        </g>
      </svg>
    </Card>
  );
}

function ActivityWidget() {
  return (
    <Card title="アクティビティ" action={<button className="text-xs text-brand-600 hover:underline">すべて</button>}>
      <ul className="space-y-4">
        {[
          { who: "佐", text: <><span className="font-medium">佐々木</span> が<span className="text-brand-700">株式会社ABC</span>の案件を更新</>, time: "12分前", bg: "bg-brand-100 text-brand-700" },
          { who: "田", text: <><span className="font-medium">田中</span> が新規顧客「合同会社XYZ」を追加</>, time: "1時間前", bg: "bg-sky-100 text-sky-700" },
          { who: "AI", text: <><span className="font-medium">給与計算</span> が正常に完了（38名分）</>, time: "3時間前", bg: "bg-amber-100 text-amber-700" },
          { who: "IO", text: <>顧客管理へCSVインポート <span className="text-ink-500">(124件 / 2件失敗)</span></>, time: "昨日 18:42", bg: "bg-violet-100 text-violet-700" },
        ].map((a, i) => (
          <li key={i} className="flex gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${a.bg}`}>{a.who}</div>
            <div className="min-w-0">
              <div className="text-sm text-ink-800">{a.text}</div>
              <div className="text-xs text-ink-500 mt-0.5">{a.time}</div>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function RecentProjects() {
  return (
    <Card padded={false} title="最近の案件" desc="案件管理 — 直近更新順" action={
      <div className="flex items-center gap-2">
        <Button size="sm">エクスポート</Button>
        <Button size="sm">インポート</Button>
      </div>
    }>
      <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-sm">
        <thead className="text-xs text-ink-500 bg-ink-50/70">
          <tr className="text-left">
            <th className="font-medium px-5 py-2.5">案件名</th>
            <th className="font-medium px-3 py-2.5">顧客</th>
            <th className="font-medium px-3 py-2.5">担当</th>
            <th className="font-medium px-3 py-2.5">ステータス</th>
            <th className="font-medium px-3 py-2.5 text-right">金額</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100">
          {[
            { title: "基幹システム刷新 Phase2", customer: "株式会社ABC", owner: "佐々木", state: "進行中", tone: "brand" as const, amount: "¥4,200,000" },
            { title: "WEB制作リニューアル", customer: "合同会社XYZ", owner: "田中", state: "提案中", tone: "amber" as const, amount: "¥1,680,000" },
            { title: "運用保守（2026年度）", customer: "株式会社ABC", owner: "山田", state: "契約済", tone: "sky" as const, amount: "¥960,000" },
            { title: "ロゴデザイン", customer: "個人事業主D", owner: "桑田", state: "完了", tone: "ink" as const, amount: "¥220,000" },
          ].map((r) => (
            <tr key={r.title} className="hover:bg-ink-50/60 cursor-pointer">
              <td className="px-5 py-3 font-medium text-ink-900">{r.title}</td>
              <td className="px-3 py-3 text-ink-600">{r.customer}</td>
              <td className="px-3 py-3 text-ink-600">{r.owner}</td>
              <td className="px-3 py-3"><Badge tone={r.tone} dot>{r.state}</Badge></td>
              <td className="px-3 py-3 text-right tabular-nums">{r.amount}</td>
            </tr>
          ))}
        </tbody>
      </table></div>
    </Card>
  );
}

function QuickForm() {
  return (
    <Card title="クイック登録" desc="案件管理">
      <form className="space-y-3.5">
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">案件名 <span className="text-rose-500">*</span></label>
          <input type="text" placeholder="例：基幹システム刷新 Phase2" className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none" />
        </div>
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">顧客</label>
          <div className="relative">
            <select className="w-full appearance-none px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 pr-8">
              <option>株式会社ABC</option>
              <option>合同会社XYZ</option>
            </select>
            <svg className="w-4 h-4 absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" d="M6 9l6 6 6-6"/></svg>
          </div>
        </div>
        <div className="flex items-center justify-end gap-2 pt-1">
          <Button variant="ghost" size="sm">キャンセル</Button>
          <button type="submit" className="text-sm px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white font-medium shadow-sm">登録する</button>
        </div>
      </form>
    </Card>
  );
}

// ---- Custom (AI-generated) widget ----

function CustomWidget({ w }: { w: Widget }) {
  const c = w.custom;
  if (!c) return null;

  switch (c.kind) {
    case "number":
      return (
        <KpiCard
          label={c.title}
          tag={c.tag ?? "AI生成"}
          tagTone={c.tagTone ?? "violet"}
          value={c.value ?? "—"}
          subValue={c.subValue}
          delta={c.delta}
          deltaTone={c.deltaTone}
        >
          {c.desc && <div className="mt-3 text-xs text-ink-500">{c.desc}</div>}
        </KpiCard>
      );
    case "progress": {
      const pct = c.percent ?? 0;
      return (
        <div className="bg-white rounded-xl border border-ink-200/80 shadow-card p-5">
          <div className="flex items-center justify-between">
            <div className="text-xs font-medium text-ink-500">{c.title}</div>
            <TagChip tone={c.tagTone ?? "violet"}>{c.tag ?? "AI生成"}</TagChip>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <div className="text-2xl font-bold text-ink-900 tabular-nums">{pct}%</div>
            {c.subValue && <div className="text-xs text-ink-500">{c.subValue}</div>}
          </div>
          <div className="mt-3 h-1.5 bg-ink-100 rounded-full overflow-hidden">
            <div className="h-full bg-brand-500 rounded-full" style={{ width: `${pct}%` }} />
          </div>
          {c.desc && <div className="mt-2 text-[11px] text-ink-500">{c.desc}</div>}
        </div>
      );
    }
    case "list":
      return (
        <Card title={c.title} desc={c.desc} action={<TagChip tone={c.tagTone ?? "violet"}>{c.tag ?? "AI生成"}</TagChip>}>
          <ul className="space-y-2.5">
            {(c.items ?? []).map((item, i) => (
              <li key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-ink-50/60">
                <div className="w-6 h-6 rounded-md bg-ink-100 text-ink-600 flex items-center justify-center text-[10px] font-bold tabular-nums">{i + 1}</div>
                <div className="text-sm text-ink-800 flex-1 truncate">{item}</div>
              </li>
            ))}
          </ul>
        </Card>
      );
    case "mini":
      return (
        <KpiCard label={c.title} tag={c.tag ?? "AI生成"} tagTone={c.tagTone ?? "violet"} value={c.value ?? "—"}>
          <MiniBars bars={(c.miniBars ?? [30, 50, 45, 70, 60, 85, 95]).map((h, i, arr) => ({
            h,
            c: i === arr.length - 1 ? "bg-brand-500" : i === arr.length - 2 ? "bg-brand-400" : i === arr.length - 3 ? "bg-brand-300" : "bg-brand-200",
          }))} />
        </KpiCard>
      );
  }
}

function MiniBars({ bars }: { bars: { h: number; c: string }[] }) {
  return (
    <div className="mt-3 h-8 flex items-end gap-0.5">
      {bars.map((b, i) => (
        <div key={i} className={`flex-1 rounded-sm ${b.c}`} style={{ height: `${b.h}%` }} />
      ))}
    </div>
  );
}

// ============ AI Widget generator (simulation) ============

function generateWidget(prompt: string): Widget {
  const p = prompt.toLowerCase();
  const id = `w_${Date.now()}`;

  // Progress / rate
  if (/率|進捗|達成|達成率|割合/.test(prompt)) {
    return {
      id, kind: "custom", colSpan: 1,
      custom: {
        title: prompt.length > 20 ? prompt.slice(0, 20) + "…" : prompt,
        kind: "progress",
        percent: 68,
        subValue: "目標達成度",
        desc: "AI生成 / 目標値との比較",
        tag: "AI生成", tagTone: "violet",
      },
    };
  }

  // List
  if (/一覧|リスト|トップ|ランキング|未対応|期限/.test(prompt)) {
    const items = /タスク/.test(prompt)
      ? ["見積書作成 — 今日17:00", "議事録まとめ送付 — 今日18:00", "勤怠承認依頼 — 明日", "名刺データ入力 — 今週中"]
      : /顧客/.test(prompt)
      ? ["株式会社ABC — Sランク", "合同会社XYZ — Aランク", "メイセイ工業 — Sランク", "株式会社ノース — Aランク"]
      : /案件/.test(prompt)
      ? ["基幹システム刷新 Phase2 — 進行中", "WEB制作リニューアル — 提案中", "運用保守（2026年度）— 契約済"]
      : ["サンプル項目1", "サンプル項目2", "サンプル項目3"];
    return {
      id, kind: "custom", colSpan: 2,
      custom: {
        title: prompt.length > 24 ? prompt.slice(0, 24) + "…" : prompt,
        kind: "list",
        items,
        desc: "AI生成 / 条件に一致するレコード",
        tag: "AI生成", tagTone: "violet",
      },
    };
  }

  // Trend / chart-like mini
  if (/推移|トレンド|過去|月次|週次/.test(prompt)) {
    return {
      id, kind: "custom", colSpan: 1,
      custom: {
        title: prompt.length > 20 ? prompt.slice(0, 20) + "…" : prompt,
        kind: "mini",
        value: "128",
        tag: "AI生成", tagTone: "violet",
        miniBars: [42, 55, 48, 68, 72, 85, 95],
      },
    };
  }

  // Default: number KPI
  const inferredValue =
    /売上|金額|合計/.test(prompt) ? "¥1.28M"
    : /時間|工数/.test(prompt) ? "128h"
    : /人数|社員|メンバー/.test(prompt) ? "38"
    : "128";
  const inferredTag =
    /顧客/.test(prompt) ? "顧客管理"
    : /案件/.test(prompt) ? "案件管理"
    : /勤怠|出勤/.test(prompt) ? "勤怠管理"
    : /給与/.test(prompt) ? "給与計算"
    : "AI生成";
  return {
    id, kind: "custom", colSpan: 1,
    custom: {
      title: prompt.length > 18 ? prompt.slice(0, 18) + "…" : prompt,
      kind: "number",
      value: inferredValue,
      tag: inferredTag,
      tagTone: "violet",
      delta: "+8.2%", deltaTone: "up",
    },
  };
}

// ============ Add Widget Modal ============

function AddWidgetModal({ onClose, onSubmit }: { onClose: () => void; onSubmit: (prompt: string) => void }) {
  const [prompt, setPrompt] = useState("");
  const [generating, setGenerating] = useState(false);
  const preview = prompt.trim() ? generateWidget(prompt.trim()) : null;

  const examples = [
    "今月の新規顧客数",
    "案件の進捗率",
    "未対応タスク一覧",
    "月次売上の推移",
    "重要顧客トップ10",
  ];

  const submit = () => {
    if (!prompt.trim()) return;
    setGenerating(true);
    setTimeout(() => {
      onSubmit(prompt.trim());
      setGenerating(false);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-900/50" onClick={onClose}>
      <div className="relative w-full max-w-xl bg-white rounded-xl shadow-pop border border-ink-200 overflow-hidden max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-3 border-b border-ink-100">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-violet-100 text-violet-700 flex items-center justify-center text-sm font-bold">✨</span>
            <div>
              <div className="text-base font-semibold text-ink-900">ウィジットをAIに作らせる</div>
              <div className="text-[11px] text-ink-500">欲しいウィジットを日本語で伝えるだけ</div>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded hover:bg-ink-100 text-ink-400 hover:text-ink-800" aria-label="閉じる">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          <div>
            <label className="block text-xs font-medium text-ink-600 mb-1">指示</label>
            <textarea
              autoFocus
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="例：進行中案件の一覧を納期が近い順に表示して"
              className="w-full px-3 py-2 text-sm rounded-lg bg-white border border-ink-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 resize-none"
            />
          </div>
          <div>
            <div className="text-[10px] font-semibold text-ink-500 tracking-wider mb-1.5">例</div>
            <div className="flex flex-wrap gap-1.5">
              {examples.map((e) => (
                <button
                  key={e}
                  onClick={() => setPrompt(e)}
                  className="text-xs px-2.5 py-1 rounded-full border border-ink-200 text-ink-600 hover:border-brand-400 hover:bg-brand-50/50"
                >
                  {e}
                </button>
              ))}
            </div>
          </div>
          {preview && (
            <div>
              <div className="text-[10px] font-semibold text-ink-500 tracking-wider mb-1.5">プレビュー</div>
              <div className="p-3 rounded-lg border border-dashed border-ink-300 bg-ink-50/40">
                {renderWidget(preview)}
              </div>
            </div>
          )}
        </div>
        <div className="flex items-center justify-end gap-2 px-5 py-3 border-t border-ink-100 bg-ink-50/50">
          <Button variant="ghost" size="sm" onClick={onClose}>キャンセル</Button>
          <Button variant="primary" disabled={!prompt.trim() || generating} onClick={submit}>
            {generating ? "生成中..." : "ダッシュボードに追加"}
          </Button>
        </div>
      </div>
    </div>
  );
}
