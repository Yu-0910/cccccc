'use client'

import clsx from "clsx"
import type { StandingsConfig, StandingRow } from "@/lib/npb-dashboard-types"
import { teamColors } from "@/lib/npb-dashboard-types"
import { jp } from "@/lib/jp"

type StandingsPanelProps = {
  config: StandingsConfig
}

const label = {
  rank: jp(0x9806, 0x4f4d),
  team: jp(0x30c1, 0x30fc, 0x30e0),
  win: jp(0x52dd),
  lose: jp(0x6557),
  winPct: `${jp(0x52dd)}${jp(0x7387)}`,
  runs: jp(0x5f97, 0x70b9),
  avg: `${jp(0x6253)}${jp(0x7387)}`,
  hr: `${jp(0x672c)}${jp(0x5869)}${jp(0x6253)}`,
  obp: `${jp(0x51fa)}${jp(0x5869)}${jp(0x7387)}`,
  slg: `${jp(0x9577)}${jp(0x6253)}${jp(0x7387)}`,
  runsAllowed: `${jp(0x5931)}${jp(0x70b9)}`,
  era: `${jp(0x9632)}${jp(0x5fa1)}${jp(0x7387)}`,
  cg: `${jp(0x5b8c)}${jp(0x6295)}`,
}

const columns: Array<{ key: keyof StandingRow; label: string; width?: string }> = [
  { key: "pos", label: label.rank, width: "w-[80px]" },
  { key: "name", label: label.team, width: "w-[240px]" },
  { key: "w", label: label.win, width: "w-[72px]" },
  { key: "l", label: label.lose, width: "w-[72px]" },
  { key: "pct", label: label.winPct, width: "w-[96px]" },
  { key: "runs", label: label.runs },
  { key: "ops", label: "OPS" },
  { key: "avg", label: label.avg },
  { key: "hr", label: label.hr },
  { key: "obp", label: label.obp },
  { key: "slg", label: label.slg },
  { key: "isod", label: "IsoD" },
  { key: "isop", label: "IsoP" },
  { key: "bb_rate_hit", label: "BB%" },
  { key: "k_rate_hit", label: "K%" },
  { key: "bb_k_diff_hit", label: "BB-K%" },
  { key: "runs_allowed", label: label.runsAllowed },
  { key: "era", label: label.era },
  { key: "cg", label: label.cg },
  { key: "bb_rate_pitch", label: "BB%(P)" },
  { key: "k_rate_pitch", label: "K%(P)" },
  { key: "k_bb_diff_pitch", label: "K-BB%(P)" },
]

export function StandingsPanel({ config }: StandingsPanelProps) {
  const { title, subtitle, rows } = config
  return (
    <div className="flex h-full flex-col gap-8 max-lg:gap-6">
      <header className="space-y-3">
        <div className="flex items-center gap-4">
          <span className="h-[4px] w-12 bg-[#ffff44]" aria-hidden />
          <h2 className="text-3xl font-black uppercase tracking-[0.12em] text-white max-md:text-2xl">
            {title}
          </h2>
        </div>
        <p className="text-sm uppercase tracking-[0.3em] text-[#bdbdbd] max-md:text-xs">{subtitle}</p>
      </header>

      <div className="overflow-hidden rounded-none border border-[#333] bg-black/40 shadow-[0_24px_44px_rgba(0,0,0,0.4)]">
        <div className="custom-scrollbar overflow-x-auto">
          <table className="min-w-[1900px] border-collapse text-left text-sm text-white">
            <thead>
              <tr>
                {columns.map((column, index) => (
                  <th
                    key={column.key}
                    scope="col"
                    className={clsx(
                      "border border-[#333] bg-[#ffff44] px-4 py-3 text-xs font-black uppercase tracking-[0.3em] text-black",
                      column.width,
                      {
                        "sticky left-0 z-30": index === 0,
                        "sticky left-[80px] z-30": index === 1,
                      },
                    )}
                  >
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(row => (
                <StandingsRow key={row.abbr} row={row} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

type StandingsRowProps = {
  row: StandingRow
}

function StandingsRow({ row }: StandingsRowProps) {
  const color = teamColors[row.abbr] ?? "#777"
  const formatPct = (value: number) => {
    const str = value.toFixed(3)
    return str.startsWith("0") ? str.slice(1) : str
  }

  return (
    <tr className="border border-[#222] bg-[#111111] even:bg-[#161616]">
      {columns.map((column, index) => {
        const value = row[column.key]
        const baseClass = clsx(
          "border border-[#222] px-4 py-3 font-semibold text-white font-tabular",
          column.key === "pos" || column.key === "cg" || column.key === "w" || column.key === "l"
            ? "font-bebas text-2xl"
            : "text-sm",
          column.width,
          {
            "sticky left-0 z-20 bg-[#111111] shadow-[inset_-8px_0_16px_rgba(0,0,0,0.55)]": index === 0,
            "sticky left-[80px] z-20 bg-[#111111] shadow-[inset_-8px_0_16px_rgba(0,0,0,0.55)]": index === 1,
          },
        )

        if (column.key === "name") {
          return (
            <td key={column.key} className={baseClass}>
              <span className="flex items-center gap-3">
                <span className="h-8 w-[6px] shrink-0" style={{ backgroundColor: color }} aria-hidden />
                <span className="flex flex-col">
                  <span className="text-base font-black leading-none">{row.name}</span>
                  <span className="text-xs uppercase tracking-[0.26em] text-[#bdbdbd]">{row.abbr}</span>
                </span>
              </span>
            </td>
          )
        }

        if (column.key === "pos") {
          return (
            <td key={column.key} className={baseClass}>
              <span className="inline-flex items-center justify-center text-2xl font-bebas tracking-wide text-[#ffff44]">
                {row.pos}
              </span>
            </td>
          )
        }

        return (
          <td key={column.key} className={baseClass}>
            {column.key === "pct" ? formatPct(row.pct) : value}
          </td>
        )
      })}
    </tr>
  )
}
