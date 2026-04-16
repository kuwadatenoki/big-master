import { AppShell, type ShellConfig } from "@/components/app-shell";

const P = {
  home: "M3 12l9-9 9 9M5 10v10h14V10",
  building: "M4 3h16v18H4zM9 8h2M9 12h2M9 16h2M13 8h2M13 12h2M13 16h2",
  receipt: "M6 2h12v20l-3-2-3 2-3-2-3 2V2zM9 8h6M9 12h6M9 16h4",
  vote: "M3 4h18v16H3zM7 11l3 3 7-7",
  rocket: "M5 15l-2 6 6-2M14 6l4 4M10 14l5-5 3-3 3 3-3 3-5 5-3-3z",
  bolt: "M13 2L3 14h7l-1 8 10-12h-7l1-8z",
  shield: "M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z",
  lifebuoy:
    "M12 3a9 9 0 110 18 9 9 0 010-18zm0 6a3 3 0 100 6 3 3 0 000-6zM5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4",
  activity: "M3 12h4l3-8 4 16 3-8h4",
};

const config: ShellConfig = {
  brandTag: "RUNNING CONSOLE",
  brandColor: "rose",
  search: "テナント・機能・ログを検索...",
  primary: { label: "機能を公開" },
  user: { name: "運営 太郎", sub: "Bloxy Inc." },
  nav: [
    {
      title: "メイン",
      items: [{ href: "/superadmin", label: "運営ダッシュボード", iconPath: P.home, exact: true }],
    },
    {
      title: "運用",
      items: [
        { href: "/superadmin/tenants", label: "テナント管理", iconPath: P.building },
        { href: "/superadmin/billing", label: "請求・課金", iconPath: P.receipt },
        { href: "/superadmin/votes", label: "機能投票管理", iconPath: P.vote, badge: "12" },
        { href: "/superadmin/releases", label: "機能リリース管理", iconPath: P.rocket },
      ],
    },
    {
      title: "インフラ",
      items: [
        { href: "/superadmin/ai", label: "AI使用量モニタ", iconPath: P.bolt },
        { href: "/superadmin/sandbox", label: "Sandbox監査", iconPath: P.shield },
        { href: "/superadmin/support", label: "サポート / 監査ログ", iconPath: P.lifebuoy },
        { href: "/superadmin/health", label: "システムヘルス", iconPath: P.activity },
      ],
    },
  ],
};

export default function SuperadminLayout({ children }: { children: React.ReactNode }) {
  return <AppShell config={config}>{children}</AppShell>;
}
