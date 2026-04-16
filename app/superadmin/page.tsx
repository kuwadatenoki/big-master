import { IconPlus } from "@/components/icons";

export default function SuperadminDashboard() {
  return (
    <>
      <PageHeader />
      <KpiGrid />
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-6">
        <MrrChart />
        <VoteRanking />
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <RecentTenants />
        <HealthStatus />
      </div>
    </>
  );
}

function PageHeader() {
  return (
    <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
      <div>
        <div className="text-xs text-ink-500 mb-1">ホーム / 運営ダッシュボード</div>
        <h1 className="text-2xl font-bold text-ink-900">運営ダッシュボード</h1>
        <p className="text-sm text-ink-500 mt-1">
          全テナントの状況・課金・AIコスト・投票の進行をひと目で把握。
        </p>
      </div>
      <div className="flex items-center gap-2">
        <div className="inline-flex rounded-lg border border-ink-200 bg-white p-0.5 text-sm">
          <button className="px-3 py-1.5 rounded-md text-ink-500 hover:text-ink-800">今日</button>
          <button className="px-3 py-1.5 rounded-md bg-ink-100 text-ink-800 font-medium">今月</button>
          <button className="px-3 py-1.5 rounded-md text-ink-500 hover:text-ink-800">四半期</button>
          <button className="px-3 py-1.5 rounded-md text-ink-500 hover:text-ink-800">年次</button>
        </div>
        <button className="inline-flex items-center gap-1.5 bg-white border border-ink-200 hover:border-ink-300 text-ink-700 text-sm font-medium px-3 py-2 rounded-lg">
          <IconPlus className="w-4 h-4" />
          ウィジットを追加
        </button>
      </div>
    </div>
  );
}

function KpiGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
      <KpiCard label="アクティブテナント" tag="全体" tagColor="brand" value="128" delta="+6社" deltaTone="up">
        <MiniBars />
      </KpiCard>
      <KpiCard label="MRR（月次経常収益）" tag="請求" tagColor="sky" value="¥3.42M" delta="+8.4%" deltaTone="up">
        <div className="mt-3 text-xs text-ink-500">
          新規 <span className="font-semibold text-brand-600">¥420K</span> / 解約{" "}
          <span className="font-semibold text-rose-500">¥80K</span>
        </div>
      </KpiCard>
      <KpiCard label="総ストレージ" tag="使用量" tagColor="ink" value="412 GB" subValue="/ 推定容量 2 TB">
        <div className="mt-3 h-1.5 bg-ink-100 rounded-full overflow-hidden">
          <div className="h-full bg-brand-500 rounded-full" style={{ width: "20%" }} />
        </div>
      </KpiCard>
      <KpiCard label="AIコスト（当月）" tag="AI Gateway" tagColor="violet" value="$842" delta="+22%" deltaTone="warn">
        <div className="mt-3 text-xs text-ink-500">
          呼出 <span className="font-semibold text-ink-800 tabular-nums">128,402</span> 回 / 異常
          <span className="font-semibold text-rose-500 ml-1">1件</span>
        </div>
      </KpiCard>
    </div>
  );
}

function KpiCard({
  label,
  tag,
  tagColor,
  value,
  subValue,
  delta,
  deltaTone,
  children,
}: {
  label: string;
  tag: string;
  tagColor: "brand" | "sky" | "ink" | "violet";
  value: string;
  subValue?: string;
  delta?: string;
  deltaTone?: "up" | "down" | "warn";
  children?: React.ReactNode;
}) {
  const tagBg = {
    brand: "text-brand-700 bg-brand-50",
    sky: "text-sky-700 bg-sky-50",
    ink: "text-ink-600 bg-ink-100",
    violet: "text-violet-700 bg-violet-50",
  }[tagColor];
  const deltaCls =
    deltaTone === "up"
      ? "text-brand-600"
      : deltaTone === "down"
      ? "text-rose-500"
      : "text-amber-600";
  return (
    <div className="bg-white rounded-xl border border-ink-200/80 shadow-card p-5">
      <div className="flex items-center justify-between">
        <div className="text-xs font-medium text-ink-500">{label}</div>
        <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${tagBg}`}>{tag}</span>
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <div className="text-2xl font-bold text-ink-900 tabular-nums">{value}</div>
        {subValue && <div className="text-xs text-ink-500">{subValue}</div>}
        {delta && <div className={`text-xs font-medium ${deltaCls}`}>{delta}</div>}
      </div>
      {children}
    </div>
  );
}

function MiniBars() {
  const bars = [
    { h: 40, c: "bg-brand-100" },
    { h: 55, c: "bg-brand-100" },
    { h: 48, c: "bg-brand-200" },
    { h: 70, c: "bg-brand-200" },
    { h: 65, c: "bg-brand-300" },
    { h: 85, c: "bg-brand-400" },
    { h: 95, c: "bg-brand-500" },
  ];
  return (
    <div className="mt-3 h-8 flex items-end gap-0.5">
      {bars.map((b, i) => (
        <div key={i} className={`flex-1 rounded-sm ${b.c}`} style={{ height: `${b.h}%` }} />
      ))}
    </div>
  );
}

function MrrChart() {
  return (
    <div className="xl:col-span-2 bg-white rounded-xl border border-ink-200/80 shadow-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-sm font-semibold text-ink-900">MRR推移</div>
          <div className="text-xs text-ink-500 mt-0.5">全テナントの月次経常収益（実績）</div>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-500" />
            今年
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-ink-300" />
            昨年
          </div>
        </div>
      </div>
      <svg viewBox="0 0 600 200" className="w-full h-44">
        <defs>
          <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#16a97e" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#16a97e" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g stroke="#eceef3" strokeWidth="1">
          <line x1="0" y1="40" x2="600" y2="40" />
          <line x1="0" y1="90" x2="600" y2="90" />
          <line x1="0" y1="140" x2="600" y2="140" />
        </g>
        <path
          d="M0,150 C60,140 90,130 120,120 S200,80 260,90 S360,60 420,50 S520,30 600,40 L600,200 L0,200 Z"
          fill="url(#g1)"
        />
        <path
          d="M0,150 C60,140 90,130 120,120 S200,80 260,90 S360,60 420,50 S520,30 600,40"
          fill="none"
          stroke="#16a97e"
          strokeWidth="2.5"
        />
        <path
          d="M0,170 C60,165 90,160 120,155 S200,140 260,145 S360,120 420,115 S520,100 600,95"
          fill="none"
          stroke="#b2bac9"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <g fontSize="10" fill="#8691a5">
          <text x="0" y="195">4月</text>
          <text x="100" y="195">5月</text>
          <text x="200" y="195">6月</text>
          <text x="300" y="195">7月</text>
          <text x="400" y="195">8月</text>
          <text x="500" y="195">9月</text>
          <text x="575" y="195">10月</text>
        </g>
      </svg>
    </div>
  );
}

function VoteRanking() {
  const items = [
    { rank: 1, title: "勤怠の打刻に位置情報", votes: 342, status: "実装予定", tone: "brand" as const },
    { rank: 2, title: "Slack通知連携", votes: 298, status: "検討中", tone: "amber" as const },
    { rank: 3, title: "ガントチャート表示", votes: 211, status: "検討中", tone: "amber" as const },
    { rank: 4, title: "モバイルアプリ", votes: 184, status: "長期", tone: "ink" as const },
    { rank: 5, title: "Excelテンプレ出力", votes: 156, status: "実現困難", tone: "rose" as const },
  ];
  const toneCls = {
    brand: "text-brand-700 bg-brand-50",
    amber: "text-amber-700 bg-amber-50",
    ink: "text-ink-600 bg-ink-100",
    rose: "text-rose-700 bg-rose-50",
  };
  return (
    <div className="bg-white rounded-xl border border-ink-200/80 shadow-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-sm font-semibold text-ink-900">今月の投票ランキング</div>
          <div className="text-xs text-ink-500 mt-0.5">残り 8日 / 合計 1,842 票</div>
        </div>
        <button className="text-xs text-brand-600 hover:underline">詳細</button>
      </div>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item.rank} className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-md bg-ink-100 text-ink-600 flex items-center justify-center text-xs font-bold tabular-nums">
              {item.rank}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm text-ink-800 truncate">{item.title}</div>
              <div className="text-[11px] text-ink-500 tabular-nums">{item.votes} 票</div>
            </div>
            <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${toneCls[item.tone]}`}>
              {item.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RecentTenants() {
  const rows = [
    { name: "株式会社クワデン", plan: "Standard", users: 38, storage: "3.2 GB", state: "アクティブ", tone: "brand" as const },
    { name: "メイセイ工業", plan: "Standard", users: 112, storage: "18.4 GB", state: "アクティブ", tone: "brand" as const },
    { name: "合同会社ドット", plan: "Free", users: 3, storage: "42 MB", state: "トライアル", tone: "amber" as const },
    { name: "株式会社ノース", plan: "Standard", users: 21, storage: "1.1 GB", state: "アクティブ", tone: "brand" as const },
    { name: "ソラリス法律事務所", plan: "Free", users: 2, storage: "88 MB", state: "滞納", tone: "rose" as const },
  ];
  const toneCls = {
    brand: "text-brand-700 bg-brand-50",
    amber: "text-amber-700 bg-amber-50",
    rose: "text-rose-700 bg-rose-50",
  };
  const toneDot = {
    brand: "bg-brand-500",
    amber: "bg-amber-500",
    rose: "bg-rose-500",
  };
  return (
    <div className="xl:col-span-2 bg-white rounded-xl border border-ink-200/80 shadow-card">
      <div className="flex items-center justify-between p-5 pb-3">
        <div>
          <div className="text-sm font-semibold text-ink-900">テナント</div>
          <div className="text-xs text-ink-500 mt-0.5">直近更新順 / 上位5件</div>
        </div>
        <button className="text-xs text-brand-600 hover:underline">すべて表示</button>
      </div>
      <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-sm">
        <thead className="text-xs text-ink-500 bg-ink-50/70">
          <tr className="text-left">
            <th className="font-medium px-5 py-2.5">会社名</th>
            <th className="font-medium px-3 py-2.5">プラン</th>
            <th className="font-medium px-3 py-2.5 text-right">ユーザー</th>
            <th className="font-medium px-3 py-2.5 text-right">ストレージ</th>
            <th className="font-medium px-3 py-2.5">状態</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100">
          {rows.map((r) => (
            <tr key={r.name} className="hover:bg-ink-50/60 cursor-pointer">
              <td className="px-5 py-3 font-medium text-ink-900">{r.name}</td>
              <td className="px-3 py-3 text-ink-600">{r.plan}</td>
              <td className="px-3 py-3 text-right tabular-nums text-ink-700">{r.users}</td>
              <td className="px-3 py-3 text-right tabular-nums text-ink-700">{r.storage}</td>
              <td className="px-3 py-3">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full ${toneCls[r.tone]}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${toneDot[r.tone]}`} />
                  {r.state}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table></div>
    </div>
  );
}

function HealthStatus() {
  const items = [
    { label: "Next.js (Vercel)", state: "ok", note: "p95 182ms" },
    { label: "Postgres (Neon)", state: "ok", note: "p95 12ms" },
    { label: "AI Gateway", state: "warn", note: "レート制限 1件" },
    { label: "Sandbox", state: "ok", note: "実行 142件/日" },
    { label: "Blob Storage", state: "ok", note: "412 GB" },
  ];
  const dot = { ok: "bg-brand-500", warn: "bg-amber-500", ng: "bg-rose-500" };
  const label = { ok: "正常", warn: "注意", ng: "障害" };
  const tone = {
    ok: "text-brand-700 bg-brand-50",
    warn: "text-amber-700 bg-amber-50",
    ng: "text-rose-700 bg-rose-50",
  };
  return (
    <div className="bg-white rounded-xl border border-ink-200/80 shadow-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-sm font-semibold text-ink-900">システムヘルス</div>
          <div className="text-xs text-ink-500 mt-0.5">直近5分の平均</div>
        </div>
        <button className="text-xs text-brand-600 hover:underline">詳細</button>
      </div>
      <ul className="space-y-3">
        {items.map((it) => (
          <li key={it.label} className="flex items-center gap-3">
            <span className={`w-2 h-2 rounded-full ${dot[it.state as keyof typeof dot]}`} />
            <div className="min-w-0 flex-1">
              <div className="text-sm text-ink-800 truncate">{it.label}</div>
              <div className="text-[11px] text-ink-500">{it.note}</div>
            </div>
            <span
              className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                tone[it.state as keyof typeof tone]
              }`}
            >
              {label[it.state as keyof typeof label]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
