import { PageHeader, Card, Badge, Button, TagChip } from "@/components/ui";
import { IconPlus } from "@/components/icons";

const functions = [
  { name: "残業代の自動計算", trigger: "勤怠管理 更新時", state: "稼働中", tone: "brand" as const, runs: 412, last: "3分前" },
  { name: "案件完了時の請求書生成", trigger: "案件 ステータス変更", state: "稼働中", tone: "brand" as const, runs: 38, last: "2時間前" },
  { name: "月次売上集計", trigger: "cron (月初 9:00)", state: "稼働中", tone: "brand" as const, runs: 6, last: "12日前" },
  { name: "顧客ランク自動判定", trigger: "顧客管理 作成時", state: "稼働中", tone: "brand" as const, runs: 86, last: "1時間前" },
  { name: "旧フォーマット変換", trigger: "手動", state: "停止", tone: "ink" as const, runs: 0, last: "先週" },
];

export default function AiBuilderPage() {
  return (
    <>
      <PageHeader
        breadcrumb="構築 / AI機能ビルダー"
        title="AI機能ビルダー"
        desc="自然言語で指示するだけで、給与計算などの独自ロジックを追加できます。"
        actions={<Button variant="primary" icon={<IconPlus className="w-4 h-4" />}>新規機能を作成</Button>}
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card className="xl:col-span-2" title="新しい機能をAIに依頼" desc="チャットで要件を伝えると、AIがTypeScriptで関数を生成します">
          <div className="bg-ink-50 rounded-lg p-4 mb-4 space-y-4 max-h-80 overflow-y-auto">
            <Message role="user">
              全社員の今月の勤怠レコードから残業代を計算して、給与レコードに書き込みたい。残業単価は基本給の1.25倍で。
            </Message>
            <Message role="ai">
              承知しました。以下の仕様で関数を生成します：
              <ul className="list-disc list-inside mt-2 space-y-0.5 text-ink-700">
                <li>対象：勤怠管理レコード（当月分）</li>
                <li>計算：<code className="text-xs bg-white px-1 py-0.5 rounded">残業代 = 残業時間 × (基本給 / 160) × 1.25</code></li>
                <li>出力：給与計算レコードの「残業代」フィールドに書き込み</li>
                <li>トリガー：手動 or 月末 cron</li>
              </ul>
              <div className="mt-3">この内容で生成しますか？</div>
            </Message>
            <Message role="user">
              OK。月末23:00のcronで自動実行して。
            </Message>
            <Message role="ai">
              コード生成しました。テスト実行の準備ができています。
              <div className="mt-2 flex gap-2">
                <Button size="sm">コードを表示</Button>
                <Button size="sm" variant="primary">ドライラン</Button>
              </div>
            </Message>
          </div>

          <div className="relative">
            <textarea
              rows={3}
              placeholder="作りたい機能を自然言語で説明してください..."
              className="w-full px-4 py-3 pr-14 text-sm rounded-lg bg-white border border-ink-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none resize-none"
            />
            <button className="absolute right-3 bottom-3 w-9 h-9 rounded-lg bg-brand-600 hover:bg-brand-700 text-white flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 12l5 5L20 7"/></svg>
            </button>
          </div>
          <div className="text-[11px] text-ink-500 mt-2">※ 生成されたコードは Vercel Sandbox 内で実行され、自社データ以外には一切アクセスできません。</div>
        </Card>

        <Card title="ドライラン結果" desc="残業代の自動計算 / サンプル3件">
          <ul className="space-y-3">
            {[
              { name: "佐々木 健", base: 320000, ot: 18, expected: "¥45,000" },
              { name: "田中 美咲", base: 280000, ot: 6, expected: "¥13,125" },
              { name: "山田 花子", base: 380000, ot: 24, expected: "¥71,250" },
            ].map((r) => (
              <li key={r.name} className="p-3 rounded-lg bg-ink-50 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-ink-900">{r.name}</span>
                  <span className="tabular-nums font-semibold text-brand-700">{r.expected}</span>
                </div>
                <div className="text-[11px] text-ink-500 mt-0.5 tabular-nums">
                  基本 ¥{r.base.toLocaleString()} / 残業 {r.ot}h
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-4 p-3 rounded-lg bg-brand-50 border border-brand-200 text-xs text-brand-700">
            ✓ 3件すべて想定通りの結果です
          </div>
          <div className="flex items-center gap-2 mt-4">
            <Button size="sm">コード修正</Button>
            <Button size="sm" variant="primary">公開する</Button>
          </div>
        </Card>
      </div>

      <Card className="mt-6" padded={false} title="公開中の機能" desc="5件">
        <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-sm">
          <thead className="text-xs text-ink-500 bg-ink-50/70">
            <tr className="text-left">
              <th className="font-medium px-5 py-2.5">機能名</th>
              <th className="font-medium px-3 py-2.5">トリガー</th>
              <th className="font-medium px-3 py-2.5">状態</th>
              <th className="font-medium px-3 py-2.5 text-right">実行回数</th>
              <th className="font-medium px-3 py-2.5">最終実行</th>
              <th className="font-medium px-3 py-2.5"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {functions.map((f) => (
              <tr key={f.name} className="hover:bg-ink-50/60 cursor-pointer">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-ink-900">{f.name}</span>
                    <TagChip tone="violet">AI生成</TagChip>
                  </div>
                </td>
                <td className="px-3 py-3"><code className="text-xs bg-ink-100 text-ink-700 px-1.5 py-0.5 rounded">{f.trigger}</code></td>
                <td className="px-3 py-3"><Badge tone={f.tone} dot>{f.state}</Badge></td>
                <td className="px-3 py-3 text-right tabular-nums text-ink-700">{f.runs.toLocaleString()}</td>
                <td className="px-3 py-3 text-xs text-ink-500">{f.last}</td>
                <td className="px-3 py-3 text-right"><button className="text-xs text-brand-600 hover:underline">編集</button></td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </Card>
    </>
  );
}

function Message({ role, children }: { role: "user" | "ai"; children: React.ReactNode }) {
  if (role === "user") {
    return (
      <div className="flex gap-3 justify-end">
        <div className="max-w-[80%] bg-brand-600 text-white rounded-2xl rounded-br-sm px-4 py-2.5 text-sm">{children}</div>
        <div className="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center text-white text-xs font-semibold shrink-0">桑</div>
      </div>
    );
  }
  return (
    <div className="flex gap-3">
      <div className="w-8 h-8 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center text-xs font-semibold shrink-0">AI</div>
      <div className="max-w-[80%] bg-white text-ink-800 rounded-2xl rounded-bl-sm px-4 py-2.5 text-sm border border-ink-200">{children}</div>
    </div>
  );
}
