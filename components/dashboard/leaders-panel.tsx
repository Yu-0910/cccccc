'use client'

import type React from "react"
import type { LeadersConfig, LeaderRow } from "@/lib/npb-dashboard-types"
import { teamColors } from "@/lib/npb-dashboard-types"
import { jp } from "@/lib/jp"

type LeadersPanelProps = {
  config: LeadersConfig
}

const text = {
  subtitle: `${jp(0x4e3b, 0x8981)}${jp(0x6307, 0x6a19)} TOP3 ${jp(0x3068)}${jp(0x6ce8, 0x76ee)}${jp(0x6307, 0x6a19)} 1${jp(0x4f4d)}`,
  top3Badge: "TOP3",
  firstBadge: `1${jp(0x4f4d)}`,
}

export function LeadersPanel({ config }: LeadersPanelProps) {
  const { title, subtitle, top3Metrics, miniMetrics, leaders } = config

  return (
    <div className="flex h-full flex-col gap-10 max-xl:gap-8 max-lg:gap-6">
      <header className="space-y-3">
        <div className="flex items-center gap-4">
          <span className="h-[4px] w-12 bg-[#ffff44]" aria-hidden />
          <h2 className="text-3xl font-black uppercase tracking-[0.12em] text-white max-md:text-2xl">
            {title}
          </h2>
        </div>
        <p className="text-sm uppercase tracking-[0.3em] text-[#bdbdbd] max-md:text-xs">{subtitle ?? text.subtitle}</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-3 max-xl:grid-cols-2 max-md:grid-cols-1">
        {top3Metrics.map(metric => (
          <Top3Card key={metric} metric={metric} rows={leaders[metric] ?? []} />
        ))}
      </div>

      <div className="grid grid-cols-4 gap-4 max-xl:grid-cols-3 max-lg:grid-cols-2 max-sm:grid-cols-1">
        {miniMetrics.map(metric => {
          const rows = leaders[metric] ?? []
          if (rows.length === 0) return null
          return <MiniCard key={metric} metric={metric} row={rows[0]} />
        })}
      </div>
    </div>
  )
}

type Top3CardProps = {
  metric: string
  rows: LeaderRow[]
}

function Top3Card({ metric, rows }: Top3CardProps) {
  if (!rows?.length) return null

  return (
    <article className="flex flex-col gap-4 border border-[#555] bg-black/60 p-5 text-white shadow-[0_20px_40px_rgba(0,0,0,0.35)]">
      <header className="flex items-center justify-between border-b border-[#333] pb-3">
        <span className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center bg-[#ffff44] px-3 py-1 text-sm font-black uppercase tracking-[0.24em] text-black font-bebas">
            {text.top3Badge}
          </span>
          <span className="text-lg font-black text-[#ffff44]">{metric}</span>
        </span>
      </header>
      <div className="space-y-3">
        {rows.slice(0, 3).map(row => (
          <LeaderRowItem key={row.rank} row={row} />
        ))}
      </div>
    </article>
  )
}

type LeaderRowItemProps = {
  row: LeaderRow
}

function LeaderRowItem({ row }: LeaderRowItemProps) {
  const color = teamColors[row.team] ?? "#777"
  return (
    <div className="relative flex items-center gap-4 border border-[#333] bg-[#101010] px-4 py-3 text-base font-bold shadow-[0_12px_24px_rgba(0,0,0,0.2)]">
      <span className="absolute inset-y-0 left-0 w-[6px]" style={{ backgroundColor: color }} aria-hidden />
      <span className="font-bebas text-2xl text-[#ffff44]">{row.rank}</span>
      <div className="flex flex-1 flex-col gap-1">
        <span className="leading-none">{row.name}</span>
        <span className="text-xs uppercase tracking-[0.28em] text-[#bdbdbd]">
          {row.teamName} / {row.team}
        </span>
      </div>
      <span className="font-bebas text-3xl tracking-wide text-white font-tabular">{row.value}</span>
    </div>
  )
}

type MiniCardProps = {
  metric: string
  row: LeaderRow
}

function MiniCard({ metric, row }: MiniCardProps) {
  const color = teamColors[row.team] ?? "#777"
  return (
    <article className="flex flex-col gap-3 border border-[#444] bg-[#0d0d0d]/90 px-4 py-4 shadow-[0_16px_32px_rgba(0,0,0,0.28)]">
      <header className="flex items-center justify-between border-b border-[#222] pb-2">
        <span className="inline-flex items-center gap-2">
          <span className="bg-[#ffff44] px-2 py-1 text-xs font-black uppercase tracking-[0.24em] text-black font-bebas">
            {text.firstBadge}
          </span>
          <span className="text-sm font-black text-[#ffff44]">{metric}</span>
        </span>
      </header>
      <div className="flex items-center justify-between gap-3">
        <div className="relative flex flex-1 items-center gap-3">
          <span className="absolute inset-y-0 left-0 w-[6px]" style={{ backgroundColor: color }} aria-hidden />
          <span className="pl-3 text-sm font-semibold text-white">{row.name}</span>
          <span className="text-xs uppercase tracking-[0.28em] text-[#bdbdbd]">
            {row.teamName} / {row.team}
          </span>
        </div>
        <span className="font-bebas text-2xl tracking-wide text-white font-tabular">{row.value}</span>
      </div>
    </article>
  )
}



