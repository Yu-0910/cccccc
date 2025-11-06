export type LeaderRank = 1 | 2 | 3

export type LeaderRow = {
  rank: LeaderRank
  name: string
  team: string
  teamName: string
  value: string | number
}

export type LeadersConfig = {
  title: string
  subtitle: string
  top3Metrics: string[]
  miniMetrics: string[]
  leaders: Record<string, LeaderRow[]>
}

export type StandingRow = {
  pos: number
  name: string
  abbr: string
  w: number
  l: number
  pct: number
  runs: number
  ops: string
  avg: string
  hr: number
  obp: string
  slg: string
  isod: string
  isop: string
  bb_rate_hit: string
  k_rate_hit: string
  bb_k_diff_hit: string
  runs_allowed: number
  era: string
  cg: number
  bb_rate_pitch: string
  k_rate_pitch: string
  k_bb_diff_pitch: string
}

export type StandingsConfig = {
  title: string
  subtitle: string
  rows: StandingRow[]
}

export type DashboardTab =
  | "cl-batting"
  | "cl-pitching"
  | "pl-batting"
  | "pl-pitching"
  | "cl-standings"
  | "pl-standings"

export type DashboardData = {
  battersCL: LeadersConfig
  pitchersCL: LeadersConfig
  battersPL: LeadersConfig
  pitchersPL: LeadersConfig
  standings: {
    cl: StandingsConfig
    pl: StandingsConfig
  }
}

export const teamColors: Record<string, string> = {
  H: "#ffde00",
  G: "#ff6600",
  DB: "#0067c0",
  C: "#d60718",
  D: "#004ea2",
  S: "#2bbb3f",
  Bs: "#b79e51",
  M: "#222222",
  F: "#0077c8",
  E: "#7a0019",
  L: "#004098",
  Hs: "#ffdb00",
}

