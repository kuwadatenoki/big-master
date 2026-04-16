import { AppShell, type ShellConfig } from "@/components/app-shell";

const P = {
  home: "M3 12l9-9 9 9M5 10v10h14V10",
  customers: "M17 11a3 3 0 11-6 0 3 3 0 016 0zM7 15a3 3 0 100-6 3 3 0 000 6zM21 20v-1a4 4 0 00-3-3.9M3 20v-1a4 4 0 013-3.9M11 20v-1a4 4 0 014-4h0a4 4 0 014 4v1",
  folder: "M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z",
  clock: "M12 6v6l4 2M12 22a10 10 0 110-20 10 10 0 010 20z",
  check: "M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11",
  bell: "M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2a2 2 0 01-.6 1.4L4 17h5m6 0a3 3 0 11-6 0",
  io: "M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3M7 14l5-5 5 5",
  vote: "M3 4h18v16H3zM7 11l3 3 7-7",
  menu: "M4 6h16M4 12h16M4 18h16",
  user: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21v-2a4 4 0 014-4h8a4 4 0 014 4v2",
};

const config: ShellConfig = {
  brandTag: "MY WORKSPACE",
  brandColor: "sky",
  search: "検索...",
  primary: { label: "新規作成" },
  user: { name: "佐々木 健", sub: "株式会社クワデン / 営業" },
  nav: [
    {
      title: "メイン",
      items: [
        { href: "/app", label: "マイダッシュボード", iconPath: P.home, exact: true },
        { href: "/app/notifications", label: "通知", iconPath: P.bell, badge: "4" },
      ],
    },
    {
      title: "管理",
      items: [
        { href: "/app/customers", label: "顧客管理", iconPath: P.customers },
        { href: "/app/projects", label: "案件管理", iconPath: P.folder },
        { href: "/app/attendance", label: "勤怠管理", iconPath: P.clock },
        { href: "/app/tasks", label: "タスク", iconPath: P.check },
      ],
    },
    {
      title: "その他",
      items: [
        { href: "/app/io", label: "インポート / エクスポート", iconPath: P.io },
        { href: "/app/votes", label: "機能要望・投票", iconPath: P.vote },
        { href: "/app/sidebar", label: "サイドバーをカスタム", iconPath: P.menu },
        { href: "/app/profile", label: "プロフィール", iconPath: P.user },
      ],
    },
  ],
};

export default function EmployeeLayout({ children }: { children: React.ReactNode }) {
  return <AppShell config={config}>{children}</AppShell>;
}
