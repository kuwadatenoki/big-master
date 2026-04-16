import { PageHeader, KpiCard, Card, Badge, Button, SegmentedTabs } from "@/components/ui";

const tickets = [
  { id: "#1842", subject: "CSVインポートで一部文字化けする", tenant: "メイセイ工業", reporter: "総務 山田", priority: "高", pTone: "rose" as const, state: "対応中", sTone: "sky" as const, updated: "12分前" },
  { id: "#1841", subject: "顧客管理の一覧でソートが効かない", tenant: "株式会社クワデン", reporter: "桑田 天機", priority: "中", pTone: "amber" as const, state: "確認中", sTone: "amber" as const, updated: "1時間前" },
  { id: "#1840", subject: "AI機能ビルダーでエラーが頻発", tenant: "Baryon Labs", reporter: "技術 佐藤", priority: "高", pTone: "rose" as const, state: "対応中", sTone: "sky" as const, updated: "3時間前" },
  { id: "#1839", subject: "プラン変更したい", tenant: "合同会社ドット", reporter: "代表 鈴木", priority: "低", pTone: "ink" as const, state: "完了", sTone: "brand" as const, updated: "昨日" },
  { id: "#1838", subject: "ダッシュボードのウィジット追加方法", tenant: "株式会社ノース", reporter: "営業 田中", priority: "低", pTone: "ink" as const, state: "完了", sTone: "brand" as const, updated: "2日前" },
];

const auditLog = [
  { actor: "運営 太郎", action: "v1.24.0 を次のステージへ進めた", target: "releases/v1.24.0", time: "15:42" },
  { actor: "system", action: "機能投票の締切リマインドを送信", target: "all tenants", time: "14:00" },
  { actor: "運営 花子", action: "テナント「Baryon Labs」のAIレート制限を引き上げ", target: "tenants/baryon-labs", time: "13:18" },
  { actor: "運営 太郎", action: "Sandboxスクリプト「工数配分の最適化」を強制停止", target: "sandbox/scr-0421", time: "12:55" },
  { actor: "system", action: "滞納通知を2テナントへ送信", target: "billing", time: "09:00" },
  { actor: "運営 花子", action: "テナント「ソラリス法律事務所」をアクティブ化", target: "tenants/solaris", time: "昨日 18:22" },
];

export default function SupportPage() {
  return (
    <>
      <PageHeader
        breadcrumb="運営 / サポート・監査ログ"
        title="サポート・監査ログ"
        desc="問い合わせ対応と、全テナント横断の運営操作履歴。"
        actions={<Button variant="primary">新規チケット</Button>}
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
        <KpiCard label="未対応チケット" value="4" tag="要対応" tagTone="rose" />
        <KpiCard label="対応中" value="12" tag="進行中" tagTone="sky" />
        <KpiCard label="今月解決済み" value="86" tag="完了" tagTone="brand" delta="+18" deltaTone="up" />
        <KpiCard label="平均応答時間" value="2.4h" tag="SLA内" tagTone="ink" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card className="xl:col-span-2" padded={false} title="サポートチケット" action={
          <SegmentedTabs options={["全て", "未対応", "対応中", "完了"]} active="全て" />
        }>
          <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-sm">
            <thead className="text-xs text-ink-500 bg-ink-50/70">
              <tr className="text-left">
                <th className="font-medium px-5 py-2.5">ID</th>
                <th className="font-medium px-3 py-2.5">件名</th>
                <th className="font-medium px-3 py-2.5">テナント</th>
                <th className="font-medium px-3 py-2.5">優先度</th>
                <th className="font-medium px-3 py-2.5">状態</th>
                <th className="font-medium px-3 py-2.5">更新</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {tickets.map((t) => (
                <tr key={t.id} className="hover:bg-ink-50/60 cursor-pointer">
                  <td className="px-5 py-3 font-mono text-xs text-ink-500 tabular-nums">{t.id}</td>
                  <td className="px-3 py-3">
                    <div className="font-medium text-ink-900">{t.subject}</div>
                    <div className="text-[11px] text-ink-500 mt-0.5">{t.reporter}</div>
                  </td>
                  <td className="px-3 py-3 text-ink-600">{t.tenant}</td>
                  <td className="px-3 py-3"><Badge tone={t.pTone}>{t.priority}</Badge></td>
                  <td className="px-3 py-3"><Badge tone={t.sTone} dot>{t.state}</Badge></td>
                  <td className="px-3 py-3 text-xs text-ink-500">{t.updated}</td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </Card>

        <Card title="監査ログ（今日）" desc="運営側の操作履歴" action={<button className="text-xs text-brand-600 hover:underline">すべて</button>}>
          <ul className="space-y-4">
            {auditLog.map((l, i) => (
              <li key={i} className="flex gap-3">
                <div className="relative shrink-0 w-8">
                  <div className="w-2 h-2 rounded-full bg-brand-500 absolute top-1.5 left-3" />
                  {i < auditLog.length - 1 && <div className="w-px h-full bg-ink-200 absolute top-3 left-[15px]" />}
                </div>
                <div className="min-w-0 flex-1 pb-3">
                  <div className="text-sm text-ink-800">
                    <span className="font-medium">{l.actor}</span>
                    <span className="text-ink-600"> が {l.action}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <code className="text-[10px] bg-ink-100 text-ink-600 px-1 py-0.5 rounded">{l.target}</code>
                    <span className="text-[11px] text-ink-400">{l.time}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
