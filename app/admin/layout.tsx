import { AppShell, type ShellConfig } from "@/components/app-shell";

const P = {
  home: "M3 12l9-9 9 9M5 10v10h14V10",
  users: "M17 11a3 3 0 11-6 0 3 3 0 016 0zM7 15a3 3 0 100-6 3 3 0 000 6zM21 20v-1a4 4 0 00-3-3.9M3 20v-1a4 4 0 013-3.9M11 20v-1a4 4 0 014-4h0a4 4 0 014 4v1",
  shield: "M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z",
  layers: "M12 2l10 5-10 5-10-5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  sparkles: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2",
  menu: "M4 6h16M4 12h16M4 18h16",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  io: "M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3M7 14l5-5 5 5",
  receipt: "M6 2h12v20l-3-2-3 2-3-2-3 2V2zM9 8h6M9 12h6M9 16h4",
  vote: "M3 4h18v16H3zM7 11l3 3 7-7",
  log: "M4 4h16v16H4zM8 9h8M8 13h8M8 17h5",
};

const config: ShellConfig = {
  brandTag: "ADMIN CONSOLE",
  brandColor: "brand",
  search: "顧客・案件・メンバーを検索...",
  primary: { label: "新規作成" },
  user: { name: "桑田 天機", sub: "株式会社クワデン" },
  nav: [
    {
      title: "メイン",
      items: [{ href: "/admin", label: "ダッシュボード", iconPath: P.home, exact: true }],
    },
    {
      title: "組織",
      items: [
        { href: "/admin/members", label: "メンバー管理", iconPath: P.users },
        { href: "/admin/roles", label: "ロール / 権限", iconPath: P.shield },
      ],
    },
    {
      title: "構築",
      items: [
        { href: "/admin/masters", label: "マスタ管理", iconPath: P.layers },
        { href: "/admin/ai-builder", label: "AI機能ビルダー", iconPath: P.sparkles, badge: "β" },
        { href: "/admin/sidebar", label: "サイドバー設計", iconPath: P.menu },
      ],
    },
    {
      title: "運用",
      items: [
        { href: "/admin/io", label: "インポート / エクスポート", iconPath: P.io },
        { href: "/admin/billing", label: "使用量・請求", iconPath: P.receipt },
        { href: "/admin/votes", label: "投票（社内）", iconPath: P.vote },
        { href: "/admin/audit", label: "監査ログ", iconPath: P.log },
      ],
    },
  ],
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AppShell config={config}>{children}</AppShell>;
}
