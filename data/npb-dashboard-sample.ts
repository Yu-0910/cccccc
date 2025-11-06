import { jp } from "@/lib/jp"
import type { DashboardData } from "@/lib/npb-dashboard-types"

const league = {
  central: `${jp(0x30bb, 0x30fb, 0x30ea, 0x30fc, 0x30b0)}`,
  pacific: `${jp(0x30d1, 0x30fb, 0x30ea, 0x30fc, 0x30b0)}`,
  batting: `${jp(0x6253, 0x6483)}`,
  pitching: `${jp(0x6295, 0x7403)}`,
  leader: `${jp(0x30ea, 0x30fc, 0x30c0, 0x30fc)}`,
  standings: `${jp(0x9806, 0x4f4d, 0x8868)}`,
  subtitle: `${jp(0x4e3b, 0x8981)}${jp(0x6307, 0x6a19)} TOP3 ${jp(0x3068)}${jp(0x6ce8, 0x76ee)}${jp(0x6307, 0x6a19)} 1${jp(0x4f4d)}`,
}

const metricLabel = {
  ops: "OPS",
  avg: `${jp(0x6253)}${jp(0x7387)}`,
  hr: `${jp(0x672c)}${jp(0x5869)}${jp(0x6253)}`,
  obp: `${jp(0x51fa)}${jp(0x5869)}${jp(0x7387)}`,
  slg: `${jp(0x9577)}${jp(0x6253)}${jp(0x7387)}`,
  rbi: `${jp(0x6253)}${jp(0x70b9)}`,
  hits: `${jp(0x5b89)}${jp(0x6253)}`,
  steals: `${jp(0x76d7)}${jp(0x5854)}`,
  isod: "IsoD",
  isop: "IsoP",
  wins: `${jp(0x52dd)}${jp(0x5229)}`,
  era: `${jp(0x9632)}${jp(0x5fa1)}${jp(0x7387)}`,
  saves: `${jp(0x30bb)}${jp(0x30fc)}${jp(0x30d6)}`,
  strikeouts: `${jp(0x596a)}${jp(0x4e09)}${jp(0x632f)}`,
  whip: "WHIP",
  completeGames: `${jp(0x5b8c)}${jp(0x6295)}`,
  qsRate: "QS%",
  kRate: "K%",
  kMinusBb: "K-BB%",
}

const subtitle = league.subtitle

export const sampleDashboardData: DashboardData = {
  battersCL: {
    title: `${league.central} ${league.batting}${league.leader}`,
    subtitle,
    top3Metrics: [metricLabel.ops, metricLabel.avg, metricLabel.hr],
    miniMetrics: [metricLabel.obp, metricLabel.slg, metricLabel.rbi, metricLabel.hits, metricLabel.steals, metricLabel.isop],
    leaders: {
      [metricLabel.ops]: [
        { rank: 1, name: "Munetaka Murakami", team: "S", teamName: "Tokyo Yakult", value: "1.045" },
        { rank: 2, name: "Kazuma Okamoto", team: "G", teamName: "Yomiuri", value: "0.998" },
        { rank: 3, name: "Shugo Maki", team: "DB", teamName: "Yokohama DeNA", value: "0.975" },
      ],
      [metricLabel.avg]: [
        { rank: 1, name: "Teruaki Sato", team: "H", teamName: "Hanshin", value: ".325" },
        { rank: 2, name: "Yohei Oshima", team: "D", teamName: "Chunichi", value: ".313" },
        { rank: 3, name: "Koji Chikamoto", team: "H", teamName: "Hanshin", value: ".308" },
      ],
      [metricLabel.hr]: [
        { rank: 1, name: "Kazuma Okamoto", team: "G", teamName: "Yomiuri", value: 36 },
        { rank: 2, name: "Munetaka Murakami", team: "S", teamName: "Tokyo Yakult", value: 34 },
        { rank: 3, name: "Shugo Maki", team: "DB", teamName: "Yokohama DeNA", value: 31 },
      ],
      [metricLabel.obp]: [{ rank: 1, name: "Munetaka Murakami", team: "S", teamName: "Tokyo Yakult", value: ".454" }],
      [metricLabel.slg]: [{ rank: 1, name: "Kazuma Okamoto", team: "G", teamName: "Yomiuri", value: ".615" }],
      [metricLabel.rbi]: [{ rank: 1, name: "Shugo Maki", team: "DB", teamName: "Yokohama DeNA", value: 101 }],
      [metricLabel.hits]: [{ rank: 1, name: "Koji Chikamoto", team: "H", teamName: "Hanshin", value: 173 }],
      [metricLabel.steals]: [{ rank: 1, name: "Yasutaka Shiomi", team: "S", teamName: "Tokyo Yakult", value: 31 }],
      [metricLabel.isop]: [{ rank: 1, name: "Kazuma Okamoto", team: "G", teamName: "Yomiuri", value: ".285" }],
    },
  },
  pitchersCL: {
    title: `${league.central} ${league.pitching}${league.leader}`,
    subtitle,
    top3Metrics: [metricLabel.wins, metricLabel.era, metricLabel.saves],
    miniMetrics: [metricLabel.strikeouts, metricLabel.whip, metricLabel.completeGames, metricLabel.qsRate, metricLabel.kRate, metricLabel.kMinusBb],
    leaders: {
      [metricLabel.wins]: [
        { rank: 1, name: "Daichi Osera", team: "C", teamName: "Hiroshima", value: 14 },
        { rank: 2, name: "Shosei Togo", team: "G", teamName: "Yomiuri", value: 13 },
        { rank: 3, name: "Hiroto Saiki", team: "H", teamName: "Hanshin", value: 12 },
      ],
      [metricLabel.era]: [
        { rank: 1, name: "Fukuya Yamazaki", team: "D", teamName: "Chunichi", value: "1.88" },
        { rank: 2, name: "Koyo Aoyagi", team: "H", teamName: "Hanshin", value: "2.04" },
        { rank: 3, name: "Hiroki Tokoda", team: "C", teamName: "Hiroshima", value: "2.19" },
      ],
      [metricLabel.saves]: [
        { rank: 1, name: "Ryosuke Kuribayashi", team: "C", teamName: "Hiroshima", value: 34 },
        { rank: 2, name: "Yasuaki Yamasaki", team: "DB", teamName: "Yokohama DeNA", value: 31 },
        { rank: 3, name: "Raul Martinez", team: "D", teamName: "Chunichi", value: 29 },
      ],
      [metricLabel.strikeouts]: [{ rank: 1, name: "Shosei Togo", team: "G", teamName: "Yomiuri", value: 187 }],
      [metricLabel.whip]: [{ rank: 1, name: "Hiroto Saiki", team: "H", teamName: "Hanshin", value: "0.92" }],
      [metricLabel.completeGames]: [{ rank: 1, name: "Daichi Osera", team: "C", teamName: "Hiroshima", value: 3 }],
      [metricLabel.qsRate]: [{ rank: 1, name: "Koyo Aoyagi", team: "H", teamName: "Hanshin", value: "78%" }],
      [metricLabel.kRate]: [{ rank: 1, name: "Shosei Togo", team: "G", teamName: "Yomiuri", value: "28%" }],
      [metricLabel.kMinusBb]: [{ rank: 1, name: "Hiroto Saiki", team: "H", teamName: "Hanshin", value: "20%" }],
    },
  },
  battersPL: {
    title: `${league.pacific} ${league.batting}${league.leader}`,
    subtitle,
    top3Metrics: [metricLabel.ops, metricLabel.avg, metricLabel.hr],
    miniMetrics: [metricLabel.obp, metricLabel.slg, metricLabel.rbi, metricLabel.hits, metricLabel.steals, metricLabel.isod],
    leaders: {
      [metricLabel.ops]: [
        { rank: 1, name: "Chusei Mannami", team: "F", teamName: "Hokkaido Nippon-Ham", value: "1.012" },
        { rank: 2, name: "Masanao Yoshida", team: "Bs", teamName: "Orix", value: "0.987" },
        { rank: 3, name: "Hotaka Yamakawa", team: "H", teamName: "SoftBank", value: "0.972" },
      ],
      [metricLabel.avg]: [
        { rank: 1, name: "Kensuke Kondo", team: "H", teamName: "SoftBank", value: ".331" },
        { rank: 2, name: "Hideto Asamura", team: "E", teamName: "Rakuten", value: ".316" },
        { rank: 3, name: "Tomoya Mori", team: "Bs", teamName: "Orix", value: ".307" },
      ],
      [metricLabel.hr]: [
        { rank: 1, name: "Chusei Mannami", team: "F", teamName: "Hokkaido Nippon-Ham", value: 35 },
        { rank: 2, name: "Hotaka Yamakawa", team: "H", teamName: "SoftBank", value: 34 },
        { rank: 3, name: "Hideto Asamura", team: "E", teamName: "Rakuten", value: 29 },
      ],
      [metricLabel.obp]: [{ rank: 1, name: "Kensuke Kondo", team: "H", teamName: "SoftBank", value: ".432" }],
      [metricLabel.slg]: [{ rank: 1, name: "Chusei Mannami", team: "F", teamName: "Hokkaido Nippon-Ham", value: ".612" }],
      [metricLabel.rbi]: [{ rank: 1, name: "Hideto Asamura", team: "E", teamName: "Rakuten", value: 108 }],
      [metricLabel.hits]: [{ rank: 1, name: "Kensuke Kondo", team: "H", teamName: "SoftBank", value: 176 }],
      [metricLabel.steals]: [{ rank: 1, name: "Ukyo Shuto", team: "H", teamName: "SoftBank", value: 43 }],
      [metricLabel.isod]: [{ rank: 1, name: "Kensuke Kondo", team: "H", teamName: "SoftBank", value: ".097" }],
    },
  },
  pitchersPL: {
    title: `${league.pacific} ${league.pitching}${league.leader}`,
    subtitle,
    top3Metrics: [metricLabel.wins, metricLabel.era, metricLabel.saves],
    miniMetrics: [metricLabel.strikeouts, metricLabel.whip, metricLabel.completeGames, metricLabel.qsRate, metricLabel.kRate, metricLabel.kMinusBb],
    leaders: {
      [metricLabel.wins]: [
        { rank: 1, name: "Yoshinobu Yamamoto", team: "Bs", teamName: "Orix", value: 15 },
        { rank: 2, name: "Roki Sasaki", team: "M", teamName: "Chiba Lotte", value: 13 },
        { rank: 3, name: "Shota Imanaga", team: "F", teamName: "Hokkaido Nippon-Ham", value: 12 },
      ],
      [metricLabel.era]: [
        { rank: 1, name: "Roki Sasaki", team: "M", teamName: "Chiba Lotte", value: "1.76" },
        { rank: 2, name: "Daiki Miyagi", team: "Bs", teamName: "Orix", value: "2.02" },
        { rank: 3, name: "Kona Takahashi", team: "L", teamName: "Seibu", value: "2.21" },
      ],
      [metricLabel.saves]: [
        { rank: 1, name: "Kaima Taira", team: "L", teamName: "Seibu", value: 35 },
        { rank: 2, name: "Tatsushi Masuda", team: "L", teamName: "Seibu", value: 30 },
        { rank: 3, name: "Liván Moinelo", team: "H", teamName: "SoftBank", value: 28 },
      ],
      [metricLabel.strikeouts]: [{ rank: 1, name: "Roki Sasaki", team: "M", teamName: "Chiba Lotte", value: 212 }],
      [metricLabel.whip]: [{ rank: 1, name: "Yoshinobu Yamamoto", team: "Bs", teamName: "Orix", value: "0.88" }],
      [metricLabel.completeGames]: [{ rank: 1, name: "Shota Imanaga", team: "F", teamName: "Hokkaido Nippon-Ham", value: 4 }],
      [metricLabel.qsRate]: [{ rank: 1, name: "Daiki Miyagi", team: "Bs", teamName: "Orix", value: "82%" }],
      [metricLabel.kRate]: [{ rank: 1, name: "Roki Sasaki", team: "M", teamName: "Chiba Lotte", value: "33%" }],
      [metricLabel.kMinusBb]: [{ rank: 1, name: "Yoshinobu Yamamoto", team: "Bs", teamName: "Orix", value: "23%" }],
    },
  },
  standings: {
    cl: {
      title: `${league.central} ${league.standings}`,
      subtitle: `${jp(0x653b, 0x6483)}${jp(0x3068)}${jp(0x6295, 0x624b)}${jp(0x306e)}${jp(0x4e3b, 0x8981)}${jp(0x6307, 0x6a19)}${jp(0x3092)}${jp(0x7db2, 0x7d2f)}`,
      rows: [
        { pos: 1, name: "Hanshin Tigers", abbr: "H", w: 82, l: 58, pct: 0.586, runs: 612, ops: "0.733", avg: ".262", hr: 138, obp: ".338", slg: ".395", isod: ".076", isop: ".133", bb_rate_hit: "9.6%", k_rate_hit: "18.1%", bb_k_diff_hit: "-8.5%", runs_allowed: 521, era: "3.05", cg: 6, bb_rate_pitch: "7.2%", k_rate_pitch: "22.4%", k_bb_diff_pitch: "15.2%" },
        { pos: 2, name: "Hiroshima Toyo Carp", abbr: "C", w: 78, l: 62, pct: 0.557, runs: 574, ops: "0.705", avg: ".256", hr: 118, obp: ".325", slg: ".380", isod: ".069", isop: ".124", bb_rate_hit: "8.9%", k_rate_hit: "19.5%", bb_k_diff_hit: "-10.6%", runs_allowed: 533, era: "3.18", cg: 5, bb_rate_pitch: "7.9%", k_rate_pitch: "21.1%", k_bb_diff_pitch: "13.2%" },
        { pos: 3, name: "Tokyo Yakult Swallows", abbr: "S", w: 73, l: 67, pct: 0.521, runs: 598, ops: "0.718", avg: ".254", hr: 146, obp: ".336", slg: ".382", isod: ".082", isop: ".128", bb_rate_hit: "10.1%", k_rate_hit: "20.3%", bb_k_diff_hit: "-10.2%", runs_allowed: 562, era: "3.35", cg: 4, bb_rate_pitch: "8.4%", k_rate_pitch: "21.8%", k_bb_diff_pitch: "13.4%" },
        { pos: 4, name: "Yomiuri Giants", abbr: "G", w: 70, l: 71, pct: 0.497, runs: 561, ops: "0.699", avg: ".248", hr: 154, obp: ".324", slg: ".375", isod: ".076", isop: ".127", bb_rate_hit: "8.7%", k_rate_hit: "22.5%", bb_k_diff_hit: "-13.8%", runs_allowed: 557, era: "3.42", cg: 3, bb_rate_pitch: "8.1%", k_rate_pitch: "22.7%", k_bb_diff_pitch: "14.6%" },
        { pos: 5, name: "Chunichi Dragons", abbr: "D", w: 63, l: 78, pct: 0.447, runs: 498, ops: "0.658", avg: ".241", hr: 105, obp: ".312", slg: ".346", isod: ".071", isop: ".117", bb_rate_hit: "8.3%", k_rate_hit: "20.7%", bb_k_diff_hit: "-12.4%", runs_allowed: 563, era: "3.58", cg: 2, bb_rate_pitch: "7.6%", k_rate_pitch: "20.1%", k_bb_diff_pitch: "12.5%" },
        { pos: 6, name: "Yokohama DeNA BayStars", abbr: "DB", w: 61, l: 81, pct: 0.430, runs: 522, ops: "0.684", avg: ".243", hr: 137, obp: ".317", slg: ".367", isod: ".074", isop: ".124", bb_rate_hit: "8.5%", k_rate_hit: "21.6%", bb_k_diff_hit: "-13.1%", runs_allowed: 602, era: "3.72", cg: 2, bb_rate_pitch: "8.8%", k_rate_pitch: "20.9%", k_bb_diff_pitch: "12.1%" },
      ],
    },
    pl: {
      title: `${league.pacific} ${league.standings}`,
      subtitle: `${jp(0x653b, 0x6483)}${jp(0x3068)}${jp(0x6295, 0x624b)}${jp(0x306e)}${jp(0x4e3b, 0x8981)}${jp(0x6307, 0x6a19)}${jp(0x3092)}${jp(0x7db2, 0x7d2f)}`,
      rows: [
        { pos: 1, name: "Orix Buffaloes", abbr: "Bs", w: 84, l: 56, pct: 0.6, runs: 618, ops: "0.742", avg: ".267", hr: 149, obp: ".340", slg: ".402", isod: ".073", isop: ".135", bb_rate_hit: "9.1%", k_rate_hit: "17.8%", bb_k_diff_hit: "-8.7%", runs_allowed: 497, era: "2.88", cg: 7, bb_rate_pitch: "6.9%", k_rate_pitch: "24.1%", k_bb_diff_pitch: "17.2%" },
        { pos: 2, name: "Fukuoka SoftBank Hawks", abbr: "H", w: 80, l: 60, pct: 0.571, runs: 605, ops: "0.728", avg: ".262", hr: 142, obp: ".335", slg: ".393", isod: ".073", isop: ".131", bb_rate_hit: "9.5%", k_rate_hit: "18.4%", bb_k_diff_hit: "-8.9%", runs_allowed: 522, era: "3.05", cg: 4, bb_rate_pitch: "7.5%", k_rate_pitch: "23.2%", k_bb_diff_pitch: "15.7%" },
        { pos: 3, name: "Hokkaido Nippon-Ham Fighters", abbr: "F", w: 73, l: 67, pct: 0.521, runs: 562, ops: "0.716", avg: ".253", hr: 134, obp: ".329", slg: ".387", isod: ".076", isop: ".134", bb_rate_hit: "8.8%", k_rate_hit: "20.2%", bb_k_diff_hit: "-11.4%", runs_allowed: 511, era: "3.12", cg: 5, bb_rate_pitch: "7.8%", k_rate_pitch: "22.7%", k_bb_diff_pitch: "14.9%" },
        { pos: 4, name: "Tohoku Rakuten Golden Eagles", abbr: "E", w: 66, l: 74, pct: 0.471, runs: 548, ops: "0.699", avg: ".247", hr: 123, obp: ".321", slg: ".378", isod: ".074", isop: ".127", bb_rate_hit: "9.0%", k_rate_hit: "21.6%", bb_k_diff_hit: "-12.6%", runs_allowed: 551, era: "3.39", cg: 3, bb_rate_pitch: "8.4%", k_rate_pitch: "21.4%", k_bb_diff_pitch: "13.0%" },
        { pos: 5, name: "Chiba Lotte Marines", abbr: "M", w: 63, l: 77, pct: 0.45, runs: 512, ops: "0.676", avg: ".244", hr: 118, obp: ".316", slg: ".360", isod: ".072", isop: ".116", bb_rate_hit: "8.6%", k_rate_hit: "22.0%", bb_k_diff_hit: "-13.4%", runs_allowed: 548, era: "3.52", cg: 2, bb_rate_pitch: "8.2%", k_rate_pitch: "21.1%", k_bb_diff_pitch: "12.9%" },
        { pos: 6, name: "Saitama Seibu Lions", abbr: "L", w: 58, l: 82, pct: 0.414, runs: 487, ops: "0.651", avg: ".238", hr: 109, obp: ".308", slg: ".343", isod: ".070", isop: ".113", bb_rate_hit: "8.2%", k_rate_hit: "22.4%", bb_k_diff_hit: "-14.2%", runs_allowed: 593, era: "3.78", cg: 1, bb_rate_pitch: "8.9%", k_rate_pitch: "20.5%", k_bb_diff_pitch: "11.6%" },
      ],
    },
  },
}
