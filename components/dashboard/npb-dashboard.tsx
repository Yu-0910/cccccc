'use client'

import { useEffect, useMemo, useState } from "react"
import clsx from "clsx"
import { TopTabs } from "@/components/dashboard/top-tabs"
import { Slider } from "@/components/dashboard/slider"
import { LeadersPanel } from "@/components/dashboard/leaders-panel"
import { StandingsPanel } from "@/components/dashboard/standings-panel"
import { MobilePreviewToggle } from "@/components/dashboard/mobile-preview-toggle"
import type { DashboardData, DashboardTab } from "@/lib/npb-dashboard-types"
import { jp } from "@/lib/jp"

type NpbDashboardProps = {
  data: DashboardData
}

const text = {
  seLeague: jp(0x30bb, 0x30fb, 0x30ea, 0x30fc, 0x30b0),
  paLeague: jp(0x30d1, 0x30fb, 0x30ea, 0x30fc, 0x30b0),
  batting: jp(0x6253, 0x6483),
  pitching: jp(0x6295, 0x7403),
  leader: jp(0x30ea, 0x30fc, 0x30c0, 0x30fc),
  standings: jp(0x9806, 0x4f4d, 0x8868),
}

export function NpbDashboard({ data }: NpbDashboardProps) {
  const tabs: Array<{ id: DashboardTab; label: string; panelId: string }> = useMemo(
    () => [
      { id: "cl-batting", label: `${text.seLeague} ${text.batting}${text.leader}`, panelId: "panel-cl-batting" },
      { id: "cl-pitching", label: `${text.seLeague} ${text.pitching}${text.leader}`, panelId: "panel-cl-pitching" },
      { id: "pl-batting", label: `${text.paLeague} ${text.batting}${text.leader}`, panelId: "panel-pl-batting" },
      { id: "pl-pitching", label: `${text.paLeague} ${text.pitching}${text.leader}`, panelId: "panel-pl-pitching" },
      { id: "cl-standings", label: `${text.seLeague} ${text.standings}`, panelId: "panel-cl-standings" },
      { id: "pl-standings", label: `${text.paLeague} ${text.standings}`, panelId: "panel-pl-standings" },
    ],
    [],
  )

  const [activeTab, setActiveTab] = useState<DashboardTab>("cl-batting")

  const panels = useMemo(() => {
    return [
      {
        id: "panel-cl-batting",
        labelledBy: "tab-cl-batting",
        content: <LeadersPanel config={data.battersCL} />,
      },
      {
        id: "panel-cl-pitching",
        labelledBy: "tab-cl-pitching",
        content: <LeadersPanel config={data.pitchersCL} />,
      },
      {
        id: "panel-pl-batting",
        labelledBy: "tab-pl-batting",
        content: <LeadersPanel config={data.battersPL} />,
      },
      {
        id: "panel-pl-pitching",
        labelledBy: "tab-pl-pitching",
        content: <LeadersPanel config={data.pitchersPL} />,
      },
      {
        id: "panel-cl-standings",
        labelledBy: "tab-cl-standings",
        content: <StandingsPanel config={data.standings.cl} />,
      },
      {
        id: "panel-pl-standings",
        labelledBy: "tab-pl-standings",
        content: <StandingsPanel config={data.standings.pl} />,
      },
    ]
  }, [data])

  const activeIndex = useMemo(() => tabs.findIndex(tab => tab.id === activeTab), [activeTab, tabs])
  const safeIndex = activeIndex === -1 ? 0 : activeIndex

  useEffect(() => {
    const panelId = tabs[safeIndex]?.panelId
    if (!panelId) return
    const panel = document.getElementById(panelId)
    if (panel) {
      panel.focus()
    }
  }, [safeIndex, tabs])

  const handleSwipe = (direction: "prev" | "next") => {
    if (direction === "next") {
      const nextIndex = (safeIndex + 1) % panels.length
      setActiveTab(tabs[nextIndex].id)
    } else {
      const prevIndex = (safeIndex - 1 + panels.length) % panels.length
      setActiveTab(tabs[prevIndex].id)
    }
  }

  return (
    <div
      className={clsx(
        "relative min-h-screen w-full overflow-x-hidden bg-[radial-gradient(circle_at_10%_20%,#1a1a1a_0%,#050505_35%,#000_100%)] text-white",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(135deg,rgba(255,255,68,0.05)_0%,rgba(0,0,0,0)_50%,rgba(0,0,0,0.45)_100%)] before:opacity-70 before:mix-blend-screen",
      )}
    >
      <div className="relative z-10 flex min-h-screen flex-col">
        <TopTabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        <Slider activeIndex={safeIndex} panels={panels} onSwipe={handleSwipe} />
        <MobilePreviewToggle />
      </div>
    </div>
  )
}
