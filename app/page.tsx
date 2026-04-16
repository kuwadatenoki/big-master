import Link from "next/link";

const roles = [
  {
    href: "/superadmin",
    label: "運営（superadmin）",
    desc: "Bloxy運営者向け。全テナント管理、課金、機能投票、AI使用量監視。",
    color: "bg-rose-500",
    tag: "RUNNING",
  },
  {
    href: "/admin",
    label: "会社代表（admin）",
    desc: "テナント管理者向け。管理体系の発行、メンバー管理、AI機能ビルダー。",
    color: "bg-brand-500",
    tag: "準備中",
  },
  {
    href: "/app",
    label: "社員",
    desc: "利用者向け。自分のダッシュボード、各種管理の閲覧・編集、投票。",
    color: "bg-sky-500",
    tag: "準備中",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center">
          <span className="font-bold text-white text-lg">B</span>
        </div>
        <div>
          <div className="text-xl font-bold text-ink-900">Bloxy</div>
          <div className="text-xs text-ink-500">AI前提で進化する汎用基幹SaaS</div>
        </div>
      </div>

      <div className="w-full max-w-3xl">
        <div className="text-xs font-semibold text-ink-500 tracking-wider mb-3">
          ロールを選択
        </div>
        <div className="grid gap-3">
          {roles.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              className="group flex items-center gap-4 p-5 bg-white rounded-xl border border-ink-200 shadow-card hover:border-brand-400 hover:shadow-pop transition"
            >
              <div
                className={`${r.color} w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold shrink-0`}
              >
                {r.label.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <div className="font-semibold text-ink-900">{r.label}</div>
                  <span className="text-[10px] font-semibold text-ink-500 bg-ink-100 px-1.5 py-0.5 rounded">
                    {r.tag}
                  </span>
                </div>
                <div className="text-sm text-ink-500 mt-0.5">{r.desc}</div>
              </div>
              <div className="text-ink-300 group-hover:text-brand-500 transition">→</div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
