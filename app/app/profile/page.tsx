import { PageHeader, Card, Badge, Button } from "@/components/ui";

export default function ProfilePage() {
  return (
    <>
      <PageHeader
        breadcrumb="その他 / プロフィール"
        title="プロフィール / 設定"
        desc="自分の基本情報と通知・表示設定を管理します。"
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-1">
          <Card>
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 text-white flex items-center justify-center text-3xl font-bold">
                佐
              </div>
              <div className="mt-4 text-lg font-semibold text-ink-900">佐々木 健</div>
              <div className="text-sm text-ink-500">sasaki@example.com</div>
              <div className="flex items-center gap-2 mt-3">
                <Badge tone="sky">営業</Badge>
                <Badge tone="brand" dot>有効</Badge>
              </div>
              <Button size="sm">写真を変更</Button>
            </div>
            <dl className="mt-6 pt-6 border-t border-ink-100 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-ink-500">会社</dt>
                <dd className="font-medium text-ink-900">株式会社クワデン</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-ink-500">参加日</dt>
                <dd className="tabular-nums text-ink-700">2025-04-12</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-ink-500">言語</dt>
                <dd className="text-ink-700">日本語</dd>
              </div>
            </dl>
          </Card>
        </div>

        <div className="xl:col-span-2 space-y-5">
          <Card title="基本情報" action={<Button size="sm">編集</Button>}>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
              {[
                ["氏名", "佐々木 健"],
                ["氏名（カナ）", "ササキ タケシ"],
                ["メール", "sasaki@example.com"],
                ["電話", "090-xxxx-xxxx"],
                ["社内ID", "EMP-00024"],
                ["所属", "営業部"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs text-ink-500">{k}</dt>
                  <dd className="mt-1 text-ink-900 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card title="通知設定">
            {[
              { key: "mention", label: "自分へのメンション", desc: "議事録やコメントでメンションされた時", on: true },
              { key: "approve", label: "承認依頼", desc: "承認が必要になった時", on: true },
              { key: "ai", label: "AI処理完了", desc: "自分が実行したAI機能が完了した時", on: true },
              { key: "io", label: "インポート/エクスポート完了", desc: "大量データ処理の完了通知", on: true },
              { key: "vote", label: "投票リマインド", desc: "月末の投票締切のリマインド", on: false },
              { key: "digest", label: "週次ダイジェスト", desc: "月曜朝に先週のサマリーを送信", on: false },
            ].map((n) => (
              <div key={n.key} className="flex items-start justify-between gap-4 py-3 border-b last:border-0 border-ink-100">
                <div>
                  <div className="text-sm font-medium text-ink-900">{n.label}</div>
                  <div className="text-xs text-ink-500 mt-0.5">{n.desc}</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
                  <input type="checkbox" defaultChecked={n.on} className="sr-only peer" />
                  <div className="w-9 h-5 bg-ink-200 rounded-full peer-checked:bg-sky-500 transition-colors">
                    <div className="w-4 h-4 bg-white rounded-full shadow translate-x-0.5 translate-y-0.5 peer-checked:translate-x-[18px] transition-transform" />
                  </div>
                </label>
              </div>
            ))}
          </Card>

          <Card title="セキュリティ">
            <div className="space-y-3">
              <div className="flex items-center justify-between py-3 border-b border-ink-100">
                <div>
                  <div className="text-sm font-medium text-ink-900">パスワード</div>
                  <div className="text-xs text-ink-500 mt-0.5">最終変更 6ヶ月前</div>
                </div>
                <Button size="sm">変更</Button>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-ink-100">
                <div>
                  <div className="text-sm font-medium text-ink-900">2段階認証</div>
                  <div className="text-xs text-ink-500 mt-0.5">SMSまたは認証アプリで保護</div>
                </div>
                <Badge tone="ink">未設定</Badge>
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <div className="text-sm font-medium text-ink-900">ログインセッション</div>
                  <div className="text-xs text-ink-500 mt-0.5">2台のデバイスからログイン中</div>
                </div>
                <Button size="sm">管理</Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
