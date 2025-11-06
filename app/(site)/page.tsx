"use client"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-neutral-900 text-red-500">
      <div className="container mx-auto px-4 py-8 space-y-6">
        <h1 className="text-3xl font-black text-red-500">Short-Stop</h1>
        <p className="text-sm text-red-500">トップページを一時的に簡易表示にしています。</p>
        <div className="grid gap-3 md:grid-cols-2">
          <a
            href="/ranking/avg"
            className="border border-red-500 p-4 text-red-500 hover:bg-red-500 hover:text-black transition-colors"
          >
            打率ランキングを見る
          </a>
          <a
            href="/ranking/era"
            className="border border-red-500 p-4 text-red-500 hover:bg-red-500 hover:text-black transition-colors"
          >
            防御率ランキングを見る
          </a>
        </div>
      </div>
    </div>
  )
}
