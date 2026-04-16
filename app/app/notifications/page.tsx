import { PageHeader, Card, Badge, Button, TagChip, SegmentedTabs } from "@/components/ui";

const notifications = [
  { type: "mention", actor: "田中", text: "議事録で @佐々木 にメンション", detail: "合同会社XYZ / キックオフMTG", time: "12分前", read: false, tone: "sky" as const },
  { type: "approve", actor: "桑田", text: "勤怠の承認依頼", detail: "4月分の残業申請", time: "1時間前", read: false, tone: "amber" as const },
  { type: "ai", actor: "AI", text: "給与計算が完了しました", detail: "38名分 / 実行時間 3.2秒", time: "3時間前", read: false, tone: "violet" as const },
  { type: "import", actor: "system", text: "顧客管理へのインポートが完了", detail: "124件成功 / 2件失敗", time: "昨日 18:42", read: false, tone: "sky" as const },
  { type: "update", actor: "佐々木", text: "案件を更新", detail: "基幹システム刷新 Phase2", time: "昨日 15:20", read: true, tone: "brand" as const },
  { type: "vote", actor: "運営", text: "機能投票の候補が更新されました", detail: "今月の候補に「勤怠の位置情報」が追加", time: "2日前", read: true, tone: "ink" as const },
  { type: "release", actor: "運営", text: "新機能リリース", detail: "v1.23.0 — ダッシュボードウィジット拡張", time: "先週", read: true, tone: "ink" as const },
];

export default function NotificationsPage() {
  return (
    <>
      <PageHeader
        breadcrumb="マイダッシュボード / 通知"
        title="通知"
        desc="自分宛のメンション、承認依頼、AI処理完了など。"
        actions={
          <>
            <Button>すべて既読</Button>
            <Button variant="primary">通知設定</Button>
          </>
        }
      />

      <div className="mb-4">
        <SegmentedTabs options={["すべて", "未読 (4)", "メンション", "承認依頼"]} active="すべて" />
      </div>

      <Card padded={false}>
        <ul className="divide-y divide-ink-100">
          {notifications.map((n, i) => (
            <li key={i} className={`flex items-start gap-3 sm:gap-4 px-4 sm:px-5 py-4 hover:bg-ink-50/60 cursor-pointer ${!n.read ? "bg-sky-50/30" : ""}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${
                n.tone === "sky" ? "bg-sky-100 text-sky-700"
                : n.tone === "amber" ? "bg-amber-100 text-amber-700"
                : n.tone === "violet" ? "bg-violet-100 text-violet-700"
                : n.tone === "brand" ? "bg-brand-100 text-brand-700"
                : "bg-ink-100 text-ink-600"
              }`}>
                {n.actor.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start gap-2 flex-wrap">
                  <div className="text-sm text-ink-800">
                    <span className="font-medium">{n.actor}</span>
                    <span className="text-ink-600"> が {n.text}</span>
                  </div>
                  {!n.read && <span className="w-2 h-2 rounded-full bg-sky-500 mt-1.5 shrink-0" />}
                </div>
                <div className="text-xs text-ink-500 mt-1 truncate">{n.detail}</div>
                <div className="text-[11px] text-ink-400 mt-1">{n.time}</div>
              </div>
              {n.type === "approve" && (
                <div className="flex items-center gap-1 shrink-0">
                  <Button size="sm">後で</Button>
                  <Button size="sm" variant="primary">承認</Button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
